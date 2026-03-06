import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/models';
import { DurationPipe } from '../../pipes/custom-pipes';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, FormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatChipsModule,
    MatSelectModule, MatInputModule, MatFormFieldModule,
    MatProgressSpinnerModule, MatDividerModule, DurationPipe
  ],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit, OnDestroy {
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  genres: string[] = [];
  languages: string[] = [];
  loading = true;

  searchQuery = '';
  selectedGenre = 'All';
  selectedLanguage = 'All';
  selectedStatus = 'All';
  minRating = 0;

  private destroy$ = new Subject<void>();

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
    this.loadFilters();
  }

  loadMovies(): void {
    this.movieService.getMovies().pipe(takeUntil(this.destroy$)).subscribe({
      next: movies => { this.movies = movies; this.applyFilters(); this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  loadFilters(): void {
    this.movieService.getGenres().pipe(takeUntil(this.destroy$)).subscribe(g => { this.genres = ['All', ...g]; });
    this.movieService.getLanguages().pipe(takeUntil(this.destroy$)).subscribe(l => { this.languages = ['All', ...l]; });
  }

  applyFilters(): void {
    this.filteredMovies = this.movies.filter(movie => {
      const matchesSearch = !this.searchQuery ||
        movie.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        movie.cast.some(c => c.toLowerCase().includes(this.searchQuery.toLowerCase()));
      const matchesGenre = this.selectedGenre === 'All' || movie.genre.includes(this.selectedGenre);
      const matchesLanguage = this.selectedLanguage === 'All' || movie.language === this.selectedLanguage;
      const matchesStatus = this.selectedStatus === 'All' || movie.status === this.selectedStatus;
      const matchesRating = movie.rating >= this.minRating;
      return matchesSearch && matchesGenre && matchesLanguage && matchesStatus && matchesRating;
    });
  }

  clearFilters(): void {
    this.searchQuery = ''; this.selectedGenre = 'All';
    this.selectedLanguage = 'All'; this.selectedStatus = 'All'; this.minRating = 0;
    this.applyFilters();
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
    const parent = img.parentElement;
    if (parent && !parent.querySelector('.img-fallback')) {
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.innerHTML = '<span class="material-icons">movie</span>';
      parent.appendChild(fallback);
    }
  }

  ngOnDestroy(): void { this.destroy$.next(); this.destroy$.complete(); }
}
