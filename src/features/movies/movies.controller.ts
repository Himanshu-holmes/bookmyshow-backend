import type { Request, Response, NextFunction } from "express";
import type { CreateMovieDto } from "./dto/create-movies.dto";
import type { UpdateMovieDto } from "./dto/update-movies.dto";
import logger from "../../common/utils/logger";
import { MovieService } from "./movies.service";

export class MovieController {
  
    constructor(private movieService = new MovieService()) {}

  public async create(req: Request, res: Response, next: NextFunction) {
    try {
      // req.body is guaranteed by the middleware to be a valid CreateMovieDto
      const movieData: CreateMovieDto = req.validated!.body;
      console.log("movie data", movieData);
      const newMovie = await this.movieService.createMovie(movieData);
      console.log("new movie", newMovie);
      res.status(201).json(newMovie);
    } catch (error) {
      console.log("error in create movie", error);
      logger.error("error in create movie", error);
      next(error);
    }
  }

  public update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const movieId = parseInt(req.params.id!, 10);
      const movieData: UpdateMovieDto = req.validated!.body;
      const updateMovie = await this.movieService.updateMovie(
        movieId,
        movieData
      );
      res.status(200).json(updateMovie);
    } catch (error) {
      logger.error("error in movie update", error);
      next(error);
    }
  };
}
