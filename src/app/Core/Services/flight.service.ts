import { Injectable } from '@angular/core';
import { map, Observable, shareReplay } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Flight, FlightSearch } from '../models/flight.model';

@Injectable({
  providedIn: 'root',
})
export class FlightService {

  private flights$: Observable<Flight[]> | undefined;

  constructor(private http: HttpClient) { }


  getFlights(): Observable<Flight[]> {

    if (!this.flights$) {
      this.flights$ = this.http.get<Flight[]>('assets/flights.json')
        .pipe(shareReplay(1));
    }

    return this.flights$;
  }

  getFlightById(id: string): Observable<Flight | undefined> {

    return this.getFlights().pipe(
      map(flights =>
        flights.find(flight => flight.id === id)

      )
    );
  }

  searchFlights(search: Partial<FlightSearch>): Observable<Flight[]> {

    const from = search.from?.trim().toLowerCase();
    const to = search.to?.trim().toLowerCase();

    return this.getFlights().pipe(
      map((flights) =>
        flights.filter((flight) => {
          const matchesFrom = !from || flight.from.toLowerCase().includes(from);
          const matchesTo = !to || flight.to.toLowerCase().includes(to);

          return matchesFrom && matchesTo;
        }),
      ),
    );
  }

}
