import React, { createContext, useContext, useState } from 'react';
import { Booking, Service, Staff, User } from '../types';
import { SERVICES, STAFF, INITIAL_BOOKINGS } from '../constants';

interface AppContextType {
  user: User | null;
  login: (role: 'admin' | 'customer', name: string) => void;
  logout: () => void;
  services: Service[];
  staff: Staff[];
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  const login = (role: 'admin' | 'customer', name: string) => {
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name,
      role,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@demo.com`
    });
  };

  const logout = () => setUser(null);

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'confirmed', // Auto confirm for demo
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
  };

  return (
    <AppContext.Provider value={{
      user,
      login,
      logout,
      services: SERVICES,
      staff: STAFF,
      bookings,
      addBooking,
      updateBookingStatus,
      cancelBooking
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};