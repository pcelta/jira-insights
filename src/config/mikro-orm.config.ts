import dotenv from 'dotenv';
import { Options } from '@mikro-orm/core';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { User } from '../entities/User';
import { Task } from '../entities/Task';
import { Transition } from '../entities/Transition';

dotenv.config();

const mikroORMconfig: Options = {
  driver: PostgreSqlDriver,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER || 'jira_user',
  password: process.env.DB_PASSWORD || 'jira_password',
  dbName: process.env.DB_NAME || 'jira_insights',
  entities: [User, Task, Transition],
  debug: process.env.NODE_ENV !== 'production',
  migrations: {
    path: './dist/migrations',
    pathTs: './src/migrations',
  },
};

export default mikroORMconfig;
