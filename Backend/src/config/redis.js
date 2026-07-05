const IORedis = require("ioredis");

let redis;

async function connectRedis() {

    redis = new IORedis({
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,

        // Required by BullMQ
        maxRetriesPerRequest: null,

        enableReadyCheck: false
    });

    redis.on("connect", () => {
        console.log("✅ Redis Connected");
    });

    redis.on("error", (err) => {
        console.error("Redis Error:", err.message);
    });

    return redis;
}

function getRedis() {
    return redis;
}

module.exports = connectRedis;
module.exports.redis = getRedis;