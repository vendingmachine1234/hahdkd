export interface RoomInfo {
    id: string; 
    name: string;
    shortName: string;
    capacity: number;
    pricePerNight: number;
    description: string;
    imageUrls: string[];
    amenities: string[];
    availability: 'available' | 'few_left' | 'sold_out';
    starRating: number;
    reviewScore: number;
    reviewCount: number;
}

export interface SearchCriteria {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomSelection: string;
}

export interface BookingDetails {
    guestName: string;
    email: string;
    contactNumber: string;
    roomId: string;
    price: number;
    checkIn: string;
    checkOut: string;
    status: 'pending' | 'confirmed' | 'cancelled' | 'declined';
}

export interface SignupDetails {
    userName: string;
    email: string;
}

interface BaseActivity {
    id: string;
    timestamp: Date;
}

export interface BookingActivity extends BaseActivity {
    type: 'booking';
    details: BookingDetails;
}

export interface SignupActivity extends BaseActivity {
    type: 'signup';
    details: SignupDetails;
}

export type Activity = BookingActivity | SignupActivity;

export interface ChatMessage {
    id: string;
    text: string;
    timestamp: string;
    sender: 'user' | 'admin';
    userName: string;
}

// FIX: Consolidate UI view and user role types into the main types file for better organization and to resolve import errors.
export type UserRole = 'user' | 'admin';
export type ClientView = 'home' | 'list' | 'details' | 'rooms' | 'services' | 'about' | 'my-bookings';
export type AdminView = 'dashboard' | 'bookings' | 'users' | 'settings' | 'chat';
