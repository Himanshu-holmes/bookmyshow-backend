import { Router } from "express";
import {MovieController} from "./movies.controller"
import { validationMiddleware } from "../../common/middlewares/validation.middleware";
import { CreateMovieDto } from "./dto/create-movies.dto";
import { UpdateMovieDto } from "./dto/update-movies.dto";
import { ParamIdDto } from "../../common/dto/params-id.dto";

const movieController = new MovieController();
const movieRouter = Router()

// For CREATING a movie (all fields required)
movieRouter.post(
    "/",
    validationMiddleware(CreateMovieDto, "body"), // <-- Validate req.body
    movieController.create.bind(movieController)
)

// For UPDATING a movie (fields are optional)
// We pass `true` to `skipMissingProperties` in the validator options
movieRouter.patch(
  "/:id",
  validationMiddleware(ParamIdDto, "params"), // <-- Validate req.params
  validationMiddleware(UpdateMovieDto, "body", true), // <-- Validate req.body
  movieController.update
);

export {movieRouter}