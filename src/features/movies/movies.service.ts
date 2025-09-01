import type { CreateMovieDto } from "./dto/create-movies.dto";
import  { Movie } from "./movies.model";

import logger from "../../common/utils/logger";
import {
  ConflictError,
  InternalServerError,
} from "../../common/errors/http.errors";
import { MovieRepository } from "./movies.repository";

export class MovieService {
  private movieRepository = new MovieRepository();

  public async createMovie(movieData: CreateMovieDto): Promise<Movie> {
    try {
      console.log("movie data in service", movieData);
      // 3. The service recieves the DTO.

      // The service knows that the repository's `create` method
      // expects an object that looks like a partial `Movie` entity.
      // In this case, the CreateMovieDto is already compatible.

      // 4. The service calls the repository with the data.
      const createdMovie = await this.movieRepository.create(movieData);

      return createdMovie;
    } catch (error) {
      
      // 2. If the repository throws an error, we catch it here.
      // 3. We check if the error is a known type. For example, a duplicate key error.
      // The `isDuplicateKeyError` function is a placeholder for your specific DB/ORM check.

      if (this.isDuplicateKeyError(error)) {
        // 4. We throw a specific, meaningful HTTP error. This is much better than a generic 500.
        // The controller will catch this and know to send a 409 Conflict status.
        throw new ConflictError(
          `A movie with the title "${movieData.title}" already exists.`
        );
      }

      // 5. For any other unexpected errors, we log it and throw a generic server error.
      logger.error("Error creating movie:", error); // Important for debugging
      throw new InternalServerError(
        "An unexpected error occurred while creating the movie."
      );
    }
  }
  public async updateMovie(
    id: number,
    movieData: Partial<CreateMovieDto>
  ): Promise<Movie | null> {
    try {
      const updatedMovie = await this.movieRepository.updateMovie(
        id,
        movieData
      );
      return updatedMovie;
    } catch (error) {
      logger.error("Error updating movie:", error);
      throw new InternalServerError(
        "An unexpected error occurred while updating the movie."
      );
    }
  }

  // This is a helper method. The actual implementation depends on your database driver or ORM.
  // For example, with PostgreSQL, you might check `error.code === '23505'`.
  private isDuplicateKeyError(error: any): boolean {
    // PSEUDO-CODE: Replace with your actual error checking logic
    if (error && error.code === "23505") {
      // Example for PostgreSQL unique violation
      return true;
    }
    return false;
  }
}
