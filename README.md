# 🚦 Rate Throttling System (Leaky Bucket) - Node.js

A simple **rate limiting system** built using the **Leaky Bucket
algorithm** in Node.js with Express.

## ⚙️ Features

-   Fixed queue size (`MAX_SIZE = 5`)
-   Processes requests at a constant rate (1 request / 5 sec)
-   Rejects overflow requests (429)
-   Tracks per-route stats
-   Persistent storage in stats.json

## 🧠 How It Works

Request → Queue → Processed at fixed rate → Response

``` js
setInterval(processRequest, 5000);
```

## 📁 Structure

├── index.js
├── leaky_bucket.js
├── file.js
├── helper.js
├──stats.json

## 🚀 Run

``` bash
npm install express cors double-ended-queue
node index.js
```

## 🔥 Endpoints

-   GET /api
-   GET /stats

## 🧪 Test

``` bash
for i in {1..30}; do curl http://localhost:8000/api & done
wait
```

## 🏁 Summary

Implements a leaky bucket rate limiter with queue + persistence.
