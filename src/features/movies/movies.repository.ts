import db from "../../config/db";
import type { CreateMovieDto } from "./dto/create-movies.dto";
import type { UpdateMovieDto } from "./dto/update-movies.dto";
import type { Movie } from "./movies.model";

/**
 * Handles data access for Movies.
 */
export interface IMoviesRepository {
  create(movieData: CreateMovieDto): Promise<Movie>;
  findMovieById(id: number): Promise<Movie | null>;
  findAllMovies(filters?: {
    genre?: string;
    language?: string;
  }): Promise<Movie[]>;
  updateMovie(id: number, movieData: UpdateMovieDto): Promise<Movie | null>;
  deleteMovie(id: number): Promise<boolean>;
}




export class MovieRepository implements IMoviesRepository {
  public async create(data: CreateMovieDto): Promise<Movie> {
    
    const query = `INSERT INTO movies (title, description, duration_mins, language, release_date, genre, rating)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`
  console.log("db",db)
    const result = await db.query(
      query,
      [
        data.title,
        data.description,
        data.duration_mins,
        data.language,
        data.release_date,
        data.genre,
        data.rating,
      
      ]
    )

    return result.rows[0];
  }
  public async findMovieById(id: number): Promise<Movie | null> {

    const query = `SELECT * FROM movies WHERE id = $1`;
    const result = await db.query(query, [id]);
    if (result.rows.length === 0) {
      return null
    }
    return result.rows[0]; 
  }

  public async findAllMovies(filters?: {
    genre?: string;
    language?: string;
  }): Promise<Movie[]> {
    // Simulate DB lookup with optional filters
    return []; // Replace with actual DB call
  }
  public async updateMovie(
    id: number,
    data: UpdateMovieDto
  ): Promise<Movie | null> {
    // Simulate DB update
    return null; // Replace with actual DB call
  }
  public async deleteMovie(id: number): Promise<boolean> {
    // Simulate DB delete
    return true; // Replace with actual DB call
  }

}
