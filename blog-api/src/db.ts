import { EntityManager, EntityRepository, MikroORM, Options } from '@mikro-orm/sqlite';
import { UserSchema} from './modules/user/user.entity.js';
import { ArticleEntity } from './modules/article/article.entity.js';
import { TagSchema } from './modules/article/tag.entity.js';
import { CommentSchema } from './modules/article/comment.entity.js';
import defineConfig from './mikro-orm.config.js';

export interface Services {
    orm:MikroORM;
    em:EntityManager;
    article:EntityRepository<ArticleEntity>;
    user:EntityRepository<UserSchema>;
    tag:EntityRepository<TagSchema>;
    comment:EntityRepository<CommentSchema>;
}

let cache: Services;

export function initORM(options?: Partial<Options>): Services {
  if (cache) {
    return cache;
  }

  const orm = new MikroORM({
    ...defineConfig,
    ...options
  })


  return cache = {
    orm,
    em:orm.em,
    article:orm.em.getRepository(ArticleEntity),
    user: orm.em.getRepository(UserSchema),
    tag: orm.em.getRepository(TagSchema),
    comment:orm.em.getRepository(CommentSchema)
  }
}