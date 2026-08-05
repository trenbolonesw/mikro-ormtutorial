import { MikroORM } from '@mikro-orm/sqlite';
import config from './mikro-orm.config.js';
import { UserSchema } from './modules/user/user.entity.js';

const orm = await MikroORM.init(config);
// recreate the database schema
await orm.schema.refresh();
const em = orm.em.fork()


const user = em.create(UserSchema,{
    email:'jessewldner1@gmail.com',
    fullName:'jesse',
    password:'bigboss'
})

// find user by PK, same as `em.findOne(UserSchema, { id: 1 })`
const userById = await em.findOne(UserSchema, 1);
// find user by email
const userByEmail = await em.findOne(UserSchema, { email: 'jessewldner1@gmail.com' });
// find all users
const allUsers = await em.find(UserSchema, {});

console.log(userByEmail)

await em.flush();
