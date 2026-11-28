'use client';

import React, { useState } from 'react';
import { CheckIcon } from '@/components/ui/Icons';

export function ContactInquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('General Clinic Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please write a brief non-sensitive inquiry message.');
      return;
    }
    setError(null);
    setSubmittedRef(`INQ-DEMO-${String(Date.now()).slice(-4)}`);
  };

  if (submittedRef) {
    return (
      <div className="rounded-sm border border-[#164B4F] bg-[#E8F1EE] p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164B4F] uppercase">
          <CheckIcon className="h-4 w-4" />
          Demo Inquiry Preview Logged
        </div>
        <h3 className="mt-2 text-lg font-semibold text-[#183234]">
          Thank you, {name}
        </h3>
        <p className="mt-1 text-sm text-[#183234]">
          Reference <span className="font-mono font-semibold">{submittedRef}</span> has been displayed in local preview mode. Because LUMERA MEDICAL is a portfolio demonstration, no real message or email was dispatched.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setMessage('');
          }}
          className="mt-4 inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-4 text-xs font-medium text-white"
        >
          Send Another Demo Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-sm border border-[#D8A4A4] bg-[#FBECEC] px-3.5 py-2.5 text-xs font-medium text-[#842C2C]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-[#183234]">
            Your Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-[#183234]">
            Email Address *
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-[#183234]">
            Phone (Optional)
          </label>
          <input
            id="c-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 000 0000"
            className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-topic" className="mb-1.5 block text-xs font-semibold text-[#183234]">
            Inquiry Topic
          </label>
          <select
            id="c-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
          >
            <option>General Clinic Inquiry</option>
            <option>Appointment Scheduling Assistance</option>
            <option>Corporate Health Screening (Demo)</option>
            <option>Telehealth Portal Questions</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-[#183234]">
          Message (Non-Sensitive Inquiries Only) *
        </label>
        <textarea
          id="c-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please do not share personal medical histories or emergency symptoms here."
          className="w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
      >
        Submit Demo Inquiry
      </button>
    </form>
  );
}
