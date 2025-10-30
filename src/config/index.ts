// This file contains all the basic configuration for the app server to work
import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number;
}

function loadEnv() {
    dotenv.config();
    console.log('Environment variables loaded from .env file');
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3000,
}

export const config = {
    redisUrl: process.env.REDIS_URL ?? "redis://127.0.0.1:6379",
    profileBaseUrl: process.env.PROFILE_BASE_URL ?? "http://127.0.0.1:4001",
    postPort: Number(process.env.POST_PORT ?? 4000),
    profilePort: Number(process.env.PROFILE_PORT ?? 4001),
    // circuit identifiers
    circuits: {
        profile: "cb:profile"
    }
};