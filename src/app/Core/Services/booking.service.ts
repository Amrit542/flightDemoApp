import { inject, Injectable } from '@angular/core';
import { DatabaseService } from './database.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { Booking } from '../models/booking.model';

const BOOKINGS_KEY = 'bookings';

@Injectable({
  providedIn: 'root',
})
export class BookingService {

  private readonly database = inject(DatabaseService);

  private bookingsSubject = new BehaviorSubject<Booking[]>(
    this.database.get<Booking[]>(BOOKINGS_KEY, [])
      .map(booking => this.normalizeBooking(booking))
  );

  public readonly bookings$: Observable<Booking[]> = this.bookingsSubject.asObservable();


  addBooking(booking: Booking): Booking {
    const bookings = [...this.bookingsSubject.value, booking];

    console.log(bookings);

    this.persist(bookings);

    return booking;
  }

  getBookingById(id: string): Booking | undefined {
    return this.bookingsSubject.value.find(booking => booking.id === id);
  }

  private normalizeBooking(booking: Booking): Booking {
    return {
      ...booking,
      paymentStatus: booking.paymentStatus ?? 'pending'
    }
  }

  private persist(bookings: Booking[]): void {
    this.database.write(BOOKINGS_KEY, bookings);
    this.bookingsSubject.next(bookings);

  }




}
