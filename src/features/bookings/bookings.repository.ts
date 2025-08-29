/**
 * Handles the creation and management of Bookings.
 */
export interface BookingRepository {
  /**
   * Creates a booking and its associated seat reservations in a transaction.
   * @param bookingData Contains user, show, and selected seat IDs.
   * @returns The newly created booking record.
   */
  createBooking(bookingData: BookingCreateDto): Promise<Booking>;
  findBookingById(id: number): Promise<Booking | null>;
  findBookingsByUserId(userId: number): Promise<Booking[]>;
  /**
   * Updates the status of a booking (e.g., from PENDING to CONFIRMED).
   * @param id The ID of the booking to update.
   * @param status The new status.
   * @returns The updated booking record.
   */
  updateBookingStatus(
    id: number,
    status: BookingStatus
  ): Promise<Booking | null>;
}
