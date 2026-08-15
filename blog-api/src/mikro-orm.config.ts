import { defineConfig } from '@mikro-orm/sqlite';
import { UserSchema } from './modules/user/user.entity.js';
import { SeedManager } from '@mikro-orm/seeder';
import { Migrator } from '@mikro-orm/migrations';
export default defineConfig({
   entities: [UserSchema],
   extensions:[SeedManager,Migrator],
  dbName:'sqlite.db',
  debug:true
});