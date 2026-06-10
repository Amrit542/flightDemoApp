import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { Hotel } from '../models/hotel.model';

@Injectable({
  providedIn: 'root',
})
export class HotelService {

  private hotels$: Observable<Hotel[]> | undefined;

  constructor(private http: HttpClient) { }

  getHotels(): Observable<Hotel[]> {
    if (!this.hotels$) {
      this.hotels$ = this.http.get<Hotel[]>('assets/hotels.json').pipe(shareReplay(1));
    }

    return this.hotels$;
  }

  searchHotels(city: string): Observable<Hotel[]> {

    const normalizedCity = city.trim().toLowerCase();

    return this.getHotels().pipe(
      map((hotels) =>
        hotels.filter(hotel =>
          hotel.city.toLowerCase().includes(normalizedCity)
        )
      )
    );
  }


}
