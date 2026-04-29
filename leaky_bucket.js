import Deque from "double-ended-queue";

const MAX_SIZE = 5;
const dq = new Deque(MAX_SIZE);

function pushIntoQueue(req, res, next) {
    if (dq.length >= MAX_SIZE) {
        console.log("Rejected - Queue Full");
        return false;
    }

    dq.push({ req, res, next });
    console.log("Added to queue:", dq.length);
    return true;
}

function processRequest() {
    if (dq.isEmpty()) return;

    console.log("Processing request...");
    const { req, res, next } = dq.shift();
    next();
}

export {pushIntoQueue, processRequest};