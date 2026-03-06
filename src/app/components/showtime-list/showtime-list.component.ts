import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { forkJoin } from 'rxjs';
import { MovieService } from '../../services/movie.service';
import { TheatreService } from '../../services/theatre.service';
import { BookingService } from '../../services/booking.service';
import { Movie, Showtime, Theatre } from '../../models/models';

interface ShowtimeGroup {
  theatre: Theatre;
  showtimes: Showtime[];
}

@Component({
  selector: 'app-showtime-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatTableModule,
    MatChipsModule, MatSelectModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatDividerModule
  ],
  templateUrl: './showtime-list.component.html',
  styleUrls: ['./showtime-list.component.scss']
})
export class ShowtimeListComponent implements OnInit {
  movie: Movie | null = null;
  showtimeGroups: ShowtimeGroup[] = [];
  loading = true;
  displayedColumns = ['time', 'format', 'available', 'price', 'action'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private theatreService: TheatreService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({
      movie: this.movieService.getMovieById(movieId),
      showtimes: this.theatreService.getShowtimes(movieId),
      theatres: this.theatreService.getTheatres()
    }).subscribe({
      next: ({ movie, showtimes, theatres }) => {
        this.movie = movie;
        this.groupShowtimes(showtimes, theatres);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  groupShowtimes(showtimes: Showtime[], theatres: Theatre[]): void {
    const theatreMap = new Map(theatres.map(t => [t.id, t]));
    const grouped = new Map<number, ShowtimeGroup>();

    showtimes.forEach(st => {
      const theatre = theatreMap.get(st.theatreId);
      if (!theatre) return;
      if (!grouped.has(st.theatreId)) {
        grouped.set(st.theatreId, { theatre, showtimes: [] });
      }
      grouped.get(st.theatreId)!.showtimes.push(st);
    });

    this.showtimeGroups = Array.from(grouped.values());
  }

  selectShowtime(showtime: Showtime, theatre: Theatre): void {
    if (showtime.availableSeats === 0) return;
    this.bookingService.setCurrentBooking({
      movieId: this.movie!.id,
      showtimeId: showtime.id,
      theatreId: theatre.id,
      movie: this.movie!,
      showtime: { ...showtime, theatre },
      theatre
    });
    this.bookingService.clearSelection();
    this.router.navigate(['/seats', showtime.id]);
  }

  getAvailabilityClass(available: number, total: number): string {
    const pct = available / total;
    if (pct > 0.5) return 'avail-high';
    if (pct > 0.2) return 'avail-medium';
    if (pct > 0) return 'avail-low';
    return 'avail-none';
  }
}
