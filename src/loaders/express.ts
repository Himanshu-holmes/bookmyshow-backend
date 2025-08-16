// loaders/express.ts
import express, { type Application } from 'express';
import cors from 'cors';
import routes from '../routes/index.js';
import errorMiddleware from '../middlewares/error.middleware.js';
import logger from '../utils/logger.js';

export default ( app :Application ) => {
  app.use(cors())
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use('/api', routes);

   app.get("/health", (_req, res) => {
     res
       .status(200)
       .json({ status: "OK", timestamp: new Date().toISOString() });
   });

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use(errorMiddleware);

  logger.info("Express loaded");
};
