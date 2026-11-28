import { CLINIC_INFO } from '@/data/clinic';
import { DOCTORS } from '@/data/doctors';
import { CLINIC_SERVICES, SPECIALTIES } from '@/data/specialties';
import { DEMO_TESTIMONIALS } from '@/data/testimonials';
import type { ClinicInfo, ClinicService, Doctor, Specialty, Testimonial } from '@/types/clinic';

/**
 * Modular Data-Access Interface for LUMERA MEDICAL.
 * Currently backed by local sample TypeScript datasets so an Express.js, NestJS,
 * or Spring Boot REST/GraphQL client can replace these adapters without altering UI views.
 */
export interface ClinicDataRepository {
  getClinicInfo(): ClinicInfo;
  getSpecialties(): Specialty[];
  getSpecialtyBySlug(slug: string): Specialty | undefined;
  getDoctors(): Doctor[];
  getFeaturedDoctors(): Doctor[];
  getDoctorBySlug(slug: string): Doctor | undefined;
  getDoctorsBySpecialtySlug(specialtySlug: string): Doctor[];
  getServices(): ClinicService[];
  getTestimonials(): Testimonial[];
}

export const clinicRepository: ClinicDataRepository = {
  getClinicInfo: () => CLINIC_INFO,
  getSpecialties: () => SPECIALTIES,
  getSpecialtyBySlug: (slug: string) => SPECIALTIES.find((s) => s.slug === slug),
  getDoctors: () => DOCTORS,
  getFeaturedDoctors: () => DOCTORS.filter((d) => d.featured && d.isActive),
  getDoctorBySlug: (slug: string) => DOCTORS.find((d) => d.slug === slug),
  getDoctorsBySpecialtySlug: (specialtySlug: string) =>
    DOCTORS.filter((d) => d.specialtySlug === specialtySlug && d.isActive),
  getServices: () => CLINIC_SERVICES,
  getTestimonials: () => DEMO_TESTIMONIALS,
};
