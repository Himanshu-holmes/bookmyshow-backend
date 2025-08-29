import express from "express";
import dotenv from "dotenv";
import loaders from "./loaders/index.js";
import logger from "./common/utils/logger.js";
import config from "./config/index.js";

dotenv.config();

const app = express();

loaders(app).then(() => {
  app.listen(process.env.PORT, () => {
    logger.info(`Server is running on port ${config.port}`);
  });
});
