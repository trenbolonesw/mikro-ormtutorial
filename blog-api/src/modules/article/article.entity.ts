import {Entity,Property,ManyToOne, ManyToMany,OneToMany} from '@mikro-orm/decorators/legacy'

import { BaseSchema } from '../common/base.entity.js'
import { UserSchema } from '../user/user.entity.js';
import { TagSchema } from './tag.entity.js';
import { Collection } from '@mikro-orm/core';
import { CommentSchema } from './comment.entity.js';
function convertToSlug(text: string) {
  return text.toLowerCase()
             .replace(/[^\w ]+/g, '')
             .replace(/ +/g, '-');
}

@Entity()
export class ArticleEntity extends BaseSchema{


     @Property({unique:true, type:'string',onCreate:(article) => convertToSlug(article.title)})
     slug?:string;
     @Property({index:true,type:'string'})
     title!:string;
     @Property({length:1000,type:'string',onCreate:(article) => article.text.substring(0,999) + '...'})
     description?:string;
     @Property({lazy:true, type:'text'})
     text!:string;

     @ManyToOne(() => UserSchema)
     author!:UserSchema

     @ManyToMany(()=>TagSchema)
     tags = new Collection<TagSchema>(this)

     @OneToMany(() => CommentSchema,comment => comment.article,{mappedBy:'article',eager:true,orphanRemoval:true})
     comment = new Collection<CommentSchema>(this)
}