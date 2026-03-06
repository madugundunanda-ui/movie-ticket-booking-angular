import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Booking, Seat, SeatRow } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = 'http://localhost:3000';

  private currentBookingSubject = new BehaviorSubject<Partial<Booking>>({});
  currentBooking$ = this.currentBookingSubject.asObservable();

  private selectedSeatsSubject = new BehaviorSubject<string[]>([]);
  selectedSeats$ = this.selectedSeatsSubject.asObservable();

  // Simulated booked seats per showtime
  private bookedSeatsMap: { [key: number]: string[] } = {
    1: ['A1', 'A2', 'B3', 'B4', 'C5', 'D1', 'D2'],
    2: ['A3', 'A4', 'B1', 'B2'],
    3: ['A1', 'A2', 'A3', 'B1', 'B2', 'B3', 'C1', 'C2', 'C3', 'D1', 'D2', 'E1'],
    6: ['C1', 'C2', 'D3', 'D4'],
    9: ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'B2', 'C3', 'D2']
  };

  constructor(private http: HttpClient) {}

  generateSeatLayout(showtimeId: number): SeatRow[] {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = 10;
    const bookedSeats = this.bookedSeatsMap[showtimeId] || [];
    const selectedSeats = this.selectedSeatsSubject.value;

    return rows.map(row => ({
      row,
      seats: Array.from({ length: seatsPerRow }, (_, i) => {
        const seatId = `${row}${i + 1}`;
        const isBooked = bookedSeats.includes(seatId);
        const isSelected = selectedSeats.includes(seatId);
        const isPremium = ['A', 'B'].includes(row);
        const isRecliner = row === 'H';

        let status: Seat['status'] = 'available';
        if (isBooked) status = 'booked';
        else if (isSelected) status = 'selected';

        return {
          id: seatId,
          row,
          number: i + 1,
          status,
          type: isRecliner ? 'recliner' : isPremium ? 'premium' : 'regular',
          price: isRecliner ? 600 : isPremium ? 450 : 300
        } as Seat;
      })
    }));
  }

  toggleSeatSelection(seatId: string): void {
    const current = this.selectedSeatsSubject.value;
    const updated = current.includes(seatId)
      ? current.filter(s => s !== seatId)
      : [...current, seatId];
    this.selectedSeatsSubject.next(updated);
  }

  clearSelection(): void {
    this.selectedSeatsSubject.next([]);
  }

  setCurrentBooking(booking: Partial<Booking>): void {
    this.currentBookingSubject.next({
      ...this.currentBookingSubject.value,
      ...booking
    });
  }

  createBooking(booking: Omit<Booking, 'id'>): Observable<Booking> {
    const newBooking: Booking = {
      ...booking,
      id: 'BK' + Date.now().toString().slice(-6)
    };

    return this.http.post<Booking>(`${this.apiUrl}/bookings`, newBooking).pipe(
      catchError(() => {
        // Save locally if server unavailable
        const existing = this.getLocalBookings();
        existing.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(existing));
        return of(newBooking);
      })
    );
  }

  getBookings(userId: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.apiUrl}/bookings?userId=${userId}`).pipe(
      catchError(() => of(this.getLocalBookings().filter(b => b.userId === userId)))
    );
  }

  cancelBooking(id: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/bookings/${id}`, { status: 'cancelled' }).pipe(
      catchError(() => {
        const bookings = this.getLocalBookings();
        const idx = bookings.findIndex(b => b.id === id);
        if (idx !== -1) bookings[idx].status = 'cancelled';
        localStorage.setItem('bookings', JSON.stringify(bookings));
        return of(void 0);
      })
    );
  }

  private getLocalBookings(): Booking[] {
    try {
      return JSON.parse(localStorage.getItem('bookings') || '[]');
    } catch {
      return [];
    }
  }

  calculateTotal(seats: string[], basePrice: number): number {
    return seats.reduce((total, seatId) => {
      const row = seatId.charAt(0);
      if (seatId.startsWith('H')) return total + 600;
      if (['A', 'B'].includes(row)) return total + 450;
      return total + basePrice;
    }, 0);
  }
}
