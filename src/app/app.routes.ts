import { Routes } from '@angular/router';
import { Search } from './features/search/search/search';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/search/search/search').then(m => m.Search),
        title: 'Search Flights'
    },
    {
        path: 'flights',
        loadComponent: () => import('./features/flights/flight-results/flight-results').then(m => m.FlightResults),
        title: 'Available Flights'
    },
    {
        path: 'flights/:id',
        loadComponent: () => import('./features/flights/flight-details/flight-details').then(m => m.FlightDetails),
        title: 'Flight Details'
    },
    {
        path: 'hotels',
        loadComponent: () => import('./features/hotels/hotel-results/hotel-results').then(m => m.HotelResults),
        title: 'Hotel Results'
    },
    {
        path: 'bookings',
        loadComponent: () => import('./features/bookings/booking-list/booking-list').then(m => m.BookingList),
        title: 'Bookings'
    }
];
