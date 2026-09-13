import 'reflect-metadata';
import { INestApplication } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { IncomingMessage, ServerResponse } from 'node:http';
import { AppModule } from './app.module';
import { setup } from './setup';

let application: Promise<INestApplication> | undefined;
export function getApplication(): Promise<INestApplication> {
  application ??= initialize().catch((error) => { application = undefined; throw error; });
  return application;
}
async function initialize() {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  try {
    setup(app, { shutdownHooks: false });
    await app.init();
    return app;
  } catch (error) { await app.close(); throw error; }
}
export async function handler(request: IncomingMessage, response: ServerResponse) {
  try {
    const app = await getApplication();
    app.getHttpAdapter().getInstance()(request, response);
  } catch {
    console.error('Portfolio API initialization failed. Check runtime configuration.');
    if (!response.headersSent) {
      response.writeHead(503, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end(JSON.stringify({ statusCode: 503, message: 'API temporalmente no disponible' }));
    }
  }
}
