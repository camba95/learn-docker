module.exports = {
  database: {
    host: process.env.DATABASE_HOST || 'database',
    password: process.env.DATABASE_PASSWORD,
    port: process.env.DATABASE_PORT || 27017,
    user: process.env.DATABASE_USER
  },
  redis: {
    host: process.env.REDIS_HOST || 'redis',
    port: process.env.REDIS_PORT || 6379,
    sessionSecret: process.env.REDIS_SESSION_SECRET
  }
};
