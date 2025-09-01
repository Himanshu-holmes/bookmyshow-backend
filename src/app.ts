import express from "express";
import dotenv from "dotenv";
import loaders from "./loaders/index";


dotenv.config();

async function createApp(): Promise<express.Application> {
  const app = express();

  // Run all the loaders (including your express loader)
  await loaders(app);

  return app;
}

export { createApp };

