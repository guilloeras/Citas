import React, { useMemo, useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Users, DollarSign, Activity, Trash2, CheckCircle, XCircle, User as UserIcon, Calendar as CalendarIcon, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { generateGoogleCalendarUrl, generateOutlookCalendarUrl } from '../utils/calendar';
import { Booking } from '../types';

const AdminPage: React.FC = () => {
  const { bookings, services, staff, updateBookingStatus, cancelBooking } = useApp();
  const [showCalendarMenu, setShowCalendarMenu] = useState<string | null>(null);

  // Stats Logic
  const stats = useMemo(() => {
    const totalRevenue = bookings
      .filter(b => b.status !== 'cancelled')
      .reduce((acc, curr) => {
        const service = services.find(s => s.id === curr.serviceId);
        return acc + (service?.price || 0);
      }, 0);
    
    const pendingCount = bookings.filter(b => b.status === 'pending').length;
    const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;

    return { totalRevenue, pendingCount, confirmedCount };
  }, [bookings, services]);

  // Chart Data Preparation
  const bookingsByService = useMemo(() => {
    const data: {[key: string]: number} = {};
    bookings.forEach(b => {
      const sName = services.find(s => s.id === b.serviceId)?.name || 'Desconocido';
      data[sName] = (data[sName] || 0) + 1;
    });
    // Ensure data exists to prevent chart errors
    const result = Object.entries(data).map(([name, count]) => ({ name, count }));
    return result.length > 0 ? result : [{ name: 'Sin datos', count: 1 }];
  }, [bookings, services]);

  const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 animate-fade-in" onClick={() => setShowCalendarMenu(null)}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Panel de Administración</h1>
        <p className="text-slate-500">Visión general del estado del negocio.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
              <Calendar className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Citas</p>
              <p className="text-2xl font-bold text-slate-900">{bookings.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Ingresos Est.</p>
              <p className="text-2xl font-bold text-slate-900">${stats.totalRevenue}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Pendientes</p>
              <p className="text-2xl font-bold text-slate-900">{stats.pendingCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Personal</p>
              <p className="text-2xl font-bold text-slate-900">{staff.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Charts */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-96">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Demanda por Servicio</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bookingsByService}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {bookingsByService.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
                {bookingsByService.slice(0,3).map((entry, i) => (
                    <div key={i} className="flex items-center gap-1 text-xs text-slate-500">
                        <span className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></span>
                        {entry.name}
                    </div>
                ))}
            </div>
          </div>
        </div>

        {/* Right Column: Appointment List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden h-full">
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-lg font-semibold text-slate-800">Gestión de Citas</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Cliente</th>
                    <th className="px-6 py-4 font-semibold">Detalles</th>
                    <th className="px-6 py-4 font-semibold">Fecha</th>
                    <th className="px-6 py-4 font-semibold">Estado</th>
                    <th className="px-6 py-4 font-semibold text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No hay reservas registradas aún.</td>
                    </tr>
                  ) : (
                    bookings.map((booking) => {
                      const service = services.find(s => s.id === booking.serviceId);
                      const staffMember = staff.find(s => s.id === booking.staffId);
                      
                      return (
                        <tr key={booking.id} className="bg-white border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900">{booking.customerName}</div>
                            <div className="text-xs text-slate-400">{booking.customerEmail}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-700">{service?.name}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-1">
                                <UserIcon className="w-3 h-3" /> {staffMember?.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600">
                            <div className="font-medium">{format(new Date(booking.date), 'dd/MM/yyyy')}</div>
                            <div className="text-xs text-slate-400">{booking.time}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {booking.status === 'confirmed' ? 'Confirmada' : 
                               booking.status === 'pending' ? 'Pendiente' : 
                               booking.status === 'cancelled' ? 'Cancelada' : 'Completada'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right relative">
                            <div className="flex items-center justify-end gap-2">
                              {/* Calendar Sync Button */}
                              <div className="relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setShowCalendarMenu(showCalendarMenu === booking.id ? null : booking.id);
                                  }}
                                  className="p-1.5 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
                                  title="Sincronizar Calendario"
                                >
                                    <CalendarIcon className="h-5 w-5" />
                                </button>
                                {showCalendarMenu === booking.id && service && staffMember && (
                                    <div className="absolute right-0 top-10 w-40 bg-white rounded-lg shadow-xl border border-slate-100 z-20 overflow-hidden animate-fade-in">
                                        <div className="p-2 text-xs font-bold text-slate-500 bg-slate-50 border-b border-slate-100">Exportar a:</div>
                                        <a 
                                            href={generateGoogleCalendarUrl(booking, service, staffMember)}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 text-left"
                                        >
                                            Google Calendar
                                        </a>
                                        <a 
                                            href={generateOutlookCalendarUrl(booking, service, staffMember)}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 text-left"
                                        >
                                            Outlook Live
                                        </a>
                                    </div>
                                )}
                              </div>

                              {booking.status !== 'confirmed' && booking.status !== 'cancelled' && (
                                <button 
                                  onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                  className="p-1.5 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors" 
                                  title="Confirmar"
                                >
                                  <CheckCircle className="h-5 w-5" />
                                </button>
                              )}
                              {booking.status !== 'cancelled' && (
                                <button 
                                  onClick={() => cancelBooking(booking.id)}
                                  className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors" 
                                  title="Cancelar"
                                >
                                  <Trash2 className="h-5 w-5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;