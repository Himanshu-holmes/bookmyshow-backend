/**
 * Handles data access for Venues.
 */
export interface VenueRepository {
  createVenue(venueData: VenueCreateDto): Promise<Venue>;
  findVenueById(id: number): Promise<Venue | null>;
  findAllVenues(filters?: { location?: string }): Promise<Venue[]>;
  updateVenue(id: number, venueData: VenueUpdateDto): Promise<Venue | null>;
  deleteVenue(id: number): Promise<boolean>;
}
