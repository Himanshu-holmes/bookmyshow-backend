/**
 * Handles data access for Screens, usually in the context of a Venue.
 */
export interface ScreenRepository {
  createScreen(screenData: ScreenCreateDto): Promise<Screen>;
  findScreenById(id: number): Promise<Screen | null>;
  findScreensByVenueId(venueId: number): Promise<Screen[]>;
  updateScreen(id: number, screenData: ScreenUpdateDto): Promise<Screen | null>;
  deleteScreen(id: number): Promise<boolean>;
}
