import { BaseSchema } from "../common/base.entity.js";
import { ArticleEntity } from "./article.entity.js";
import { UserSchema } from "../user/user.entity.js";
import { Entity, ManyToOne, Property } from "@mikro-orm/decorators/legacy";
import { Collection } from "@mikro-orm/core";


@Entity()
export class CommentSchema extends BaseSchema {
    @Property({type:'text'})
    text!:string;

    @ManyToOne(() => UserSchema)
    author = new Collection <UserSchema>(this);
    @ManyToOne(() => ArticleEntity)
    article = new Collection <ArticleEntity>(this);
}