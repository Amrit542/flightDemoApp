import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FlightService } from '../../../Core/Services/flight.service';
import { Flight } from '../../../Core/models/flight.model';
import { BookingService } from '../../../Core/Services/booking.service';
import { Booking } from '../../../Core/models/booking.model';

@Component({
  selector: 'app-flight-details',
  imports: [CurrencyPipe, RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './flight-details.html',
  styleUrl: './flight-details.scss',
})
export class FlightDetails implements OnInit {

  protected readonly flight = signal<Flight | undefined>(undefined);
  protected readonly bookingMessage = signal('');


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private FlightService: FlightService,
    private bookingService: BookingService

  ) { }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.FlightService.getFlightById(id).subscribe(flight => {
        this.flight.set(flight);
      });

    }
  }

  bookFlight(flight: Flight): void {

    const booking: Booking = {

      id: flight.id,
      type: 'flight',
      itemId: flight.id,
      title: `${flight.airline} ${flight.flightNumber}`,
      subtitle: `${flight.from} to ${flight.to}`,
      price: flight.price,
      paymentStatus: 'pending',
      createdAt: new Date().toISOString()

    };

    this.bookingService.addBooking(booking);
  }
}
