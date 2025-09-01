// loaders/postgres.ts
import db from "../config/db";
import logger from "../common/utils/logger";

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
