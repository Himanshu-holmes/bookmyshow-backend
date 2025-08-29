/**
 * Handles data access for Shows. This is a central repository.
 */
export interface ShowRepository {
  createShow(showData: ShowCreateDto): Promise<Show>;
  findShowById(id: number): Promise<Show | null>;
  // Powerful find method to support the primary /shows endpoint
  findShows(filters: {
    movieId?: number;
    venueId?: number;
    date?: Date;
  }): Promise<Show[]>;
  updateShow(id: number, showData: ShowUpdateDto): Promise<Show | null>;
  deleteShow(id: number): Promise<boolean>;
}
