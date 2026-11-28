import type { Appointment, NotificationPreview } from '@/types/clinic';
import { formatColomboDate, formatLkr, formatSlotTime12h } from './booking-logic';

/**
 * Generates sample email and SMS notification templates for preview only.
 * Does not send real emails or SMS messages.
 */
export function buildNotificationPreviews(
  appointment: Appointment
): NotificationPreview[] {
  const dateLabel = formatColomboDate(appointment.date);
  const timeLabel = formatSlotTime12h(appointment.time);
  const feeLabel = formatLkr(appointment.feeLkr);

  return [
    {
      id: `notif-email-confirm-${appointment.id}`,
      appointmentId: appointment.id,
      channel: 'Email',
      eventType: 'Confirmation',
      recipient: appointment.patientEmail,
      subject: `LUMERA MEDICAL (Demo) — Appointment Reference ${appointment.referenceCode}`,
      timestampLabel: 'Sample Confirmation Preview',
      body: `Dear ${appointment.patientName},

Your demonstration appointment request at LUMERA MEDICAL has been logged in sample preview mode.

Reference: ${appointment.referenceCode}
Clinician: ${appointment.doctorName} (${appointment.specialtyName})
Date & Time: ${dateLabel} at ${timeLabel} (Asia/Colombo)
Format: ${appointment.consultationType} — ${appointment.location}
Consultation Fee: ${feeLabel}

Demo Notice: No real clinical reservation has been created and no real email was sent. For emergencies, call 1990 Suwa Seriya or visit your nearest emergency department.`,
    },
    {
      id: `notif-sms-confirm-${appointment.id}`,
      appointmentId: appointment.id,
      channel: 'SMS',
      eventType: 'Confirmation',
      recipient: appointment.patientPhone,
      timestampLabel: 'Sample SMS Preview',
      body: `LUMERA MEDICAL (Demo): Ref ${appointment.referenceCode} confirmed with ${appointment.doctorName} on ${dateLabel} at ${timeLabel} (Asia/Colombo). Sample preview only — not a real booking.`,
    },
    {
      id: `notif-email-reminder-${appointment.id}`,
      appointmentId: appointment.id,
      channel: 'Email',
      eventType: 'Reminder',
      recipient: appointment.patientEmail,
      subject: `Reminder (Demo): Upcoming Appointment with ${appointment.doctorName}`,
      timestampLabel: 'Sample 24h Reminder Template',
      body: `Hello ${appointment.patientName},

This is a sample 24-hour reminder template for demonstration reference ${appointment.referenceCode}.

Scheduled for: ${dateLabel} at ${timeLabel} (Asia/Colombo)
Location: ${appointment.location}

Please arrive 10 minutes prior at Ward Place Horizon reception (fictional demo clinic) or join the telehealth room 5 minutes early.`,
    },
    {
      id: `notif-reschedule-${appointment.id}`,
      appointmentId: appointment.id,
      channel: 'SMS',
      eventType: 'Reschedule',
      recipient: appointment.patientPhone,
      timestampLabel: 'Sample Reschedule Template',
      body: `LUMERA MEDICAL (Demo): Appointment ${appointment.referenceCode} updated to ${dateLabel} at ${timeLabel} (Asia/Colombo) with ${appointment.doctorName}. Manage anytime in the Demo Patient Portal.`,
    },
    {
      id: `notif-cancel-${appointment.id}`,
      appointmentId: appointment.id,
      channel: 'Email',
      eventType: 'Cancellation',
      recipient: appointment.patientEmail,
      subject: `LUMERA MEDICAL (Demo) — Cancellation Notice (${appointment.referenceCode})`,
      timestampLabel: 'Sample Cancellation Template',
      body: `Dear ${appointment.patientName},

Your demonstration booking (${appointment.referenceCode}) for ${appointment.doctorName} on ${dateLabel} at ${timeLabel} has been marked Cancelled in the local demo state.

You may book a new consultation slot whenever convenient through our online appointment directory.`,
    },
  ];
}
