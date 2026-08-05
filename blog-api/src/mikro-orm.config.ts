import { defineConfig } from '@mikro-orm/sqlite';
import { UserSchema } from './modules/user/user.entity.js';
export default defineConfig({
  // for simplicity, we use the SQLite database, as it's available pretty much everywhere
  dbName: 'sqlite.db',
  // explicitly list your entities - we'll create the User entity next
  entities: [UserSchema],
  // enable debug mode to log SQL queries and discovery information
  debug: true,

});