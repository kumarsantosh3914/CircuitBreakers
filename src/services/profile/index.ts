import express from 'express';
import { config } from '../../config';

const app = express();
app.get("/profiles/:id", (req, res) => {
    const { id } = req.params;

    // simulate profile response
    res.json({
        id,
        name: "Santosh Kumar",
        bio: "Software Engineer"
    });
})

app.get("/health", (_req, res) => {
    res.send("OK");
});

app.listen(config.profilePort, () => {
    console.log(`Profile on ${config.profilePort}`);
});