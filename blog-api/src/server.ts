import { LoadStrategy, MikroORM } from '@mikro-orm/sqlite';
import config from './mikro-orm.config.js';
import { UserSchema } from './modules/user/user.entity.js';
import {type EventArgs,p} from '@mikro-orm/core'
import { ArticleEntity } from './modules/article/article.entity.js';
import { hash,verify } from 'argon2';
import { Tag } from './modules/article/tag.entity.js';
const orm = await MikroORM.init(config);

// fork first to have a separate context
const em = orm.em.fork();

await orm.schema.update()



const user = em.create(UserSchema,{
    fullName:'jesse',
    email:'jesse@gmail.com',
    password:'password',
    bio:'cool person i am'
})



// await em.flush()


// em.clear()

// const article = em.create(ArticleEntity,{
//     author:user.id,
//     title:'an epic poem',
//     text:'the little piggie that could'
// })

// await em.flush()


// const articleWithAuthor = await em.findOne(ArticleEntity,article.id,{populate:['author']})


// clear the context to simulate fresh request
// em.clear();

// populating User.articles collection
// const user = await em.findOneOrFail(UserSchema, 3, { populate: ['articles'] });
// console.log(user);

// or you could lazy load the collection later via `init()` method
// if (!user.articles.isInitialized()) {
//   await user.articles.init();
// }



// const [article] = user.articles;

// await em.populate(article,['tags'])


// const newtag = em.create(Tag,{name:'new'})
// const oldtag = em.create(Tag,{name:'old'})


// article.tags.remove(oldtag)

// article.tags.remove(t => t.id === oldtag.id)

// article.tags.add(newtag,oldtag)

await em.flush()
console.log('user created!',user)

// console.log(article.tags)


// to ensure collection is loaded (but do nothing if it already is), use `loadItems()` method
// await user.articles.loadItems();

// for (const article of user.articles) {
//    console.log(article.title);
//    console.log(article.author.fullName); // the `article.author` is linked automatically thanks to the Identity Map
// }
