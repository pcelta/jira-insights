#!/usr/bin/env node

import 'reflect-metadata';
import dotenv from 'dotenv';
import { Bootstrap } from './Bootstrap';

dotenv.config();

const bootstrap = new Bootstrap();
bootstrap.boot();
