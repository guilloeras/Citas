import React, { useState, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { Service, Staff, TimeSlot } from '../types';
import { BUSINESS_HOURS } from '../constants';
import { Check, ChevronRight, Calendar as CalIcon, Clock, User as UserIcon, ChevronLeft, CalendarCheck, Download } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { generateGoogleCalendarUrl, generateOutlookCalendarUrl, downloadICS } from '../utils/calendar';

const BookingPage: React.FC = () => {
  const { services, staff, bookings, addBooking, user } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '', phone: '' });
  const [confirmationId, setConfirmationId] = useState<string | null>(null);
  const [newBookingId, setNewBookingId] = useState<string | null>(null);

  // Generate next 7 days
  const availableDates = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => addDays(startOfToday(), i));
  }, []);

  // Generate time slots
  const timeSlots: TimeSlot[] = useMemo(() => {
    if (!selectedStaff) return [];

    const slots: TimeSlot[] = [];
    for (let hour = BUSINESS_HOURS.start; hour < BUSINESS_HOURS.end; hour++) {
      const timeString = `${hour.toString().padStart(2, '0')}:00`;
      
      // Check availability against bookings
      const isTaken = bookings.some(b => 
        b.staffId === selectedStaff.id && 
        b.date === format(selectedDate, 'yyyy-MM-dd') && 
        b.time === timeString &&
        b.status !== 'cancelled'
      );

      slots.push({ time: timeString, available: !isTaken });
    }
    return slots;
  }, [selectedStaff, selectedDate, bookings]);

  const handleBookingSubmit = () => {
    if (!selectedService || !selectedStaff || !selectedTime) return;

    const bookingData = {
      serviceId: selectedService.id,
      staffId: selectedStaff.id,
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
    };

    addBooking(bookingData);
    
    // Simulate ID generation for the calendar tools (in real app this comes from backend)
    setNewBookingId(Math.random().toString(36).substr(2, 9));
    setConfirmationId(Math.random().toString(36).substr(2, 8).toUpperCase());
    setStep(5);
  };

  // Helper to create a mock booking object for the utility functions
  const getMockBookingForCalendar = () => {
    if (!selectedService || !selectedStaff || !selectedTime) return null;
    return {
      id: newBookingId || 'temp',
      serviceId: selectedService.id,
      staffId: selectedStaff.id,
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      status: 'confirmed' as const,
      createdAt: new Date().toISOString()
    };
  };

  if (step === 5 && confirmationId && selectedService && selectedStaff) {
    const mockBooking = getMockBookingForCalendar();

    return (
      <div className="max-w-2xl mx-auto py-12 px-4 text-center animate-fade-in">
        <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Check className="h-12 w-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">¡Reserva Confirmada!</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Gracias {formData.name}. Hemos enviado los detalles a tu correo.
        </p>

        {/* Calendar Integration Section */}
        <div className="mb-8">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Añadir a tu calendario</p>
            <div className="flex flex-wrap justify-center gap-3">
                <a 
                  href={mockBooking ? generateGoogleCalendarUrl(mockBooking, selectedService, selectedStaff) : '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all shadow-sm"
                >
                   <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" alt="Google" className="w-5 h-5" />
                   Google
                </a>
                <a 
                  href={mockBooking ? generateOutlookCalendarUrl(mockBooking, selectedService, selectedStaff) : '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm"
                >
                   <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" alt="Outlook" className="w-5 h-5" />
                   Outlook
                </a>
                <button 
                  onClick={() => mockBooking && downloadICS(mockBooking, selectedService, selectedStaff)}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm"
                >
                   <Download className="w-5 h-5 text-slate-500" />
                   Descargar .ICS
                </button>
            </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg max-w-md mx-auto text-left mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
          <div className="grid grid-cols-2 gap-y-4 text-sm">
            <div className="text-slate-500">Código de Reserva</div>
            <div className="font-mono font-bold text-slate-900 text-right">{confirmationId}</div>
            <div className="col-span-2 border-b border-slate-100 my-2"></div>
            <div className="text-slate-500">Servicio</div>
            <div className="font-medium text-slate-900 text-right">{selectedService?.name}</div>
            <div className="text-slate-500">Fecha</div>
            <div className="font-medium text-slate-900 text-right">{format(selectedDate, "d 'de' MMMM", { locale: es })}</div>
            <div className="text-slate-500">Hora</div>
            <div className="font-medium text-slate-900 text-right">{selectedTime}</div>
            <div className="text-slate-500">Profesional</div>
            <div className="font-medium text-slate-900 text-right">{selectedStaff?.name}</div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-all hover:shadow-lg"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Progress Bar */}
      <div className="mb-12 max-w-3xl mx-auto">
        <div className="flex justify-between items-center relative">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-100 -z-10 rounded-full"></div>
          <div className="absolute left-0 top-1/2 h-1 bg-indigo-600 -z-10 rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border-4 ${
                step >= s 
                  ? 'bg-indigo-600 text-white border-indigo-600 scale-110' 
                  : 'bg-white text-slate-400 border-slate-100'
              }`}
            >
              {step > s ? <Check className="w-5 h-5" /> : s}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs font-medium text-slate-500 mt-3 px-1">
          <span className={step >= 1 ? 'text-indigo-600' : ''}>Servicio</span>
          <span className={step >= 2 ? 'text-indigo-600' : ''}>Profesional</span>
          <span className={step >= 3 ? 'text-indigo-600' : ''}>Horario</span>
          <span className={step >= 4 ? 'text-indigo-600' : ''}>Confirmar</span>
        </div>
      </div>

      {/* Step 1: Select Service */}
      {step === 1 && (
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Selecciona un Servicio</h2>
          <p className="text-slate-500 mb-8">Elige el tratamiento que deseas realizarte.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map(service => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-200 hover:shadow-md ${
                  selectedService?.id === service.id 
                    ? 'border-indigo-600 bg-indigo-50/50' 
                    : 'border-slate-100 bg-white hover:border-indigo-200'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-slate-900 text-lg">{service.name}</h3>
                  <span className="bg-white px-3 py-1 rounded-full text-indigo-600 font-bold text-sm shadow-sm border border-slate-100">
                    ${service.price}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md">
                    <Clock className="w-3.5 h-3.5" /> {service.durationMinutes} mins
                  </div>
                  <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md uppercase">
                     {service.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Select Staff */}
      {step === 2 && (
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Elige a tu Profesional</h2>
          <p className="text-slate-500 mb-8">Selecciona con quién te gustaría atenderte.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {staff
              .filter(s => s.specialties.includes(selectedService!.id))
              .map(person => (
                <div 
                  key={person.id}
                  onClick={() => setSelectedStaff(person)}
                  className={`cursor-pointer rounded-2xl border-2 overflow-hidden transition-all duration-200 group ${
                    selectedStaff?.id === person.id 
                      ? 'border-indigo-600 ring-2 ring-indigo-600 ring-opacity-20 shadow-lg transform scale-[1.02]' 
                      : 'border-slate-100 hover:border-indigo-200 hover:shadow-md'
                  }`}
                >
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={person.imageUrl} 
                      alt={person.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                  </div>
                  <div className="p-5 bg-white">
                    <h3 className="font-bold text-slate-900 text-lg">{person.name}</h3>
                    <p className="text-sm text-indigo-600 font-medium">{person.role}</p>
                  </div>
                </div>
              ))}
          </div>
          {staff.filter(s => s.specialties.includes(selectedService!.id)).length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
              <p className="text-slate-500">Lo sentimos, no hay profesionales disponibles para este servicio actualmente.</p>
            </div>
          )}
        </div>
      )}

      {/* Step 3: Date & Time */}
      {step === 3 && (
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Fecha y Hora</h2>
          <p className="text-slate-500 mb-8">Selecciona el momento que mejor te convenga.</p>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Date Selector */}
            <div className="w-full lg:w-1/2">
              <label className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <CalIcon className="w-4 h-4" /> Días Disponibles
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {availableDates.map((date) => (
                  <button
                    key={date.toISOString()}
                    onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                    className={`p-3 rounded-xl text-center transition-all duration-200 border ${
                      isSameDay(date, selectedDate)
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-medium capitalize opacity-80 mb-1">{format(date, 'EEE', { locale: es })}</div>
                    <div className="text-xl font-bold">{format(date, 'd')}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selector */}
            <div className="w-full lg:w-1/2">
              <label className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Clock className="w-4 h-4" /> Horarios Libres
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-2.5 px-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                      !slot.available
                        ? 'bg-slate-50 text-slate-300 border-transparent cursor-not-allowed'
                        : selectedTime === slot.time
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-white border-slate-200 text-indigo-600 hover:border-indigo-400 hover:bg-indigo-50'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
              {timeSlots.every(t => !t.available) && (
                  <p className="text-sm text-red-500 mt-4 bg-red-50 p-3 rounded-lg">No hay horarios disponibles para este día.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation Details */}
      {step === 4 && (
        <div className="animate-fade-in max-w-2xl mx-auto">
           <h2 className="text-2xl font-bold text-slate-900 mb-2">Tus Datos</h2>
           <p className="text-slate-500 mb-8">Completa la información para confirmar.</p>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
             <div className="flex items-start gap-5 mb-6">
                <img src={selectedService?.imageUrl} alt="" className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                <div className="flex-1">
                  <div className="font-bold text-xl text-slate-900 mb-1">{selectedService?.name}</div>
                  <div className="text-sm text-slate-500 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedService?.durationMinutes} min</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="font-semibold text-indigo-600">${selectedService?.price}</span>
                  </div>
                </div>
             </div>
             <div className="flex flex-col sm:flex-row justify-between text-sm bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="mb-2 sm:mb-0">
                  <span className="text-slate-400 block text-xs uppercase tracking-wide font-bold mb-1">Profesional</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-200">
                        <img src={selectedStaff?.imageUrl} className="w-full h-full object-cover" />
                    </div>
                    {selectedStaff?.name}
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-slate-400 block text-xs uppercase tracking-wide font-bold mb-1">Fecha y Hora</span>
                  <span className="font-semibold text-slate-800">
                    {format(selectedDate, "EEEE d 'de' MMMM", { locale: es })} • {selectedTime}
                  </span>
                </div>
             </div>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Nombre Completo</label>
              <div className="relative group">
                <UserIcon className="absolute left-3 top-3 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="Ej. Juan Pérez"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="juan@ejemplo.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="+55 123 456 789"
                />
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between pt-8 border-t border-slate-100">
        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
            step === 1 
              ? 'text-slate-300 cursor-not-allowed' 
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> Atrás
        </button>
        
        <button
          onClick={() => {
            if (step === 1 && selectedService) setStep(2);
            if (step === 2 && selectedStaff) setStep(3);
            if (step === 3 && selectedTime) setStep(4);
            if (step === 4 && formData.name && formData.email) handleBookingSubmit();
          }}
          disabled={
            (step === 1 && !selectedService) ||
            (step === 2 && !selectedStaff) ||
            (step === 3 && !selectedTime) ||
            (step === 4 && (!formData.name || !formData.email))
          }
          className="bg-indigo-600 text-white px-10 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-indigo-500/30"
        >
          {step === 4 ? 'Confirmar Reserva' : 'Continuar'}
          {step !== 4 && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default BookingPage;