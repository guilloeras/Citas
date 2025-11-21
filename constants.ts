import { Service, Staff, Booking } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Corte de Cabello Premium',
    description: 'Lavado, masaje capilar, corte de estilo y peinado con productos de alta gama.',
    durationMinutes: 45,
    price: 35,
    category: 'Cabello',
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    id: 's2',
    name: 'Coloración Completa',
    description: 'Tinte completo, incluye tratamiento hidratante post-color.',
    durationMinutes: 120,
    price: 85,
    category: 'Cabello',
    imageUrl: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    id: 's3',
    name: 'Masaje Relajante',
    description: 'Sesión de 60 minutos de masaje sueco para aliviar el estrés.',
    durationMinutes: 60,
    price: 60,
    category: 'Spa',
    imageUrl: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    id: 's4',
    name: 'Limpieza Facial Profunda',
    description: 'Tratamiento facial con exfoliación, extracción y mascarilla.',
    durationMinutes: 50,
    price: 55,
    category: 'Spa',
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    id: 's5',
    name: 'Manicura Gel',
    description: 'Limpieza de cutículas, limado y esmaltado permanente.',
    durationMinutes: 40,
    price: 30,
    category: 'Uñas',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&h=300&q=80'
  }
];

export const STAFF: Staff[] = [
  {
    id: 'st1',
    name: 'Elena Gómez',
    role: 'Estilista Senior',
    specialties: ['s1', 's2'],
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'st2',
    name: 'Carlos Ruiz',
    role: 'Masajista Terapéutico',
    specialties: ['s3', 's4'],
    imageUrl: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'st3',
    name: 'Ana Martínez',
    role: 'Especialista en Uñas',
    specialties: ['s5'],
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'st4',
    name: 'David Chen',
    role: 'Estilista General',
    specialties: ['s1', 's4'],
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    serviceId: 's1',
    staffId: 'st1',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    customerName: 'Juan Pérez',
    customerEmail: 'juan@example.com',
    customerPhone: '555-0101',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'b2',
    serviceId: 's3',
    staffId: 'st2',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    customerName: 'Maria Lopez',
    customerEmail: 'maria@example.com',
    customerPhone: '555-0102',
    status: 'pending',
    createdAt: new Date(Date.now() - 10000000).toISOString()
  }
];

export const BUSINESS_HOURS = {
  start: 9, // 9:00 AM
  end: 18,  // 6:00 PM
};