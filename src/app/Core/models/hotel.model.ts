export interface Hotel {
    id: string;
    name: string;
    city: string;
    rating: number;
    pricePerNight: number;
    amenities: string[];
    imageUrl: string;
    roomsAvailable: number;
}
