import { Pipe, PipeTransform } from '@angular/core';
import { Movie } from '../models/models';

// Filter movies by genre
@Pipe({
  name: 'filterByGenre',
  standalone: true
})
export class FilterByGenrePipe implements PipeTransform {
  transform(movies: Movie[], genre: string): Movie[] {
    if (!genre || genre === 'All') return movies;
    return movies.filter(m => m.genre.includes(genre));
  }
}

// Filter movies by language
@Pipe({
  name: 'filterByLanguage',
  standalone: true
})
export class FilterByLanguagePipe implements PipeTransform {
  transform(movies: Movie[], language: string): Movie[] {
    if (!language || language === 'All') return movies;
    return movies.filter(m => m.language === language);
  }
}

// Filter movies by minimum rating
@Pipe({
  name: 'filterByRating',
  standalone: true
})
export class FilterByRatingPipe implements PipeTransform {
  transform(movies: Movie[], minRating: number): Movie[] {
    if (!minRating) return movies;
    return movies.filter(m => m.rating >= minRating);
  }
}

// Duration formatter: converts minutes to "Xh Ym"
@Pipe({
  name: 'duration',
  standalone: true
})
export class DurationPipe implements PipeTransform {
  transform(minutes: number): string {
    if (!minutes) return '';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  }
}

// Seat availability percentage
@Pipe({
  name: 'availabilityPercent',
  standalone: true
})
export class AvailabilityPercentPipe implements PipeTransform {
  transform(available: number, total: number): number {
    if (!total) return 0;
    return Math.round((available / total) * 100);
  }
}
