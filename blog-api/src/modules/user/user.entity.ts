// import { defineEntity, type InferEntity,p } from "@mikro-orm/core";

// export const UserSchema = defineEntity({
//     name:'User',
//     properties:{
//         id:p.integer().primary(),
//         fullName:p.string(),
//         password:p.string(),
//         email:p.string(),
//         bio:p.text().default(''),
//     },
// });




// export type IUser = InferEntity<typeof UserSchema>

import {BeforeCreate,BeforeUpdate, Entity,OneToMany,Property} from '@mikro-orm/decorators/legacy'

import { BaseSchema } from '../common/base.entity.js';
import { Collection,type EventArgs } from '@mikro-orm/core';
import { ArticleEntity } from '../article/article.entity.js';
import { hash,verify } from 'argon2';

async function hashPassword(args: EventArgs<UserSchema>) {
  // hash only if the password was changed
  const password = args.changeSet?.payload.password;

  if (typeof password === 'string') {
    args.entity.password = await hash(password);
  }
}


@Entity()

export class UserSchema extends BaseSchema {
  @Property({type:'string'})
  fullName!:string;

  @Property({type:'string'})
  email!: string;

  @Property({type:'string',lazy:true})
  password!:string;
  @Property({type:'string'})
  bio!:string;

  @OneToMany(()=> ArticleEntity,article => article.author)
  articles= new Collection<ArticleEntity>(this);

 async verifyPassword(password:string){
    return verify(this.password,password)
  }

  @BeforeCreate()
  async hashPasswordBeforeCreate(args: EventArgs<UserSchema>) {
    await hashPassword(args);
  }

  @BeforeUpdate()
  async hashPasswordBeforeUpdate(args: EventArgs<UserSchema>) {
    await hashPassword(args);
  }
}

