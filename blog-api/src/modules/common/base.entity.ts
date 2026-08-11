
import { OptionalProps } from '@mikro-orm/core';
import {PrimaryKey,Property,} from '@mikro-orm/decorators/legacy'





export abstract class BaseSchema {

[OptionalProps]?: 'createdAt'|'updatedAt';

@PrimaryKey({type:'number'})
 id!:number;



  @Property({type:'Date'})
  createdAt:Date = new Date();

  @Property({type:'Date', onUpdate:() => new Date()})
  updatedAt:Date = new Date();
}