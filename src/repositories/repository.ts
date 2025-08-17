interface MoviesRepository {
    createMovie(movieData:any): Promise<any>;
    getAllMovies(): Promise<any>;
    getMovieById(id: number): Promise<any>;
    updateMovie(id: number, movieData: any): Promise<any>;
    deleteMovie(id: number): Promise<any>;

}

interface BookingRepository {
    createBooking(bookingData: any): Promise<any>;
    getBookingById(id: number): Promise<any>;
    getAllBookings(): Promise<any>;
    updateBooking(id: number, bookingData: any): Promise<any>;
    deleteBooking(id: number): Promise<any>;
}
interface UserRepository {
    getAllUsers(): Promise<any>;
    createUser(userData: any): Promise<any>;
    getUserById(id: number): Promise<any>;
    updateUser(id: number, userData: any): Promise<any>;
    deleteUser(id: number): Promise<any>; 
}
interface VenueRepository {
    createVenue(venueData: any): Promise<any>;
    getAllVenues(): Promise<any>;
    getVenueById(id: number): Promise<any>;
    updateVenue(id: number, venueData: any): Promise<any>;
    deleteVenue(id: number): Promise<any>;
}
export type {
    MoviesRepository,
    BookingRepository,
    UserRepository,
    VenueRepository
};