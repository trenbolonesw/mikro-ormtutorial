import { Migration } from '@mikro-orm/migrations';

export class Migration20260815172220 extends Migration {

  override name = 'Migration20260815172220';

  override up(): void | Promise<void> {
    this.addSql(`create table \`tag\` (\`id\` integer not null primary key autoincrement, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`name\` text not null);`);

    this.addSql(`create table \`user_schema\` (\`id\` integer not null primary key autoincrement, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`full_name\` text not null, \`email\` text not null, \`password\` text not null, \`bio\` text not null);`);

    this.addSql(`create table \`article_entity\` (\`id\` integer not null primary key autoincrement, \`created_at\` datetime not null, \`updated_at\` datetime not null, \`slug\` text not null, \`title\` text not null, \`description\` text not null, \`text\` text not null, \`author_id\` integer not null, constraint \`article_entity_author_id_foreign\` foreign key (\`author_id\`) references \`user_schema\` (\`id\`));`);
    this.addSql(`create unique index \`article_entity_slug_unique\` on \`article_entity\` (\`slug\`);`);
    this.addSql(`create index \`article_entity_title_index\` on \`article_entity\` (\`title\`);`);
    this.addSql(`create index \`article_entity_author_id_index\` on \`article_entity\` (\`author_id\`);`);

    this.addSql(`create table \`article_entity_tags\` (\`article_entity_id\` integer not null, \`tag_id\` integer not null, primary key (\`article_entity_id\`, \`tag_id\`), constraint \`article_entity_tags_article_entity_id_foreign\` foreign key (\`article_entity_id\`) references \`article_entity\` (\`id\`) on update cascade on delete cascade, constraint \`article_entity_tags_tag_id_foreign\` foreign key (\`tag_id\`) references \`tag\` (\`id\`) on update cascade on delete cascade);`);
    this.addSql(`create index \`article_entity_tags_article_entity_id_index\` on \`article_entity_tags\` (\`article_entity_id\`);`);
    this.addSql(`create index \`article_entity_tags_tag_id_index\` on \`article_entity_tags\` (\`tag_id\`);`);
  }

}
