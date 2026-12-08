import { config as loadEnv } from 'dotenv';
import Fastify from 'fastify';
import cors from '@fastify/cors';

loadEnv({ quiet: true });

const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? '0.0.0.0';

const app = Fastify({ logger: true });

async function buildServer() {
    await app.register(cors, {
        origin: true,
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
