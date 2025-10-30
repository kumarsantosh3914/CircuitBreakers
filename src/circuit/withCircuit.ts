import { circuitStore } from "./circuitStore";

export async function withCircuit<T> (
    key: string,
    fn: () => Promise<T>,
    fallback: () => T | Promise<T>
): Promise<T> {
    if(circuitStore.isOpen(key)) return await fallback();
    try {
        return await fn();
    } catch (error) {
        return await fallback();
    }
}