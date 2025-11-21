import { addMinutes, format } from 'date-fns';
import { Booking, Service, Staff } from '../types';

// Helper to format dates for Google/Outlook URLs (YYYYMMDDTHHmmssZ)
const formatDateForUrl = (dateStr: string, timeStr: string): string => {
  const date = new Date(`${dateStr}T${timeStr}:00`);
  // Convert to simple ISO string removing hyphens and colons
  return format(date, "yyyyMMdd'T'HHmmss");
};

const getEndTime = (dateStr: string, timeStr: string, durationMinutes: number): string => {
  const startDate = new Date(`${dateStr}T${timeStr}:00`);
  const endDate = addMinutes(startDate, durationMinutes);
  return format(endDate, "yyyyMMdd'T'HHmmss");
};

export const generateGoogleCalendarUrl = (booking: Booking, service: Service, staff: Staff) => {
  const start = formatDateForUrl(booking.date, booking.time);
  const end = getEndTime(booking.date, booking.time, service.durationMinutes);
  
  const title = encodeURIComponent(`Cita NovaBook: ${service.name}`);
  const details = encodeURIComponent(`Servicio con ${staff.name}.\nCliente: ${booking.customerName}\nTel: ${booking.customerPhone}`);
  const location = encodeURIComponent('NovaBook Salon');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
};

export const generateOutlookCalendarUrl = (booking: Booking, service: Service, staff: Staff) => {
  const startDate = new Date(`${booking.date}T${booking.time}:00`);
  const endDate = addMinutes(startDate, service.durationMinutes);
  
  const start = startDate.toISOString();
  const end = endDate.toISOString();
  
  const title = encodeURIComponent(`Cita NovaBook: ${service.name}`);
  const details = encodeURIComponent(`Servicio con ${staff.name}.\nCliente: ${booking.customerName}`);

  return `https://outlook.live.com/calendar/0/deeplink/compose?subject=${title}&startdt=${start}&enddt=${end}&body=${details}&location=NovaBook`;
};

export const downloadICS = (booking: Booking, service: Service, staff: Staff) => {
  const start = formatDateForUrl(booking.date, booking.time);
  const end = getEndTime(booking.date, booking.time, service.durationMinutes);
  
  const content = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Cita NovaBook: ${service.name}`,
    `DESCRIPTION:Servicio con ${staff.name}\\nCliente: ${booking.customerName}`,
    'LOCATION:NovaBook Salon',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\n');

  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', `cita-novabook-${booking.id}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};