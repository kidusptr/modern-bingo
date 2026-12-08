import { config as loadEnv } from 'dotenv';
import Fastify from 'fastify';
import cors from '@fastify/cors';

loadEnv({ quiet: true });

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? '0.0.0.0';

// Comma-separated list of allowed browser origins, e.g. the Mini App URL.
// Defaults to the local Next.js dev server; set explicitly in production.
const CORS_ORIGINS = (process.env.CORS_ORIGINS ?? 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const app = Fastify({ logger: true });

async function buildServer() {
    await app.register(cors, {
        origin: CORS_ORIGINS,
    });

    app.get('/health', async () => {
        return { status: 'ok' };
    });
}

async function start() {
    try {
        await buildServer();

        await app.listen({ port: PORT, host: HOST });
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();
