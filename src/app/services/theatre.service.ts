import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Theatre, Showtime } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class TheatreService {
  private apiUrl = 'http://localhost:3000';

  private staticTheatres: Theatre[] = [
    {
      id: 1, name: 'CineMax IMAX', location: 'Mumbai, Andheri West',
      address: 'Phoenix Palladium Mall, 462, Senapati Bapat Marg, Lower Parel, Mumbai',
      facilities: ['IMAX', '4DX', 'Dolby Atmos', 'Recliner Seats', 'Food Court'],
      isPremium: true, screens: 8, rating: 4.8
    },
    {
      id: 2, name: 'PVR Cinemas Gold', location: 'Delhi, Connaught Place',
      address: 'Rivoli Building, A-3, Connaught Place, New Delhi',
      facilities: ['Dolby Atmos', '4K Projection', 'Lounge', 'Valet Parking'],
      isPremium: true, screens: 6, rating: 4.5
    },
    {
      id: 3, name: 'Inox Multiplex', location: 'Bangalore, Koramangala',
      address: 'Forum Mall, 21, Hosur Road, Koramangala, Bangalore',
      facilities: ['Dolby Digital', '3D', 'Snack Bar'],
      isPremium: false, screens: 5, rating: 4.2
    }
  ];

  private staticShowtimes: Showtime[] = [
    { id: 1, movieId: 1, theatreId: 1, date: '2024-12-20', time: '10:00 AM', format: 'IMAX', availableSeats: 45, totalSeats: 120, price: 450 },
    { id: 2, movieId: 1, theatreId: 1, date: '2024-12-20', time: '2:00 PM', format: 'IMAX', availableSeats: 80, totalSeats: 120, price: 450 },
    { id: 3, movieId: 1, theatreId: 1, date: '2024-12-20', time: '6:30 PM', format: '4DX', availableSeats: 20, totalSeats: 80, price: 550 },
    { id: 4, movieId: 1, theatreId: 2, date: '2024-12-20', time: '11:00 AM', format: '2D', availableSeats: 100, totalSeats: 150, price: 350 },
    { id: 5, movieId: 1, theatreId: 3, date: '2024-12-20', time: '9:00 AM', format: '2D', availableSeats: 60, totalSeats: 100, price: 280 },
    { id: 6, movieId: 2, theatreId: 1, date: '2024-12-20', time: '12:00 PM', format: 'IMAX', availableSeats: 95, totalSeats: 120, price: 450 },
    { id: 7, movieId: 2, theatreId: 2, date: '2024-12-20', time: '3:00 PM', format: 'Dolby Atmos', availableSeats: 50, totalSeats: 150, price: 400 },
    { id: 8, movieId: 3, theatreId: 3, date: '2024-12-20', time: '4:00 PM', format: '2D', availableSeats: 70, totalSeats: 100, price: 280 },
    { id: 9, movieId: 4, theatreId: 1, date: '2024-12-20', time: '7:00 PM', format: 'IMAX', availableSeats: 30, totalSeats: 120, price: 450 },
    { id: 10, movieId: 5, theatreId: 2, date: '2024-12-20', time: '5:30 PM', format: '4K', availableSeats: 85, totalSeats: 150, price: 380 }
  ];

  constructor(private http: HttpClient) {}

  getTheatres(): Observable<Theatre[]> {
    return this.http.get<Theatre[]>(`${this.apiUrl}/theatres`).pipe(
      catchError(() => of(this.staticTheatres))
    );
  }

  getTheatreById(id: number): Observable<Theatre | undefined> {
    return this.http.get<Theatre>(`${this.apiUrl}/theatres/${id}`).pipe(
      catchError(() => of(this.staticTheatres.find(t => t.id === id)))
    );
  }

  getShowtimes(movieId: number): Observable<Showtime[]> {
    return this.http.get<Showtime[]>(`${this.apiUrl}/showtimes?movieId=${movieId}`).pipe(
      catchError(() => of(this.staticShowtimes.filter(s => s.movieId === movieId)))
    );
  }

  getShowtimeById(id: number): Observable<Showtime | undefined> {
    return this.http.get<Showtime>(`${this.apiUrl}/showtimes/${id}`).pipe(
      catchError(() => of(this.staticShowtimes.find(s => s.id === id)))
    );
  }

  getAllShowtimes(): Observable<Showtime[]> {
    return this.http.get<Showtime[]>(`${this.apiUrl}/showtimes`).pipe(
      catchError(() => of(this.staticShowtimes))
    );
  }
}
