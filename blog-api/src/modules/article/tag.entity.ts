import { Entity,ManyToMany,Property} from "@mikro-orm/decorators/legacy";
import { Collection } from "@mikro-orm/core";
import { BaseSchema } from "../common/base.entity.js";
import { ArticleEntity } from "./article.entity.js";


@Entity()

export class TagSchema extends BaseSchema {
 @Property({type:'string'})
  name!:string;
  @ManyToMany(() => ArticleEntity, article => article.tags,{mappedBy:'tags'})
  article = new Collection<ArticleEntity>(this)

}