let redis;
let printed = false;

try {
  const Redis = require("ioredis");

  redis = new Redis(process.env.REDIS_URL);

  redis.on("error", () => {
    if (!printed) {
      console.log("Redis no running, using fallback mode");
      printed = true;
    }
  });

} catch (err) {
  console.log("Redis disabled");
  redis = null;
}

module.exports = redis;