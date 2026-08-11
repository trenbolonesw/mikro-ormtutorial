import { defineConfig } from '@mikro-orm/sqlite';
export default defineConfig({
   entities: ['dist/**/*.entity.js'],
  entitiesTs: ['src/**/*.entity.ts'],
  dbName:'sqlite.db',
  debug:true
});