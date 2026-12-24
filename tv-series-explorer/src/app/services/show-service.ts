import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Episode, SearchResult, Show } from '../models/tvmaze';
@Injectable({ providedIn: 'root' })
export class ShowService {
 private http = inject(HttpClient); private base = 'https://api.tvmaze.com';
 getAllShows(): Observable<Show[]> { return this.http.get<Show[]>(`${this.base}/shows?page=0`); }
 getShowById(id: number): Observable<Show> { return this.http.get<Show>(`${this.base}/shows/${id}`); }
 searchShows(name: string): Observable<Show[]> { return this.http.get<SearchResult[]>(`${this.base}/search/shows`, { params: { q: name } }).pipe(map(rows => rows.map(row => row.show))); }
 getEpisodesByShowId(id: number): Observable<Episode[]> { return this.http.get<Episode[]>(`${this.base}/shows/${id}/episodes`); }
}
