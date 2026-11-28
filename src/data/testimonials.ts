import type { Testimonial } from '@/types/clinic';

/**
 * Clearly fictional demonstration patient feedback for portfolio preview only.
 * Never present as verified clinical reviews or patient endorsements.
 */
export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-test-1',
    patientDisplayName: 'K. Fernando (Sample Profile)',
    visitCategory: 'General Medicine Consultation',
    city: 'Colombo 05',
    visitDateLabel: 'Sample Visit — Oct 2026',
    quote:
      'Booking a morning slot online took less than two minutes, and the Ward Place reception felt calm and unhurried from arrival to consultation.',
    isDemoSample: true,
  },
  {
    id: 'demo-test-2',
    patientDisplayName: 'R. Jayawardena (Sample Profile)',
    visitCategory: 'Pediatrics & Family Care',
    city: 'Dehiwala',
    visitDateLabel: 'Sample Visit — Nov 2026',
    quote:
      'Having clear appointment times in Sri Lankan local time and rescheduling easily through the portal made coordinating our child’s check-up effortless.',
    isDemoSample: true,
  },
  {
    id: 'demo-test-3',
    patientDisplayName: 'S. Wijeratne (Sample Profile)',
    visitCategory: 'Orthopedics & Physiotherapy',
    city: 'Rajagiriya',
    visitDateLabel: 'Sample Visit — Nov 2026',
    quote:
      'The coordination between the orthopedic consultation and our follow-up rehabilitation schedule felt seamless, transparent, and reassuring.',
    isDemoSample: true,
  },
];
