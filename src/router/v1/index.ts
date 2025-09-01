import { Router } from "express";
import { movieRouter } from "../../features/movies/movies.routes";

const mainRouter = Router();

mainRouter.use("/movies", movieRouter);

export { mainRouter as mainRouterV1 };
