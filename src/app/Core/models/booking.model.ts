export type BookingType = 'flight' | 'hotel';

type BookingStatus = 'pending' | 'paid';

export interface Booking {
    id: string;
    type: BookingType;
    itemId: string;
    title: string;
    subtitle: string;
    price: number;
    paymentStatus: BookingStatus;
    paymentReference?: string;
    createdAt: string;
}
