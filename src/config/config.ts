export const configuration = () => ({
  db: {
    host: 'localhost',
    port: process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE,
  },
  jwt: {
    key: process.env.JWT_SECRET,
    expires: process.env.JWT_EXPIRES_IN,
  },
});
