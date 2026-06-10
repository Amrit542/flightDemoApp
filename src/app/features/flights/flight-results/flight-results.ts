import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { map, Observable, switchMap } from 'rxjs';
import { FlightService } from '../../../Core/Services/flight.service';
import { Flight, FlightSearch } from '../../../Core/models/flight.model';

@Component({
  selector: 'app-flight-results',
  imports: [AsyncPipe, CurrencyPipe, RouterLink, MatButtonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './flight-results.html',
  styleUrl: './flight-results.scss',
})
export class FlightResults {

  private readonly route = inject(ActivatedRoute);
  private readonly flightService = inject(FlightService);

  protected readonly search$ =
    this.route.queryParams.pipe(
      map(params => ({
        from: params['from'] ?? '',
        to: params['to'] ?? '',
        departureDate: params['departureDate'] ?? '',
        returnDate: params['returnDate'] ?? '',
        passengers: +params['passengers'] || 1,
      })),
    );


  protected readonly flights$: Observable<Flight[]> =
    this.search$.pipe(
      switchMap((search: Partial<FlightSearch>) => this.flightService.searchFlights(search))
    );






}
