import Redis from "ioredis";
import { config } from ".";

export const redis = new Redis(config.redisUrl);

// Seperate sub client for pubsub
export const redisSub = new Redis(config.redisUrl);