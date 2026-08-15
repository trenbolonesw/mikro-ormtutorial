import { FastifyInstance } from 'fastify';
import { initORM } from '../../db.js';
import { EntityData } from '@mikro-orm/core';
import { UserSchema } from './user.entity.js';

export async function registerUserRoutes(app: FastifyInstance) {
  const db = initORM();


  app.post('/signup',async request => {
    const body = request.body as EntityData<UserSchema>;

       if (!body.email || !body.fullName || !body.password) {
      throw new Error('One of required fields is missing: email, fullName, password');
    }

        if ((await db.user.count({ email: body.email })) > 0) {
      throw new Error('This email is already registered, maybe you want to sign in?');
    }

    const user = db.user.create({
        fullName:body.fullName,
        email:body.email,
        password:body.password,
        bio:body.bio ?? ''
    });
   
  await db.em.flush();

  console.log(`User ${user} created`)
 return user;
  } )
}