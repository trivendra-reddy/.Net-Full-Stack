
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../models/movie';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MovieCard,FormsModule],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';
  selectedTiming: string = '10:00 AM';
  selectedMovie: Movie | null = null;

  languages: string[] = [
    'Telugu',
    'Hindi',
    'English',
    'Tamil',
    'Malayalam'
  ];

  showTimings: string[] = [
    '10:00 AM',
    '01:00 PM',
    '04:00 PM',
    '07:00 PM',
    '10:00 PM'
  ];

  movies: Movie[] = [

    {
      id: 1,
      name: 'RRR',
      poster: 'https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeF1lgXO.jpg',
      language: 'Telugu',
      genre: 'action drama',
      description: 'A fictional story about two legendary revolutionaries and their journey away from home before they began fighting for their country.',
      releaseDate: new Date('2022-03-25'),
      duration: 187,
      ticketPrice: 250,
      discount: 10,
      rating: 8.8,
      availableSeats: 50,
      totalSeats: 50,
      status: 'Now Showing'
    },

    {
      id: 2,
      name: 'Pushpa 2',
      poster: 'https://image.tmdb.org/t/p/w500/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg',
      language: 'Telugu',
      genre: 'action thriller',
      description: 'Pushpa returns with a powerful continuation of his journey in the world of red sandalwood smuggling.',
      releaseDate: new Date('2024-12-05'),
      duration: 200,
      ticketPrice: 300,
      discount: 15,
      rating: 8.2,
      availableSeats: 0,
      totalSeats: 50,
      status: 'Housefull'
    },

    {
      id: 3,
      name: 'Kalki 2898 AD',
      poster: 'https://image.tmdb.org/t/p/w500/1Kp8E5Y5f2l6j6p8Y4k6m9j3.jpg',
      language: 'Telugu',
      genre: 'science fiction',
      description: 'A futuristic story inspired by Indian mythology, following the journey of a mysterious warrior.',
      releaseDate: new Date('2024-06-27'),
      duration: 181,
      ticketPrice: 280,
      discount: 10,
      rating: 8.5,
      availableSeats: 35,
      totalSeats: 50,
      status: 'Now Showing'
    },

    {
      id: 4,
      name: 'Jawan',
      poster: 'https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8u9lJ9tY6r7pJ.jpg',
      language: 'Hindi',
      genre: 'action thriller',
      description: 'A man driven by a personal mission takes on corruption and injustice.',
      releaseDate: new Date('2023-09-07'),
      duration: 169,
      ticketPrice: 220,
      discount: 20,
      rating: 7.8,
      availableSeats: 25,
      totalSeats: 50,
      status: 'Now Showing'
    },

    {
      id: 5,
      name: 'Avatar: Fire and Ash',
      poster: 'https://image.tmdb.org/t/p/w500/placeholder.jpg',
      language: 'English',
      genre: 'science fiction',
      description: 'An upcoming journey into the world of Pandora and its mysterious inhabitants.',
      releaseDate: new Date('2026-12-19'),
      duration: 195,
      ticketPrice: 350,
      discount: 5,
      rating: 0,
      availableSeats: 50,
      totalSeats: 50,
      status: 'Coming Soon'
    },

    {
      id: 6,
      name: 'Leo',
      poster: 'https://image.tmdb.org/t/p/w500/placeholder.jpg',
      language: 'Tamil',
      genre: 'action thriller',
      description: 'A quiet cafe owner faces a mysterious past and dangerous enemies.',
      releaseDate: new Date('2023-10-19'),
      duration: 164,
      ticketPrice: 200,
      discount: 10,
      rating: 7.9,
      availableSeats: 20,
      totalSeats: 50,
      status: 'Now Showing'
    },

    {
      id: 7,
      name: 'Manjummel Boys',
      poster: 'https://image.tmdb.org/t/p/w500/placeholder.jpg',
      language: 'Malayalam',
      genre: 'adventure thriller',
      description: 'A group of friends experience an unforgettable adventure during their trip.',
      releaseDate: new Date('2024-02-22'),
      duration: 135,
      ticketPrice: 180,
      discount: 10,
      rating: 8.3,
      availableSeats: 0,
      totalSeats: 50,
      status: 'Housefull'
    },

    {
      id: 8,
      name: 'Devara',
      poster: 'https://image.tmdb.org/t/p/w500/placeholder.jpg',
      language: 'Telugu',
      genre: 'action drama',
      description: 'A powerful story set around the sea, courage, fear and a mysterious warrior.',
      releaseDate: new Date('2024-09-27'),
      duration: 175,
      ticketPrice: 260,
      discount: 12,
      rating: 7.5,
      availableSeats: 50,
      totalSeats: 50,
      status: 'Now Showing'
    }

  ];

  get filteredMovies(): Movie[] {

    return this.movies.filter(movie => {

      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;

    });

  }

  getMovieBooked(movie: Movie): void {

    if (movie.status !== 'Now Showing' ||
        movie.availableSeats <= 0) {
      return;
    }

    movie.availableSeats--;

    if (movie.availableSeats === 0) {
      movie.status = 'Housefull';
    }

    this.selectedMovie = movie;

  }

  trackByMovieId(index: number, movie: Movie): number {
    return movie.id;
  }

}
