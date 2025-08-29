import { Router } from "express";
import {MovieController} from "./movies.controller.js"
import { validationMiddleware } from "../../common/middlewares/validation.middleware.js";
import { CreateMovieDto } from "./dto/create-movies.dto.js";
import { UpdateMovieDto } from "./dto/update-movies.dto.js";
import { ParamIdDto } from "../../common/dto/params-id.dto.js";

const movieController = new MovieController();
const movieRouter = Router()

// For CREATING a movie (all fields required)
movieRouter.post(
    "/",
    validationMiddleware(CreateMovieDto, "body"), // <-- Validate req.body
    movieController.create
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