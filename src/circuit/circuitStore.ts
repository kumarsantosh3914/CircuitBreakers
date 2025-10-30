import { redis, redisSub } from "../config/redis.config";

type State = "open" | "closed";
const CHANNEL = "circuit:events"; // pubsub channel for all circuits

class CircuitStore {
    private cache = new Map<string, State> ();

    constructor() {
        redisSub.subscribe(CHANNEL, () => {});
        redisSub.on("message", (_ch, msg) => {
            try {
                const { key, state } = JSON.parse(msg) as { key: string; state: State };
                this.cache.set(key, state);
            } catch (error) {}
        });
    }

    async initKey(key: string, defaultState: State = "closed") {
        const val = await redis.get(key);
        const state = (val as State) ?? defaultState;
        this.cache.set(key, state);
        if (!val) await redis.set(key, state);
    }

    isOpen(key: string) {
        return this.cache.get(key) === "open";
    }

    async setState(key: string, state: State) {
        await redis.set(key, state);
        this.cache.set(key, state);
        await redis.publish(CHANNEL, JSON.stringify({ key, state }));
    }
}

export const circuitStore = new CircuitStore();
export type CircuitKey = string;