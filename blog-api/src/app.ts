import { MikroORM,RequestContext } from "@mikro-orm/core";
import {fastify} from 'fastify'
import defineConfig from '../src/mikro-orm.config.js'
import { ArticleEntity } from "./modules/article/article.entity.js";
import { initORM } from "./db.js";
import { registerArticleRoutes } from "./modules/article/routes.js";
import { registerUserRoutes } from "./modules/user/routes.js";

export async function bootstrap(port = 3001,migrate = true) {
  const orm = await MikroORM.init(defineConfig);
  const app = fastify();
   const db = initORM()

   if(migrate){
    await db.orm.migrator.up();
   }

app.addHook('onRequest',(request,reply,done) => {
    RequestContext.create(db.em,done);
})


app.addHook('onClose',async () => {
    await db.orm.close();
})



app.register(registerArticleRoutes,{prefix:'article'});
app.register(registerUserRoutes,{prefix:'user'});




const url = await app.listen({port})
return {app,url};
}
