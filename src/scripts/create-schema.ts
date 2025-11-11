import 'reflect-metadata';

import { MikroORM } from '@mikro-orm/core';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import config from '../config/mikro-orm.config';

async function createSchema() {
  const orm = await MikroORM.init<PostgreSqlDriver>(config);

  const generator = orm.getSchemaGenerator();

  // Create the schema
  await generator.createSchema();

  console.log('Schema created successfully!');

  await orm.close();
}

createSchema().catch(console.error);
