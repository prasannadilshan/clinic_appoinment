import type { Appointment, AppointmentStatus, ConsultationType, DemoPatient } from '@/types/clinic';
import { DOCTORS } from './doctors';

export const DEMO_PATIENTS: DemoPatient[] = [
  {
    id: 'pat-demo-1',
    name: 'Nimali Perera (Demo Patient)',
    email: 'nimali.perera@lumeramedical.example',
    phone: '+94 77 000 1011',
    preferredLanguage: 'English / Sinhala',
    preferredLocation: 'Colombo 07',
    city: 'Colombo 07',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-2',
    name: 'Chamath Silva (Demo)',
    email: 'chamath.silva@lumeramedical.example',
    phone: '+94 77 000 1012',
    preferredLanguage: 'English',
    preferredLocation: 'Nawala',
    city: 'Nawala',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-3',
    name: 'Tharushi Jayawardena (Demo)',
    email: 'tharushi.j@lumeramedical.example',
    phone: '+94 71 000 1013',
    preferredLanguage: 'Sinhala',
    preferredLocation: 'Dehiwala',
    city: 'Dehiwala',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-4',
    name: 'Nuwan Wickramaratne (Demo)',
    email: 'nuwan.w@lumeramedical.example',
    phone: '+94 76 000 1014',
    preferredLanguage: 'English',
    preferredLocation: 'Colombo 05',
    city: 'Colombo 05',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-5',
    name: 'Kushani Fernando (Demo)',
    email: 'kushani.f@lumeramedical.example',
    phone: '+94 77 000 1015',
    preferredLanguage: 'English / Sinhala',
    preferredLocation: 'Mount Lavinia',
    city: 'Mount Lavinia',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-6',
    name: 'Dilantha Alwis (Demo)',
    email: 'dilantha.a@lumeramedical.example',
    phone: '+94 77 000 1016',
    preferredLanguage: 'English',
    preferredLocation: 'Rajagiriya',
    city: 'Rajagiriya',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-7',
    name: 'Sithara Mendis (Demo)',
    email: 'sithara.m@lumeramedical.example',
    phone: '+94 71 000 1017',
    preferredLanguage: 'Tamil / English',
    preferredLocation: 'Colombo 03',
    city: 'Colombo 03',
    isDemoProfile: true,
  },
  {
    id: 'pat-demo-8',
    name: 'Gayantha Rajapaksa (Demo)',
    email: 'gayantha.r@lumeramedical.example',
    phone: '+94 77 000 1018',
    preferredLanguage: 'Sinhala',
    preferredLocation: 'Kotte',
    city: 'Kotte',
    isDemoProfile: true,
  },
];

function addDays(baseDateStr: string, offset: number): string {
  const [y, m, d] = baseDateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offset));
  return dt.toISOString().slice(0, 10);
}

interface SeedSpec {
  offsetDays: number;
  time: string;
  docIndex: number;
  patIndex: number;
  status: AppointmentStatus;
  type: ConsultationType;
  reason: string;
}

const SEED_SPECS: SeedSpec[] = [
  // Primary Demo Patient (patIndex: 0 -> Nimali Perera) — Upcoming & Past
  { offsetDays: 1, time: '09:30', docIndex: 0, patIndex: 0, status: 'Confirmed', type: 'In-Person', reason: 'Annual preventive wellness consultation' },
  { offsetDays: 3, time: '11:00', docIndex: 3, patIndex: 0, status: 'Pending', type: 'Video Consultation', reason: 'Routine follow-up review' },
  { offsetDays: 6, time: '14:30', docIndex: 5, patIndex: 0, status: 'Confirmed', type: 'In-Person', reason: 'Skin wellness check' },
  { offsetDays: -5, time: '10:00', docIndex: 0, patIndex: 0, status: 'Completed', type: 'In-Person', reason: 'General health consultation' },
  { offsetDays: -12, time: '15:00', docIndex: 1, patIndex: 0, status: 'Completed', type: 'In-Person', reason: 'Preventive cardiac screening' },
  { offsetDays: -18, time: '10:30', docIndex: 7, patIndex: 0, status: 'Cancelled', type: 'In-Person', reason: 'Routine dental hygiene visit' },

  // Today's Clinic Schedule (offsetDays: 0) — 7 appointments
  { offsetDays: 0, time: '09:00', docIndex: 0, patIndex: 1, status: 'Completed', type: 'In-Person', reason: 'Routine blood pressure review' },
  { offsetDays: 0, time: '10:00', docIndex: 1, patIndex: 2, status: 'Confirmed', type: 'In-Person', reason: 'ECG & cardiac screening' },
  { offsetDays: 0, time: '11:00', docIndex: 2, patIndex: 3, status: 'Confirmed', type: 'In-Person', reason: 'Paediatric milestone check' },
  { offsetDays: 0, time: '11:30', docIndex: 6, patIndex: 4, status: 'Pending', type: 'In-Person', reason: 'Shoulder mobility session' },
  { offsetDays: 0, time: '14:00', docIndex: 3, patIndex: 5, status: 'Confirmed', type: 'Video Consultation', reason: 'Preventive wellness follow-up' },
  { offsetDays: 0, time: '15:00', docIndex: 8, patIndex: 6, status: 'Confirmed', type: 'In-Person', reason: 'Knee discomfort assessment' },
  { offsetDays: 0, time: '16:00', docIndex: 9, patIndex: 7, status: 'Pending', type: 'Video Consultation', reason: 'Travel consultation' },

  // Upcoming Days (+1 to +8) — 15 appointments
  { offsetDays: 1, time: '09:00', docIndex: 1, patIndex: 2, status: 'Confirmed', type: 'In-Person', reason: 'Preventive cardiac check' },
  { offsetDays: 1, time: '10:00', docIndex: 4, patIndex: 3, status: 'Confirmed', type: 'In-Person', reason: 'Blood pressure follow-up' },
  { offsetDays: 1, time: '11:00', docIndex: 6, patIndex: 5, status: 'Pending', type: 'In-Person', reason: 'Lumbar posture rehabilitation' },
  { offsetDays: 1, time: '15:00', docIndex: 0, patIndex: 6, status: 'Confirmed', type: 'Video Consultation', reason: 'General follow-up consultation' },
  { offsetDays: 2, time: '09:30', docIndex: 2, patIndex: 4, status: 'Confirmed', type: 'In-Person', reason: 'Childhood nutrition check' },
  { offsetDays: 2, time: '10:30', docIndex: 5, patIndex: 7, status: 'Confirmed', type: 'In-Person', reason: 'Skin sensitivity consultation' },
  { offsetDays: 2, time: '14:30', docIndex: 7, patIndex: 1, status: 'Pending', type: 'In-Person', reason: 'Annual dental examination' },
  { offsetDays: 2, time: '16:00', docIndex: 8, patIndex: 2, status: 'Confirmed', type: 'In-Person', reason: 'Orthopaedic follow-up' },
  { offsetDays: 3, time: '09:30', docIndex: 10, patIndex: 3, status: 'Confirmed', type: 'Video Consultation', reason: 'Paediatric wellness inquiry' },
  { offsetDays: 3, time: '11:30', docIndex: 11, patIndex: 4, status: 'Confirmed', type: 'In-Person', reason: 'Scalp & hair consultation' },
  { offsetDays: 4, time: '10:00', docIndex: 0, patIndex: 5, status: 'Pending', type: 'In-Person', reason: 'Preventive health assessment' },
  { offsetDays: 4, time: '14:00', docIndex: 6, patIndex: 6, status: 'Confirmed', type: 'In-Person', reason: 'Sports knee conditioning' },
  { offsetDays: 5, time: '09:00', docIndex: 1, patIndex: 7, status: 'Confirmed', type: 'Video Consultation', reason: 'Lipid & wellness check' },
  { offsetDays: 5, time: '11:00', docIndex: 3, patIndex: 1, status: 'Pending', type: 'In-Person', reason: 'Well-woman consultation' },
  { offsetDays: 7, time: '10:30', docIndex: 8, patIndex: 4, status: 'Confirmed', type: 'In-Person', reason: 'Posture & joint assessment' },

  // Recent Past (-1 to -6 days) — 16 appointments for rich trend charts & history
  { offsetDays: -1, time: '09:30', docIndex: 0, patIndex: 2, status: 'Completed', type: 'In-Person', reason: 'General medical consultation' },
  { offsetDays: -1, time: '10:30', docIndex: 1, patIndex: 3, status: 'Completed', type: 'In-Person', reason: 'Resting ECG review' },
  { offsetDays: -1, time: '11:30', docIndex: 5, patIndex: 4, status: 'Completed', type: 'Video Consultation', reason: 'Dermatology follow-up' },
  { offsetDays: -1, time: '15:00', docIndex: 6, patIndex: 5, status: 'Cancelled', type: 'In-Person', reason: 'Physiotherapy session' },
  { offsetDays: -2, time: '09:00', docIndex: 2, patIndex: 6, status: 'Completed', type: 'In-Person', reason: 'Paediatric growth review' },
  { offsetDays: -2, time: '10:30', docIndex: 3, patIndex: 7, status: 'Completed', type: 'In-Person', reason: 'Annual preventive check' },
  { offsetDays: -2, time: '14:00', docIndex: 7, patIndex: 1, status: 'Completed', type: 'In-Person', reason: 'Preventive oral hygiene' },
  { offsetDays: -2, time: '16:00', docIndex: 8, patIndex: 2, status: 'Completed', type: 'In-Person', reason: 'Shoulder mobility review' },
  { offsetDays: -3, time: '09:30', docIndex: 4, patIndex: 3, status: 'Completed', type: 'In-Person', reason: 'Cardiac wellness check' },
  { offsetDays: -3, time: '11:00', docIndex: 9, patIndex: 4, status: 'Completed', type: 'Video Consultation', reason: 'Routine consultation' },
  { offsetDays: -3, time: '15:30', docIndex: 11, patIndex: 5, status: 'Cancelled', type: 'In-Person', reason: 'Dermatology assessment' },
  { offsetDays: -4, time: '10:00', docIndex: 10, patIndex: 6, status: 'Completed', type: 'In-Person', reason: 'Childhood check-up' },
  { offsetDays: -4, time: '14:30', docIndex: 6, patIndex: 7, status: 'Completed', type: 'In-Person', reason: 'Rehabilitation progression' },
  { offsetDays: -5, time: '11:00', docIndex: 5, patIndex: 1, status: 'Completed', type: 'In-Person', reason: 'Skin care follow-up' },
  { offsetDays: -6, time: '09:30', docIndex: 1, patIndex: 2, status: 'Completed', type: 'In-Person', reason: 'Preventive cardiac screening' },
  { offsetDays: -6, time: '14:00', docIndex: 7, patIndex: 3, status: 'Completed', type: 'In-Person', reason: 'Restorative dental check' },
];

export function buildInitialAppointments(colomboToday: string): Appointment[] {
  return SEED_SPECS.map((spec, idx) => {
    const doctor = DOCTORS[spec.docIndex] ?? DOCTORS[0];
    const patient = DEMO_PATIENTS[spec.patIndex] ?? DEMO_PATIENTS[0];
    const date = addDays(colomboToday, spec.offsetDays);
    const num = String(1041 + idx).padStart(4, '0');
    const location =
      spec.type === 'Video Consultation'
        ? 'LUMERA Telehealth Portal (Demo Video)'
        : doctor.locations[0] ?? 'Ward Place Horizon Wing';

    return {
      id: `apt-${idx + 1}`,
      referenceCode: `LM-2026-${num}`,
      patientId: patient.id,
      patientName: patient.name,
      patientEmail: patient.email,
      patientPhone: patient.phone,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialtyId: doctor.specialtyId,
      specialtyName: doctor.specialtyName,
      date,
      time: spec.time,
      durationMinutes: doctor.schedule.slotDurationMinutes,
      consultationType: spec.type,
      location,
      feeLkr: doctor.consultationFeeLkr,
      status: spec.status,
      reason: spec.reason,
      createdAt: `${addDays(date, -2)}T09:15:00+05:30`,
      isDemoRecord: true,
    };
  });
}
