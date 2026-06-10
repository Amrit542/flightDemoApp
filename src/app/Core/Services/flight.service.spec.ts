import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';


import { FlightService } from './flight.service';
import { provideHttpClient } from '@angular/common/http';
import { Flight } from '../models/flight.model';
import { firstValueFrom } from 'rxjs';

describe('FlightService', () => {

  let service: FlightService;
  let httpTesting: HttpTestingController;
  const mockFlights: Flight[] = [
    {
      id: '1',
      airline: 'Qantas',
      flightNumber: 'QF421',
      from: 'Sydney',
      to: 'Melbourne',
      price: 180,
      duration: '1h 30m',
      departureTime: '08:00',
      arrivalTime: '09:30',
      aircraft: 'Boeing 737-800',
      stops: 0,
      seatsAvailable: 8,
    },
    {
      id: '2',
      airline: 'Virgin Australia',
      flightNumber: 'VA935',
      from: 'Sydney',
      to: 'Brisbane',
      price: 220,
      duration: '1h 45m',
      departureTime: '10:00',
      arrivalTime: '11:45',
      aircraft: 'Boeing 737-800',
      stops: 0,
      seatsAvailable: 5,
    },
  ];

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(FlightService);
    httpTesting = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads flights from the mock asset path assets/flights.json', async () => {

    service.getFlights().subscribe(flights => {

      expect(flights).toEqual(mockFlights);
    });

    const req = httpTesting.expectOne('assets/flights.json');

    expect(req.request.method).toBe('GET');

    req.flush(mockFlights);

  });

  // ✅ 3. Should cache the result (shareReplay(1))
  it('should cache the result of getFlights using shareReplay(1)', async () => {

    // first call to getFlights
    service.getFlights().subscribe();

    const req = httpTesting.expectOne('assets/flights.json');
    req.flush(mockFlights);

    // second call
    service.getFlights().subscribe(flights => {

      expect(flights).toEqual(mockFlights);
    });


    // No second Http Call
    httpTesting.expectNone('assets/flights.json');

  });


  // Should return same observable instance
  it('should return same observable instance for multiple calls', () => {
    const obs1 = service.getFlights();
    const obs2 = service.getFlights();

    expect(obs1).toBe(obs2);
  });


});