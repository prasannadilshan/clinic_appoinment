import type { Appointment, Doctor } from '@/types/clinic';
import { addDaysToDate, getColomboToday } from '@/lib/booking-logic';
import { SPECIALTIES } from './specialties';

export interface DashboardSummaryMetrics {
  todayCount: number;
  upcomingCount: number;
  activeDoctorsCount: number;
  completedCount: number;
  cancelledCount: number;
}

export interface DailyTrendPoint {
  date: string;
  label: string;
  count: number;
}

export interface SpecialtyBreakdownItem {
  specialtyId: string;
  name: string;
  count: number;
}

export function computeDashboardMetrics(
  appointments: Appointment[],
  doctors: Doctor[]
): DashboardSummaryMetrics {
  const today = getColomboToday();
  return {
    todayCount: appointments.filter(
      (a) => a.date === today && a.status !== 'Cancelled'
    ).length,
    upcomingCount: appointments.filter(
      (a) =>
        a.date >= today &&
        (a.status === 'Confirmed' || a.status === 'Pending')
    ).length,
    activeDoctorsCount: doctors.filter((d) => d.isActive).length,
    completedCount: appointments.filter((a) => a.status === 'Completed').length,
    cancelledCount: appointments.filter((a) => a.status === 'Cancelled').length,
  };
}

export function computeSevenDayTrend(
  appointments: Appointment[]
): DailyTrendPoint[] {
  const today = getColomboToday();
  const points: DailyTrendPoint[] = [];

  for (let offset = -3; offset <= 3; offset++) {
    const dateStr = addDaysToDate(today, offset);
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const shortDay = new Intl.DateTimeFormat('en-LK', {
      timeZone: 'UTC',
      weekday: 'short',
      day: 'numeric',
    }).format(dt);

    points.push({
      date: dateStr,
      label: offset === 0 ? 'Today' : shortDay,
      count: appointments.filter(
        (a) => a.date === dateStr && a.status !== 'Cancelled'
      ).length,
    });
  }

  return points;
}

export function computeSpecialtyBreakdown(
  appointments: Appointment[]
): SpecialtyBreakdownItem[] {
  return SPECIALTIES.map((spec) => ({
    specialtyId: spec.id,
    name: spec.name,
    count: appointments.filter(
      (a) => a.specialtyId === spec.id && a.status !== 'Cancelled'
    ).length,
  })).sort((a, b) => b.count - a.count);
}
