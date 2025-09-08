import React, { useMemo, useState } from 'react';
import type { Activity, BookingActivity, BookingDetails } from '../../types';
import { BriefcaseIcon, PencilIcon, TrashIcon, CheckCircleIcon, XCircleIcon } from '../../components/icons';
import ConfirmationModal from '../../components/admin/ConfirmationModal';
import EditBookingModal from '../../components/admin/EditBookingModal';
import { ROOM_DETAILS } from '../../constants';

interface AdminBookingsPageProps {
    activities: Activity[];
    onDelete: (activityId: string) => void;
    onUpdate: (activityId: string, updates: Partial<Omit<Activity, 'id'>>) => void;
}

const StatusBadge: React.FC<{ status: BookingDetails['status'] }> = ({ status }) => {
    const baseClasses = "px-2 inline-flex text-xs leading-5 font-semibold rounded-full";
    switch (status) {
        case 'confirmed':
            return <span className={`${baseClasses} bg-green-100 text-green-800`}>Confirmed</span>;
        case 'pending':
            return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>Pending</span>;
        case 'cancelled':
            return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Cancelled</span>;
        case 'declined':
             return <span className={`${baseClasses} bg-red-100 text-red-800`}>Declined</span>;
        default:
            return <span className={`${baseClasses} bg-gray-100 text-gray-800`}>Unknown</span>;
    }
};

const AdminBookingsPage: React.FC<AdminBookingsPageProps> = ({ activities, onDelete, onUpdate }) => {
    const [bookingToDelete, setBookingToDelete] = useState<BookingActivity | null>(null);
    const [bookingToEdit, setBookingToEdit] = useState<BookingActivity | null>(null);

    const bookings = useMemo(() => 
        activities.filter((a): a is BookingActivity => a.type === 'booking'), 
        [activities]
    );

    const handleDeleteConfirm = () => {
        if (bookingToDelete) {
            onDelete(bookingToDelete.id);
            setBookingToDelete(null);
        }
    };
    
    const handleUpdateConfirm = (updates: Partial<Omit<Activity, 'id'>>) => {
        if(bookingToEdit) {
            onUpdate(bookingToEdit.id, updates);
            setBookingToEdit(null);
        }
    };
    
    const handleStatusUpdate = (booking: BookingActivity, status: 'confirmed' | 'declined') => {
        onUpdate(booking.id, {
            details: {
                ...booking.details,
                status: status,
            }
        });
    };

    return (
        <div>
            <div className="mb-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Manage Bookings</h1>
                <div className="text-right">
                    <p className="text-xl font-bold text-primary">{bookings.length}</p>
                    <p className="text-sm text-gray-500">Total Bookings</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-4 bg-gray-50 border-b">
                    <input
                        type="text"
                        placeholder="Search by guest name or room..."
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
                 <div className="overflow-x-auto">
                    {bookings.length > 0 ? (
                        <table className="w-full min-w-max">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Booked On</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {bookings.map((booking) => {
                                    const { guestName, roomId, price, checkIn, checkOut } = booking.details;
                                    const roomDetails = ROOM_DETAILS.find(r => r.id === roomId);
                                    const displayRoomName = roomDetails ? roomDetails.shortName : 'Unknown';
                                    
                                    return (
                                        <tr key={booking.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{guestName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{displayRoomName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{checkIn} to {checkOut}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.timestamp.toLocaleDateString()}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₱{price.toFixed(2)}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <StatusBadge status={booking.details.status} />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-1">
                                                {booking.details.status === 'pending' && (
                                                    <>
                                                        <button onClick={() => handleStatusUpdate(booking, 'confirmed')} className="text-green-600 hover:text-green-800 p-1 rounded-md hover:bg-green-500/10 transition-colors" title="Confirm booking">
                                                            <CheckCircleIcon className="w-5 h-5" />
                                                        </button>
                                                        <button onClick={() => handleStatusUpdate(booking, 'declined')} className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-500/10 transition-colors" title="Decline booking">
                                                            <XCircleIcon className="w-5 h-5" />
                                                        </button>
                                                    </>
                                                )}
                                                <button onClick={() => setBookingToEdit(booking)} className="text-primary hover:text-primary-dark p-1 rounded-md hover:bg-primary/10 transition-colors" title="Edit booking">
                                                    <PencilIcon className="w-5 h-5" />
                                                </button>
                                                <button onClick={() => setBookingToDelete(booking)} className="text-red-600 hover:text-red-800 p-1 rounded-md hover:bg-red-500/10 transition-colors" title="Delete booking">
                                                    <TrashIcon className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    ) : (
                        <div className="text-center p-8">
                            <BriefcaseIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <h2 className="text-xl font-semibold text-gray-700">No Bookings Yet</h2>
                            <p className="text-gray-500 mt-2">As new bookings are made, they will appear here.</p>
                        </div>
                    )}
                 </div>
            </div>
            
            {bookingToDelete && (
                <ConfirmationModal
                    isOpen={!!bookingToDelete}
                    onClose={() => setBookingToDelete(null)}
                    onConfirm={handleDeleteConfirm}
                    title="Delete Booking"
                    message={`Are you sure you want to delete the booking for ${bookingToDelete.details.guestName}? This action cannot be undone.`}
                />
            )}
            
            {bookingToEdit && (
                <EditBookingModal
                    isOpen={!!bookingToEdit}
                    onClose={() => setBookingToEdit(null)}
                    onSave={handleUpdateConfirm}
                    booking={bookingToEdit}
                />
            )}

        </div>
    );
};

export default AdminBookingsPage;