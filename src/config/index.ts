// config/index.ts
import dotenv from "dotenv";

dotenv.config();

export default {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
    name: process.env.DB_NAME || "bookmyshow",
    ssl: process.env.DB_SSL === "true",
  },
};
