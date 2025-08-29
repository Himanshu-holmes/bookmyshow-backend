/**
 * Interface for fetching seat information and availability.
 */
export interface SeatRepository {
  findSeatsByScreenId(screenId: number): Promise<Seat[]>;
  // This is a complex query, representing the state of seats for a *specific show*
  findSeatStatusForShow(
    showId: number
  ): Promise<{ seat: Seat; status: "AVAILABLE" | "BOOKED" }[]>;
}
