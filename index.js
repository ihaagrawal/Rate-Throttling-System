import express from "express";
import cors from "cors";
import {statsCache, dumpStats, loadStats} from "./file.js"
import { getRoute } from "./helper.js"
import { pushIntoQueue, processRequest } from "./leaky_bucket.js";

const app = express()
const PORT = 8000

loadStats()

app.use(cors())

setInterval(processRequest, 5000);
setInterval(dumpStats, 5000);

app.use((req, res, next) => {
    if (!pushIntoQueue(req, res, next)) {
        return res.status(429).send("Too Many Requests");
    }
});

app.use((req, res, next) => {
    res.on("finish", () => {
        const route = getRoute(req);
        const now = Date.now();
        const WINDOW = 60 * 1000;

        if (!statsCache[route]) {
            statsCache[route] = {
                count: 0,
                timestamps: []
            };
        }

        statsCache[route].count += 1;
        statsCache[route].timestamps = statsCache[route].timestamps.filter(t => now - t < WINDOW);
        statsCache[route].timestamps.push(now);
    });

    next();
});

app.get("/api", (req, res) => {
    res.send("This is the api endpoint page.")
});

app.get("/stats", (req, res) => {
    res.send("This is the stats endpoint page.")
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
});
