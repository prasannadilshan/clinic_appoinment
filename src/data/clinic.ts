import type { ClinicInfo } from '@/types/clinic';

export const CLINIC_INFO: ClinicInfo = {
  name: 'LUMERA MEDICAL',
  tagline: 'Your Health. Our Priority.',
  timezone: 'Asia/Colombo',
  currency: 'LKR',
  demoNotice:
    'Demonstration Platform — Sample Clinic Data Only. Fictional doctors, schedules, and appointments for portfolio preview.',
  fictionalAddress:
    'No. 48, Ward Place Horizon Wing (Fictional Demo Address), Colombo 07, Sri Lanka',
  fictionalPhone: '+94 11 000 0190 (Demo Line)',
  fictionalAppointmentsEmail: 'appointments@lumeramedical.example',
  fictionalSupportEmail: 'care@lumeramedical.example',
  emergencyGuidance:
    'LUMERA MEDICAL online appointment scheduling is designed solely for planned outpatient consultations and follow-up visits. If you or someone near you is experiencing a medical emergency, chest pain, severe breathing difficulty, or sudden trauma, please call Sri Lanka emergency ambulance services (1990 Suwa Seriya) or proceed immediately to the nearest hospital Emergency Treatment Unit rather than waiting for an online booking.',
  officeHours: [
    { label: 'Monday – Friday', hours: '07:30 AM – 08:00 PM (Asia/Colombo)' },
    { label: 'Saturday', hours: '08:00 AM – 06:00 PM (Asia/Colombo)' },
    { label: 'Sunday & Mercantile Holidays', hours: '09:00 AM – 02:00 PM (Selected Clinics)' },
  ],
  wings: [
    {
      name: 'Ward Place Horizon Wing',
      floor: 'Ground & Level 1',
      description:
        'General Medicine, Cardiology Diagnostics, Pediatrics, and outpatient concierge check-in.',
    },
    {
      name: 'Garden Courtyard Suites',
      floor: 'Level 2',
      description:
        'Dermatology, Women’s Health, and private consultation suites designed for quiet continuity.',
    },
    {
      name: 'Mobility & Restorative Wing',
      floor: 'Level 3',
      description:
        'Orthopedics, Sports Physiotherapy Studio, and dedicated Restorative Dental Care suites.',
    },
  ],
};
