import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { BookingService } from '../../services/booking.service';
import { SeatRow, Booking } from '../../models/models';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [
    CommonModule, RouterLink, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule,
    MatInputModule, MatDividerModule, MatProgressSpinnerModule
  ],
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.scss']
})
export class SeatSelectionComponent implements OnInit, OnDestroy {
  showtimeId!: number;
  seatRows: SeatRow[] = [];
  selectedSeats: string[] = [];
  currentBooking: Partial<Booking> = {};
  totalAmount = 0;
  bookingForm!: FormGroup;
  submitting = false;

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private authService: AuthService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.showtimeId = Number(this.route.snapshot.paramMap.get('id'));

    this.bookingForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]]
    });

    // Pre-fill form if user is logged in
    const user = this.authService.getCurrentUser();
    if (user) {
      this.bookingForm.patchValue({ name: user.name, email: user.email });
    }

    this.seatRows = this.bookingService.generateSeatLayout(this.showtimeId);

    combineLatest([
      this.bookingService.selectedSeats$,
      this.bookingService.currentBooking$
    ]).pipe(takeUntil(this.destroy$)).subscribe(([seats, booking]) => {
      this.selectedSeats = seats;
      this.currentBooking = booking;
      this.updateSeatLayout();
      const basePrice = booking.showtime?.price || 300;
      this.totalAmount = this.bookingService.calculateTotal(seats, basePrice);
    });
  }

  updateSeatLayout(): void {
    this.seatRows = this.seatRows.map(row => ({
      ...row,
      seats: row.seats.map(seat => {
        if (seat.status === 'booked') return seat;
        return {
          ...seat,
          status: this.selectedSeats.includes(seat.id) ? 'selected' : 'available'
        };
      })
    }));
  }

  toggleSeat(seatId: string, status: string): void {
    if (status === 'booked') return;
    if (status === 'available' && this.selectedSeats.length >= 6) {
      this.snackBar.open('Maximum 6 seats can be selected at once.', 'OK', { duration: 3000 });
      return;
    }
    this.bookingService.toggleSeatSelection(seatId);
  }

  proceedToBooking(): void {
    if (this.selectedSeats.length === 0) {
      this.snackBar.open('Please select at least one seat.', 'OK', { duration: 3000 });
      return;
    }
    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      this.snackBar.open('Please fill in all required details.', 'OK', { duration: 3000 });
      return;
    }

    this.submitting = true;
    const formValue = this.bookingForm.value;
    const booking: Omit<Booking, 'id'> = {
      movieId: this.currentBooking.movieId!,
      showtimeId: this.showtimeId,
      theatreId: this.currentBooking.theatreId!,
      userId: this.authService.getCurrentUser()?.id || 'guest_' + Date.now(),
      seats: this.selectedSeats,
      totalAmount: this.totalAmount,
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'confirmed',
      paymentStatus: 'paid',
      movie: this.currentBooking.movie,
      showtime: this.currentBooking.showtime,
      theatre: this.currentBooking.theatre
    };

    this.bookingService.createBooking(booking).subscribe({
      next: (created) => {
        this.bookingService.setCurrentBooking({ ...booking, id: created.id });
        this.router.navigate(['/booking-summary']);
      },
      error: () => {
        this.submitting = false;
        this.snackBar.open('Booking failed. Please try again.', 'Retry', { duration: 3000 });
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
