import express from "express";
import { circuitStore } from "./circuitStore";

const app = express();
app.post("/circuits/:name/open", async (req, res) => {
    await circuitStore.setState(`cb:${req.params.name}`, "open");
    res.send("opened");
});

app.post("/circuits/:name/closed", async (req, res) => {
    await circuitStore.setState(`cb:${req.params.name}`, "closed");
    res.send("closed");
});

app.listen(4100, () => {
    console.log("circuit admin on 4100");
});