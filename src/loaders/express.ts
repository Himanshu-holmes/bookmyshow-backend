// loaders/express.ts
import express, { type Application } from "express";
import cors from "cors";
import logger from "../common/utils/logger";
import { mainRouterV1 } from "../router/v1/index";
import errorMiddleware from "../common/middlewares/error.middleware";

export default (app: Application) => {
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/api/v1", mainRouterV1);

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
  });

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use(errorMiddleware);

  logger.info("Express loaded");
};
