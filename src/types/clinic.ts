export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type ConsultationType = 'In-Person' | 'Video Consultation';

export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';

export type SlotStatus = 'available' | 'selected' | 'booked' | 'blocked' | 'past';

export interface Specialty {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  clinicalApproach: string;
  servicesOffered: string[];
  typicalVisitDurationMinutes: number;
  imageUrl: string;
  imageAlt: string;
  wingName: string;
}

export interface DoctorSchedulePattern {
  workingDays: DayOfWeek[];
  startTime: string; // HH:mm in Asia/Colombo
  endTime: string;   // HH:mm in Asia/Colombo
  breakStart?: string;
  breakEnd?: string;
  slotDurationMinutes: number;
}

export interface DoctorAvailability {
  doctorId: string;
  pattern: DoctorSchedulePattern;
  blockedSlots: BlockedSlot[];
}

export interface BlockedSlot {
  id: string;
  doctorId: string;
  date: string; // YYYY-MM-DD in Asia/Colombo
  time: string; // HH:mm
  reason: string;
}

export interface TimeSlot {
  time: string; // HH:mm
  label: string; // e.g., "09:30 AM"
  durationMinutes: number;
  status: SlotStatus;
  reason?: string;
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  specialtyId: string;
  specialtySlug: string;
  specialtyName: string;
  /** Clearly fictional demonstration credentials */
  qualifications: string;
  experienceYears: number;
  consultationFeeLkr: number;
  languages: string[];
  locations: string[];
  consultationTypes: ConsultationType[];
  bio: string;
  focusAreas: string[];
  portraitUrl: string;
  portraitAlt: string;
  featured: boolean;
  isActive: boolean;
  availabilitySummary: string;
  schedule: DoctorSchedulePattern;
}

export interface DemoPatient {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredLanguage: string;
  preferredLocation: string;
  city: string;
  isDemoProfile: true;
}

export interface Appointment {
  id: string;
  referenceCode: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  specialtyId: string;
  specialtyName: string;
  date: string; // YYYY-MM-DD in Asia/Colombo
  time: string; // HH:mm
  durationMinutes: number;
  consultationType: ConsultationType;
  location: string;
  feeLkr: number;
  status: AppointmentStatus;
  reason?: string;
  createdAt: string;
  updatedAt?: string;
  isDemoRecord: true;
}

export interface ClinicService {
  id: string;
  name: string;
  specialtySlug: string;
  durationMinutes: number;
  baseFeeLkr: number;
  mode: string;
  description: string;
}

export interface NotificationPreview {
  id: string;
  appointmentId: string;
  channel: 'Email' | 'SMS';
  eventType:
    | 'Confirmation'
    | 'Reminder'
    | 'Reschedule'
    | 'Cancellation';
  recipient: string;
  subject?: string;
  body: string;
  timestampLabel: string;
}

export interface Testimonial {
  id: string;
  patientDisplayName: string;
  visitCategory: string;
  city: string;
  quote: string;
  visitDateLabel: string;
  isDemoSample: true;
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  timezone: 'Asia/Colombo';
  currency: 'LKR';
  demoNotice: string;
  fictionalAddress: string;
  fictionalPhone: string;
  fictionalAppointmentsEmail: string;
  fictionalSupportEmail: string;
  emergencyGuidance: string;
  officeHours: { label: string; hours: string }[];
  wings: { name: string; floor: string; description: string }[];
}

export interface DemoStoreState {
  doctors: Doctor[];
  appointments: Appointment[];
  blockedSlots: BlockedSlot[];
  patients: DemoPatient[];
  clinicHoursNote: string;
}
