

// FIX: Import UserRole, AdminView, and ClientView from the central types.ts file.
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import type { RoomInfo, SearchCriteria, Activity, BookingDetails, SignupDetails, BookingActivity, SignupActivity, ChatMessage, UserRole, AdminView, ClientView } from './types';
import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import HotelListPage from './pages/HotelListPage';
import HotelDetailPage from './pages/HotelDetailPage';
import RoomsPage from './pages/ExplorePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminChatPage from './pages/admin/AdminChatPage';
import { ROOM_DETAILS } from './constants';
import { database } from './firebase';

// FIX: Removed local type definitions for UserRole, AdminView, and ClientView. These are now imported from the central types.ts file to ensure consistency.
const App: React.FC = () => {
    const [clientView, setClientView] = useState<ClientView>('home');
    const [previousClientView, setPreviousClientView] = useState<ClientView | null>(null);
    const [adminView, setAdminView] = useState<AdminView>('dashboard');
    const [appSection, setAppSection] = useState<'client' | 'admin'>('client');
    
    const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
    const [searchResults, setSearchResults] = useState<RoomInfo[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isBookingSidebarOpen, setIsBookingSidebarOpen] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const [chats, setChats] = useState<{ [userName: string]: ChatMessage[] }>({});
    const [hasUnreadAdminMessages, setHasUnreadAdminMessages] = useState(false);

    // Listen to Firebase Realtime Database for activities
    useEffect(() => {
        const activitiesRef = database.ref('activities');
        const listener = (snapshot: any) => {
            const data = snapshot.val();
            if (data) {
                const activitiesList: Activity[] = Object.entries(data).map(([id, value]) => {
                    const rawActivity = value as { type: 'booking', details: BookingDetails, timestamp: string } | { type: 'signup', details: SignupDetails, timestamp: string };
                    if (rawActivity.type === 'booking') {
                        return {
                            id,
                            type: 'booking',
                            details: rawActivity.details,
                            timestamp: new Date(rawActivity.timestamp),
                        };
                    } else {
                        return {
                            id,
                            type: 'signup',
                            details: rawActivity.details,
                            timestamp: new Date(rawActivity.timestamp),
                        };
                    }
                });
                activitiesList.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
                setActivities(activitiesList);
            } else {
                setActivities([]);
            }
        };
        activitiesRef.on('value', listener);
        return () => activitiesRef.off('value', listener);
    }, []);
    
    // Listen to Firebase Realtime Database for chats
    useEffect(() => {
        const chatsRef = database.ref('chats');
        const listener = (snapshot: any) => {
            const data = snapshot.val();
            if (data) {
                const groupedChats: { [userName: string]: ChatMessage[] } = {};
                let hasUnread = false;
                Object.values(data).forEach((userMessages: any) => {
                    if (userMessages && typeof userMessages === 'object') {
                        const messages: ChatMessage[] = Object.entries(userMessages).map(([id, msg]: [string, any]) => ({ id, ...msg }));
                        if (messages.length > 0) {
                            const chatUserName = messages[0].userName;
                            if (!groupedChats[chatUserName]) {
                                groupedChats[chatUserName] = [];
                            }
                            groupedChats[chatUserName] = messages.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
                           
                            const lastMessage = messages[messages.length - 1];
                            if (lastMessage && lastMessage.sender === 'user') {
                                // A simplistic check for unread messages. In a real app, you'd track read receipts.
                                hasUnread = true;
                            }
                        }
                    }
                });
                setChats(groupedChats);
                setHasUnreadAdminMessages(hasUnread);
            } else {
                setChats({});
                 setHasUnreadAdminMessages(false);
            }
        };
        chatsRef.on('value', listener);
        return () => chatsRef.off('value', listener);
    }, []);

    const addActivity = useCallback((activity: Omit<Activity, 'id' | 'timestamp'>) => {
        const activitiesRef = database.ref('activities');
        const newActivity = {
            ...activity,
            timestamp: new Date().toISOString()
        };
        return activitiesRef.push(newActivity);
    }, []);

    const handleDeleteActivity = useCallback((activityId: string) => {
        const activityRef = database.ref(`activities/${activityId}`);
        return activityRef.remove();
    }, []);
    
    const handleUpdateActivity = useCallback((activityId: string, updates: Partial<Omit<Activity, 'id'>>) => {
        const activityRef = database.ref(`activities/${activityId}`);
        const firebaseUpdates: { [key: string]: any } = { ...updates };
        if (firebaseUpdates.timestamp instanceof Date) {
            firebaseUpdates.timestamp = firebaseUpdates.timestamp.toISOString();
        }
        return activityRef.update(firebaseUpdates);
    }, []);

    const handleLogin = useCallback((email: string, name?: string) => {
        const isAdmin = email === 'admin@example.com';
        setUserRole(isAdmin ? 'admin' : 'user');
        const displayName = name || (isAdmin ? 'Administrator' : email.split('@')[0]);
        setUserName(displayName);
        if (isAdmin) {
            setAppSection('admin');
        }
        setIsAuthModalOpen(false);
    }, []);

    const handleSignup = useCallback((name: string, email: string) => {
        addActivity({
            type: 'signup',
            details: {
                userName: name,
                email: email,
            },
        });
        handleLogin(email, name);
    }, [addActivity, handleLogin]);

    const handleLogout = useCallback(() => {
        setUserRole(null);
        setUserName(null);
        setAppSection('client');
        setClientView('home');
    }, []);

    const handleSwitchToAdmin = useCallback(() => {
        if (userRole === 'admin') {
            setAppSection('admin');
        }
    }, [userRole]);

    const handleSwitchToClient = useCallback(() => {
        setAppSection('client');
        setClientView('home');
    }, []);
    
    const handleToggleBookingSidebar = useCallback(() => {
        setIsBookingSidebarOpen(prev => !prev);
    }, []);

    const handleHeaderBookNowClick = useCallback(() => {
        if (!userRole) {
            setIsAuthModalOpen(true);
        } else {
            handleToggleBookingSidebar();
        }
    }, [userRole, handleToggleBookingSidebar]);

    const handleBookingConfirmed = useCallback((details: Omit<BookingDetails, 'status'>) => {
        addActivity({
            type: 'booking',
            details: {
                ...details,
                status: 'pending',
            },
        });
    }, [addActivity]);
    
    const handleCancelBooking = useCallback((bookingId: string, currentDetails: BookingDetails) => {
        handleUpdateActivity(bookingId, {
            details: {
                ...currentDetails,
                status: 'cancelled',
            },
        });
    }, [handleUpdateActivity]);
    
    const handleSendMessage = useCallback((text: string, recipientUserName?: string) => {
        if (!userName || !userRole) return;
        
        const targetUserName = userRole === 'admin' ? recipientUserName : userName;
        if (!targetUserName) return;

        const chatRef = database.ref(`chats/${targetUserName}`);
        const newMessage: Omit<ChatMessage, 'id'> = {
            text,
            sender: userRole,
            userName: targetUserName,
            timestamp: new Date().toISOString(),
        };
        chatRef.push(newMessage);
    }, [userName, userRole]);


    const handleNavigate = useCallback((targetView: ClientView) => {
        if (targetView !== 'list' && targetView !== 'details') {
            setSearchCriteria(null);
            setSearchResults([]);
            setSelectedRoom(null);
        }
        if (targetView === 'my-bookings' && !userRole) {
            setIsAuthModalOpen(true);
            return;
        }
        setClientView(targetView);
        window.scrollTo(0, 0);
    }, [userRole]);
    
    const handleAdminNavigate = useCallback((targetView: AdminView) => {
        setAdminView(targetView);
    }, []);

    const handleSearch = useCallback(async (criteria: SearchCriteria) => {
        if (!userRole) {
            setIsAuthModalOpen(true);
            return;
        }
        
        setIsBookingSidebarOpen(false);
        setSearchCriteria(criteria);
        setSelectedRoom(null);
        setClientView('list');
        setIsSearching(true);

        await new Promise(resolve => setTimeout(resolve, 500));

        const roomNumberMatch = criteria.roomSelection.match(/Room (\d+)/);

        if (roomNumberMatch) {
            const roomNumber = parseInt(roomNumberMatch[1], 10);
            const targetRoomId = `room-${roomNumber}`;
            const results = ROOM_DETAILS.filter(room => room.id === targetRoomId);
            setSearchResults(results);
        } else {
            const guestCountMatch = criteria.roomSelection.match(/(\d+)\s+guest/);
            if (guestCountMatch) {
                const selectedCapacity = parseInt(guestCountMatch[1], 10);
                const results = ROOM_DETAILS.filter(room => room.capacity === selectedCapacity);
                setSearchResults(results);
            } else {
                 setSearchResults([]);
            }
        }
        setIsSearching(false);
    }, [userRole]);

    const handleSelectRoom = useCallback((room: RoomInfo) => {
        setPreviousClientView(clientView);
        window.scrollTo(0, 0);
        setSelectedRoom(room);
        setClientView('details');
    }, [clientView]);

    const handleBackFromDetails = () => {
        setSelectedRoom(null);
        if (previousClientView) {
            setClientView(previousClientView);
        } else {
            setClientView('list');
        }
    };

    const userBookings = useMemo(() => {
        if (!userName) return [];
        return activities.filter(
            (a): a is BookingActivity => a.type === 'booking' && a.details.guestName === userName
        );
    }, [activities, userName]);
    
    const userChat = useMemo(() => {
        if (!userName || !chats[userName]) return [];
        return chats[userName];
    }, [chats, userName]);

    const hasConfirmedBookings = useMemo(() => {
        return userBookings.some(b => b.details.status === 'confirmed');
    }, [userBookings]);

    const renderClientContent = useMemo(() => {
        switch(clientView) {
            case 'rooms':
                return <RoomsPage onSelectRoom={handleSelectRoom} />;
            case 'services':
                return <ServicesPage onNavigateHome={() => handleNavigate('home')} />;
            case 'about':
                return <AboutPage onNavigateHome={() => handleNavigate('home')} />;
            case 'my-bookings':
                return <MyBookingsPage userName={userName} bookings={userBookings} onCancelBooking={handleCancelBooking} onSelectRoom={handleSelectRoom} />;
            case 'details':
                 if (selectedRoom) {
                    return (
                        <HotelDetailPage
                            room={selectedRoom}
                            onBack={handleBackFromDetails}
                            onBookingConfirmed={handleBookingConfirmed}
                            userName={userName}
                            onOpenAuthModal={() => setIsAuthModalOpen(true)}
                            searchCriteria={searchCriteria}
                            previousView={previousClientView}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'list':
                 if (searchCriteria) {
                    return (
                        <HotelListPage
                            criteria={searchCriteria}
                            rooms={searchResults}
                            onSelectRoom={handleSelectRoom}
                            onNavigateHome={() => handleNavigate('home')}
                            isSearching={isSearching}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'home':
            default:
                 return <HomePage onSearch={handleSearch} />;
        }
    }, [clientView, selectedRoom, searchCriteria, searchResults, handleSearch, handleSelectRoom, handleNavigate, handleBookingConfirmed, userName, isSearching, userBookings, handleCancelBooking, previousClientView]);
    
    const renderAdminContent = useMemo(() => {
        switch(adminView) {
            case 'bookings':
                return <AdminBookingsPage activities={activities} onDelete={handleDeleteActivity} onUpdate={handleUpdateActivity} />;
            case 'users':
                return <AdminUsersPage activities={activities} onDelete={handleDeleteActivity} onUpdate={handleUpdateActivity} />;
            case 'settings':
                return <AdminSettingsPage />;
            case 'chat':
                return <AdminChatPage allChats={chats} onAdminReply={handleSendMessage} />;
            case 'dashboard':
            default:
                return <AdminDashboardPage activities={activities} />;
        }
    }, [adminView, activities, handleDeleteActivity, handleUpdateActivity, chats, handleSendMessage]);

    const { totalBookings, totalUsers } = useMemo(() => {
        const bookings = activities.filter(a => a.type === 'booking').length;
        const signups = activities.filter(a => a.type === 'signup').length;
        return { totalBookings: bookings, totalUsers: signups };
    }, [activities]);

    if (appSection === 'admin' && userRole === 'admin') {
        return (
            <AdminLayout
                onNavigate={handleAdminNavigate}
                activeView={adminView}
                onLogout={handleLogout}
                onSwitchToClient={handleSwitchToClient}
                totalBookings={totalBookings}
                totalUsers={totalUsers}
                hasUnreadMessages={hasUnreadAdminMessages}
            >
                {renderAdminContent}
            </AdminLayout>
        );
    }

    return (
        <ClientLayout
            onNavigate={handleNavigate}
            userRole={userRole}
            userName={userName}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onLogout={handleLogout}
            onSwitchToAdmin={handleSwitchToAdmin}
            isBookingSidebarOpen={isBookingSidebarOpen}
            onToggleBookingSidebar={handleToggleBookingSidebar}
            onHeaderBookNowClick={handleHeaderBookNowClick}
            onSearch={handleSearch}
            isAuthModalOpen={isAuthModalOpen}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onCloseAuthModal={() => setIsAuthModalOpen(false)}
            onSelectRoom={handleSelectRoom}
            hasConfirmedBookings={hasConfirmedBookings}
            userChat={userChat}
            onSendMessage={handleSendMessage}
        >
            {renderClientContent}
        </ClientLayout>
    );
};

export default App;