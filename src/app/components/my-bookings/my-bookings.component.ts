import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { Booking } from '../../models/models';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatIconModule, MatDividerModule, MatProgressSpinnerModule, MatDialogModule
  ],
  templateUrl: './my-bookings.component.html',
  styleUrls: ['./my-bookings.component.scss']
})
export class MyBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  loading = true;

  constructor(
    private bookingService: BookingService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    const userId = user?.id || 'user1';
    this.bookingService.getBookings(userId).subscribe({
      next: bookings => {
        this.bookings = bookings;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  cancelBooking(booking: Booking): void {
    if (booking.status === 'cancelled') return;
    this.bookingService.cancelBooking(booking.id).subscribe(() => {
      booking.status = 'cancelled';
      this.snackBar.open('Booking cancelled successfully. Refund initiated.', 'OK', { duration: 3000 });
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'confirmed': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#ff9800';
    }
  }
}
