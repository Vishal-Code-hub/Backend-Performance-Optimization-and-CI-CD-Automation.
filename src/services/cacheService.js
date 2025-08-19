const redis = require('redis');
const client = redis.createClient({ url: process.env.REDIS_URL });
client.connect();

async function getCachedUser(id) {
  const data = await client.get(`user:${id}`);
  return data ? JSON.parse(data) : null;
}

async function cacheUser(id, user) {
  await client.setEx(`user:${id}`, 3600, JSON.stringify(user));
}

module.exports = { getCachedUser, cacheUser };