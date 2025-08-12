// loaders/express.ts
import express from 'express';

import routes from '../routes/index.js';

export default ({ app }: { app: express.Application }) => {
  app.use(express.json());
  app.use('/api', routes);
};
