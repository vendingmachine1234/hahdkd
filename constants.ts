
import type { RoomInfo } from './types';
import { ROOM_IMAGES } from './images';

export const PROPERTY_TYPES: string[] = [
    'Hotel',
    'Apartment',

    'Resort',
    'Villa',
    'Cabin',
    'Guesthouse',
];

export const ALL_AMENITIES: { name: string }[] = [
    { name: 'Free Wi-Fi' },
    { name: 'Swimming Pool' },
    { name: 'Free Parking' },
    { name: 'Gym' },
    { name: 'Spa & Wellness Center' },
    { name: 'On-site Restaurant' },
    { name: 'Pet Friendly' },
    { name: 'Air Conditioning' },
    { name: '24-hour Front Desk' },
    { name: 'Room Service' },
];

export const ROOM_OPTIONS: { label: string; value: string }[] = [
    { label: 'Room 1, 4 guest', value: 'Room 1, 4 guest' },
    { label: 'Room 2, 4 guest', value: 'Room 2, 4 guest' },
    { label: 'Room 3, 2 guest', value: 'Room 3, 2 guest' },
    { label: 'Room 4, 2 guest', value: 'Room 4, 2 guest' },
    { label: 'Room 5, 4 guest', value: 'Room 5, 4 guest' },
    { label: 'Room 6, 2 guest', value: 'Room 6, 2 guest' },
    { label: 'Room 7, 2 guest', value: 'Room 7, 2 guest' },
    { label: 'Room 8, 4 guest', value: 'Room 8, 4 guest' },
    { label: 'Room 9, 2 guest', value: 'Room 9, 2 guest' },
];

export const getSeasonalPrice = (checkInDateStr: string, capacity: number): number => {
    const date = new Date(checkInDateStr);
    const month = date.getMonth(); // 0-11 (Jan-Dec)

    // July – September (Low Season)
    if (month >= 6 && month <= 8) {
        return capacity === 4 ? 2499 : 1499;
    }
    // October – November (Mid Season)
    if (month >= 9 && month <= 10) {
        return capacity === 4 ? 2799 : 1899;
    }
    // December – February (Peak Season)
    if (month === 11 || month === 0 || month === 1) {
        return capacity === 4 ? 3399 : 2499;
    }
    // March - June (Default to Low Season rates)
    return capacity === 4 ? 2499 : 1499;
};

export const ROOM_DETAILS: RoomInfo[] = [
    {
        id: 'room-1',
        name: 'The Executive King',
        shortName: 'Room 1',
        capacity: 4,
        pricePerNight: 2499,
        description: 'A spacious and elegant room featuring a plush king-sized bed, a modern work desk, and a luxurious en-suite bathroom. Perfect for business travelers or couples seeking a refined stay, it offers stunning city views and premium amenities for an unforgettable experience.',
        imageUrls: ROOM_IMAGES.ROOM_1,
        amenities: ['Free Wi-Fi', 'Room Service', 'Air Conditioning', 'Gym'],
        availability: 'available',
        starRating: 5,
        reviewScore: 9.4,
        reviewCount: 245,
    },
    {
        id: 'room-2',
        name: 'Family Garden Suite',
        shortName: 'Room 2',
        capacity: 4,
        pricePerNight: 2499,
        description: 'Ideal for families, this suite boasts two queen beds, a separate living area, and a private balcony overlooking our serene gardens. With plenty of space for everyone to relax, it includes a kitchenette and child-friendly amenities to make your family vacation comfortable and memorable.',
        imageUrls: ROOM_IMAGES.ROOM_2,
        amenities: ['Free Wi-Fi', 'Swimming Pool', 'Free Parking', 'Room Service'],
        availability: 'available',
        starRating: 4,
        reviewScore: 9.1,
        reviewCount: 312,
    },
    {
        id: 'room-3',
        name: 'Cozy Double Room',
        shortName: 'Room 3',
        capacity: 2,
        pricePerNight: 1499,
        description: 'Our cozy double room is the perfect retreat for couples or solo travelers. It features a comfortable double bed, a compact yet stylish design, and all the essential amenities for a pleasant stay. Enjoy a quiet and intimate atmosphere after a day of exploring.',
        imageUrls: ROOM_IMAGES.ROOM_3,
        amenities: ['Free Wi-Fi', 'Air Conditioning', '24-hour Front Desk'],
        availability: 'few_left',
        starRating: 3,
        reviewScore: 8.5,
        reviewCount: 189,
    },
    {
        id: 'room-4',
        name: 'The Urban Loft',
        shortName: 'Room 4',
        capacity: 2,
        pricePerNight: 1499,
        description: 'Experience contemporary living in our Urban Loft. With its open-plan layout, chic industrial decor, and large windows offering panoramic city views, this room is perfect for the modern traveler. It includes a king-sized bed and a state-of-the-art entertainment system.',
        imageUrls: ROOM_IMAGES.ROOM_4,
        amenities: ['Free Wi-Fi', 'Room Service', 'Gym'],
        availability: 'available',
        starRating: 4,
        reviewScore: 9.0,
        reviewCount: 205,
    },
    {
        id: 'room-5',
        name: 'Deluxe Queen Room with Balcony',
        shortName: 'Room 5',
        capacity: 4,
        pricePerNight: 2499,
        description: 'This deluxe room offers two queen beds and a private balcony with breathtaking views. Elegantly furnished, it provides a comfortable and stylish space to unwind, complete with a mini-fridge and a coffee maker for your convenience.',
        imageUrls: ROOM_IMAGES.ROOM_5,
        amenities: ['Free Wi-Fi', 'Swimming Pool', 'Air Conditioning'],
        availability: 'sold_out',
        starRating: 4,
        reviewScore: 8.8,
        reviewCount: 430,
    },
    {
        id: 'room-6',
        name: 'The Minimalist Single',
        shortName: 'Room 6',
        capacity: 2,
        pricePerNight: 1499,
        description: 'Designed for simplicity and comfort, the Minimalist Single is perfect for solo adventurers. It features a single bed, clean lines, and a functional workspace, providing a peaceful and uncluttered environment for a restful night.',
        imageUrls: ROOM_IMAGES.ROOM_6,
        amenities: ['Free Wi-Fi', 'Air Conditioning'],
        availability: 'available',
        starRating: 3,
        reviewScore: 8.2,
        reviewCount: 98,
    },
     {
        id: 'room-7',
        name: 'The Presidential Suite',
        shortName: 'Room 7',
        capacity: 2,
        pricePerNight: 1499,
        description: 'Indulge in the ultimate luxury in our Presidential Suite. Spanning over 1,200 sq. ft., it features a master bedroom with a king bed, a separate living and dining area, a private Jacuzzi, and personalized butler service. Experience unparalleled opulence and exclusivity.',
        imageUrls: ROOM_IMAGES.ROOM_7,
        amenities: ['Free Wi-Fi', 'Spa & Wellness Center', 'On-site Restaurant', 'Room Service', 'Gym', 'Swimming Pool'],
        availability: 'few_left',
        starRating: 5,
        reviewScore: 9.8,
        reviewCount: 75,
    },
    {
        id: 'room-8',
        name: 'The Poolside Cabana',
        shortName: 'Room 8',
        capacity: 4,
        pricePerNight: 2499,
        description: 'Step out directly to the pool area from your private cabana. This vibrant room offers two double beds, a relaxed, beach-house vibe, and a patio with direct pool access, making it the perfect choice for sun-seekers and families who love to swim.',
        imageUrls: ROOM_IMAGES.ROOM_8,
        amenities: ['Free Wi-Fi', 'Swimming Pool', 'Pet Friendly', 'Free Parking', 'On-site Restaurant'],
        availability: 'available',
        starRating: 4,
        reviewScore: 9.2,
        reviewCount: 154,
    },
     {
        id: 'room-9',
        name: 'The Classic Twin',
        shortName: 'Room 9',
        capacity: 2,
        pricePerNight: 1499,
        description: 'A comfortable and practical choice for friends or colleagues traveling together. This room is equipped with two single beds, modern amenities, and a clean, inviting decor, ensuring a convenient and pleasant stay for both guests.',
        imageUrls: ROOM_IMAGES.ROOM_9,
        amenities: ['Free Wi-Fi', '24-hour Front Desk', 'Air Conditioning'],
        availability: 'available',
        starRating: 3,
        reviewScore: 8.6,
        reviewCount: 288,
    },
];