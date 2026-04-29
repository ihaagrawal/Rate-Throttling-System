import fs from "fs";
const FILE_PATH = "stats.json"

let statsCache = {};

function loadStats() {
    try {
        if (fs.existsSync(FILE_PATH)) {
            const data = fs.readFileSync(FILE_PATH, "utf8");
            statsCache = data.trim() ? JSON.parse(data) : {};
        }
    } catch (err) {
        console.error("Error loading stats:", err);
        statsCache = {};
    }
}

let lastDump = "";

function dumpStats() {
    const current = JSON.stringify(statsCache);

    if (current !== lastDump) {
        fs.writeFileSync(FILE_PATH, JSON.stringify(statsCache, null, 2));
        lastDump = current;
    }
}

export {statsCache, dumpStats, loadStats}