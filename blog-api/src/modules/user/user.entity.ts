import { defineEntity, type InferEntity,p } from "@mikro-orm/core";


export const UserSchema = defineEntity({
    name:'User',
    properties:{
        id:p.integer().primary(),
        fullName:p.string(),
        password:p.string(),
        email:p.string(),
        bio:p.text().default(''),
    },
});

export type IUser = InferEntity<typeof UserSchema>