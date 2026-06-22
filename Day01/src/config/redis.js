// const { createClient } =require('redis');

// const redisClient = createClient({
//     username: 'default',
//     password: process.env.REDIS_PASS,
//     socket: {
//         host: "committee-point-decision-41675.db.redis.io",
//         port: 18261
//     }
// });


// module.exports=redisClient;

const { createClient } = require("redis");

const redisClient = createClient({
  username: "default",
  password: process.env.REDIS_PASS,
  socket: {
    host: "committee-point-decision-41675.db.redis.io",
    port: 18261
  }
});

redisClient.on("connect", () => {
  console.log("Redis connecting...");
});

redisClient.on("ready", () => {
  console.log("Redis connected successfully");
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err.message);
});

module.exports = redisClient;