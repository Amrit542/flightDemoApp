export interface Flight {
    id: string;
    airline: string;
    flightNumber: string;
    from: string;
    to: string;
    price: number;
    duration: string;
    departureTime: string;
    arrivalTime: string;
    aircraft: string;
    stops: number;
    seatsAvailable: number;
}

export interface FlightSearch {
    from: string;
    to: string;
    departure: string;
    returnDate: string;
    passengers: number;
}
