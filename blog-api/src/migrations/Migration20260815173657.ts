import { Migration } from '@mikro-orm/migrations';

export class Migration20260815173657 extends Migration {

  override name = 'Migration20260815173657';

  override up(): void | Promise<void> {

    this.addSql(`create table \`tag_schema\` (\`id\` integer not null primary key autoincrement, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`name\` text not null);`);

    this.addSql(`create table \`comment_schema\` (\`id\` integer not null primary key autoincrement, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`text\` text not null, \`author_id\` integer not null, \`article_id\` integer not null, constraint \`comment_schema_author_id_foreign\` foreign key (\`author_id\`) references \`user_schema\` (\`id\`), constraint \`comment_schema_article_id_foreign\` foreign key (\`article_id\`) references \`article_entity\` (\`id\`));`);
    this.addSql(`create index \`comment_schema_author_id_index\` on \`comment_schema\` (\`author_id\`);`);
    this.addSql(`create index \`comment_schema_article_id_index\` on \`comment_schema\` (\`article_id\`);`);

    this.addSql(`drop table if exists \`tag\`;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`article_entity_tags__temp_alter\` (\`article_entity_id\` integer not null, \`tag_schema_id\` integer not null, primary key (\`article_entity_id\`, \`tag_schema_id\`), constraint \`article_entity_tags_article_entity_id_foreign\` foreign key (\`article_entity_id\`) references \`article_entity\` (\`id\`) on update cascade on delete cascade, constraint \`article_entity_tags_tag_schema_id_foreign\` foreign key (\`tag_schema_id\`) references \`tag_schema\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`article_entity_tags__temp_alter\` select \`article_entity_id\`, null as \`tag_schema_id\` from \`article_entity_tags\`;`);
    this.addSql(`drop table \`article_entity_tags\`;`);
    this.addSql(`alter table \`article_entity_tags__temp_alter\` rename to \`article_entity_tags\`;`);
    this.addSql(`create index \`article_entity_tags_article_entity_id_index\` on \`article_entity_tags\` (\`article_entity_id\`);`);
    this.addSql(`create index \`article_entity_tags_tag_schema_id_index\` on \`article_entity_tags\` (\`tag_schema_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

  override down(): void | Promise<void> {

    this.addSql(`create table \`tag\` (\`created_at\` datetime not null, \`id\` integer not null primary key autoincrement, \`name\` text not null, \`updated_at\` datetime not null);`);

    this.addSql(`drop table if exists \`tag_schema\`;`);
    this.addSql(`drop table if exists \`comment_schema\`;`);

    this.addSql(`pragma foreign_keys = off;`);
    this.addSql(`create table \`article_entity_tags__temp_alter\` (\`article_entity_id\` integer not null primary key, \`tag_id\` integer not null primary key, primary key (\`article_entity_id\`, \`tag_id\`), constraint \`article_entity_tags_article_entity_id_foreign\` foreign key (\`article_entity_id\`) references \`article_entity\` (\`id\`) on update cascade on delete cascade, constraint \`article_entity_tags_tag_id_foreign\` foreign key (\`tag_id\`) references \`tag\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`insert into \`article_entity_tags__temp_alter\` select \`article_entity_id\`, null as \`tag_id\` from \`article_entity_tags\`;`);
    this.addSql(`drop table \`article_entity_tags\`;`);
    this.addSql(`alter table \`article_entity_tags__temp_alter\` rename to \`article_entity_tags\`;`);
    this.addSql(`create index \`article_entity_tags_article_entity_id_index\` on \`article_entity_tags\` (\`article_entity_id\`);`);
    this.addSql(`create index \`article_entity_tags_tag_id_index\` on \`article_entity_tags\` (\`tag_id\`);`);
    this.addSql(`pragma foreign_keys = on;`);
  }

}
