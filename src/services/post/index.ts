import express from 'express';
import { circuitStore } from '../../circuit/circuitStore';
import { config } from '../../config';
import { withCircuit } from '../../circuit/withCircuit';
import { fetchProfile } from '../../http/profileClient';

const app = express();

// This is IIFE function
(async () =>  {
    await circuitStore.initKey(config.circuits.profile); // warm cache on boot
})();

app.get("/posts/:id", async (req, res) => {
    const { id } = req.params;

    const profile = await withCircuit(
        config.circuits.profile,
        () => fetchProfile(id),
        () => ({ id, name: "unknown", bio: "Profile unavailable" })
    );

    res.json({
        id,
        title: "Hello from CB",
        author: profile
    });
});

app.get("/health", (_req, res) => {
    res.send("ok")
});

app.listen(config.postPort, () => {
    console.log(`post on ${config.postPort}`);
});