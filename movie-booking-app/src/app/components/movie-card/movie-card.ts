
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Movie } from '../../models/movie';

import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';

import { DiscountedPricePipe } from '../../pipes/discounted-price-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    DiscountedPricePipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input({ required: true }) movie!: Movie;

  @Input() showTiming: string = '';

  @Output() book = new EventEmitter<Movie>();

  bookTicket(): void {

    if (
      this.movie.status === 'Now Showing' &&
      this.movie.availableSeats > 0
    ) {
      this.book.emit(this.movie);
    }

  }

  get seatPercentage(): number {

    return (this.movie.availableSeats / this.movie.totalSeats) * 100;

  }

}
