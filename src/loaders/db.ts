// loaders/postgres.ts
import db from "../config/db.js";
import logger from "../common/utils/logger.js";

export default async function initDB() {
  try {
    const client = await db.getClient();
    await client.query("SELECT 1 + 1");
    client.release();
    logger.info("Connected to database");
  } catch (err) {
    logger.error("Error connecting to database", err);
    process.exit(1);
  }
}
