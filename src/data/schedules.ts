import type { BlockedSlot } from '@/types/clinic';

/**
 * Generates deterministic initial sample blocked slots relative to the current Colombo date
 * so the demo booking calendar always showcases realistic unavailable/blocked time slots.
 */
export function buildInitialBlockedSlots(colomboToday: string): BlockedSlot[] {
  const addDays = (baseDateStr: string, offset: number): string => {
    const [y, m, d] = baseDateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + offset));
    return dt.toISOString().slice(0, 10);
  };

  return [
    {
      id: 'blk-1',
      doctorId: 'doc-1',
      date: addDays(colomboToday, 1),
      time: '10:30',
      reason: 'Clinical Department Briefing (Demo Block)',
    },
    {
      id: 'blk-2',
      doctorId: 'doc-1',
      date: addDays(colomboToday, 2),
      time: '14:00',
      reason: 'Inpatient Ward Round (Demo Block)',
    },
    {
      id: 'blk-3',
      doctorId: 'doc-2',
      date: addDays(colomboToday, 1),
      time: '11:30',
      reason: 'ECG Equipment Calibration (Demo Block)',
    },
    {
      id: 'blk-4',
      doctorId: 'doc-3',
      date: addDays(colomboToday, 2),
      time: '10:00',
      reason: 'Paediatric Case Review (Demo Block)',
    },
    {
      id: 'blk-5',
      doctorId: 'doc-4',
      date: addDays(colomboToday, 3),
      time: '14:30',
      reason: 'Academic Seminar Block (Demo Block)',
    },
    {
      id: 'blk-6',
      doctorId: 'doc-7',
      date: addDays(colomboToday, 1),
      time: '09:30',
      reason: 'Studio Maintenance Window (Demo Block)',
    },
    {
      id: 'blk-7',
      doctorId: 'doc-9',
      date: addDays(colomboToday, 2),
      time: '15:30',
      reason: 'Orthopaedic MDT Review (Demo Block)',
    },
  ];
}
