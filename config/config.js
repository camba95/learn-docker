module.exports = {
  database: {
    host: process.env.DATABASE_HOST || 'database',
    password: process.env.DATABASE_PASSWORD,
    port: process.env.DATABASE_PORT || 27017,
    user: process.env.DATABASE_USER
  }
};
