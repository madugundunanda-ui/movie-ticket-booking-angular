// Movie Model
export interface Movie {
  id: number;
  title: string;
  genre: string[];
  language: string;
  duration: number; // in minutes
  rating: number;
  description: string;
  cast: string[];
  director: string;
  releaseDate: string;
  posterUrl: string;
  bannerUrl: string;
  price: number;
  status: 'now_showing' | 'coming_soon' | 'ended';
  trailer?: string;
}

// Theatre Model
export interface Theatre {
  id: number;
  name: string;
  location: string;
  address: string;
  facilities: string[];
  isPremium: boolean;
  screens: number;
  rating: number;
}

// Showtime Model
export interface Showtime {
  id: number;
  movieId: number;
  theatreId: number;
  date: string;
  time: string;
  format: string; // IMAX, 2D, 3D, 4DX, etc.
  availableSeats: number;
  totalSeats: number;
  price: number;
  theatre?: Theatre; // populated on fetch
  movie?: Movie;     // populated on fetch
}

// Seat Model
export type SeatStatus = 'available' | 'booked' | 'selected' | 'premium';

export interface Seat {
  id: string;       // e.g., "A1", "B5"
  row: string;
  number: number;
  status: SeatStatus;
  type: 'regular' | 'premium' | 'recliner';
  price: number;
}

// Seat Row Model
export interface SeatRow {
  row: string;
  seats: Seat[];
}

// Booking Model
export interface Booking {
  id: string;
  movieId: number;
  showtimeId: number;
  theatreId: number;
  userId: string;
  seats: string[];
  totalAmount: number;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  movie?: Movie;
  showtime?: Showtime;
  theatre?: Theatre;
}

// User Model
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

// Filter Model
export interface MovieFilter {
  genre?: string;
  language?: string;
  rating?: number;
  status?: string;
  searchQuery?: string;
}

// Booking Form Model
export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  selectedSeats: string[];
}

// Contact Form Model
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
