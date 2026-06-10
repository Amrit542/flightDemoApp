import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HotelService } from '../../../Core/Services/hotel.service';
import { Hotel } from '../../../Core/models/hotel.model';
import { BehaviorSubject, switchMap } from 'rxjs';
import { BookingService } from '../../../Core/Services/booking.service';

@Component({
  selector: 'app-hotel-results',
  imports: [
    AsyncPipe,
    CurrencyPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
  ],
  templateUrl: './hotel-results.html',
  styleUrl: './hotel-results.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HotelResults {

  private readonly fb = inject(FormBuilder);

  private readonly hotelService = inject(HotelService);
  private readonly router = inject(Router);
  private readonly bookinService = inject(BookingService);

  private readonly citySubject = new BehaviorSubject<string>('');
  protected readonly hotels$ = this.citySubject.pipe(
    switchMap(city => this.hotelService.searchHotels(city)));


  protected readonly form = this.fb.group({
    city: ['']
  });

  search(): void {

    const city = this.form.get('city')?.value || '';
    console.log(city);
    this.citySubject.next(city);
  }

  bookHotel(hotel: Hotel): void {

    this.bookinService.addBooking({
      id: hotel.id,
      type: 'hotel',
      itemId: hotel.id,
      title: hotel.name,
      subtitle: hotel.city,
      price: hotel.pricePerNight,
      paymentStatus: 'pending',
      createdAt: new Date().toISOString(),
    });

    this.router.navigate(['/bookings']);

  }
}
