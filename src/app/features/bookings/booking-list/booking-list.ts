import { Component, inject } from '@angular/core';
import { BookingService } from '../../../Core/Services/booking.service';
import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Booking } from '../../../Core/models/booking.model';

@Component({
  selector: 'app-booking-list',
  imports: [AsyncPipe, CurrencyPipe, DatePipe, RouterLink, MatButtonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss',
})
export class BookingList {

  private readonly bookingService = inject(BookingService);

  public bookings$ = this.bookingService.bookings$;

  protected printItinerary(booking: Booking): void {
    console.log(booking);

  }



}
