import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/movies',
    pathMatch: 'full'
  },
  {
    path: 'movies',
    loadComponent: () =>
      import('./components/movie-list/movie-list.component').then(m => m.MovieListComponent),
    title: 'Movies | CineMax'
  },
  {
    path: 'movie/:id',
    loadComponent: () =>
      import('./components/movie-detail/movie-detail.component').then(m => m.MovieDetailComponent),
    title: 'Movie Detail | CineMax'
  },
  {
    path: 'showtimes/:id',
    loadComponent: () =>
      import('./components/showtime-list/showtime-list.component').then(m => m.ShowtimeListComponent),
    title: 'Showtimes | CineMax'
  },
  {
    path: 'seats/:id',
    loadComponent: () =>
      import('./components/seat-selection/seat-selection.component').then(m => m.SeatSelectionComponent),
    title: 'Select Seats | CineMax'
  },
  {
    path: 'booking-summary',
    loadComponent: () =>
      import('./components/booking-summary/booking-summary.component').then(m => m.BookingSummaryComponent),
    title: 'Booking Confirmed | CineMax'
  },
  {
    path: 'my-bookings',
    loadComponent: () =>
      import('./components/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent),
    title: 'My Bookings | CineMax'
  },
  {
    path: '**',
    redirectTo: '/movies'
  }
];
