import { bootstrap } from "../app.js";
import { initORM } from "../db.js";
import defineConfig  from '../mikro-orm.config.js'
import { TestSeeder } from "../seeders/TestSeeder.js";
export async function initTestApp(port:number) {
    
    const {orm} = initORM({
        ...defineConfig,

        debug:false,
        dbName:':memory'
    });

    await orm.schema.create();
    await orm.seeder.seed(TestSeeder)
    const {app} = await bootstrap(port,false)

    return app
}