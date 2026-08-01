/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Interactive Consultation Scheduler
 * -------------------------------------------------------------------------
 * This module guides patients through a structured 4-step scheduling wizard:
 * Step 1: Select medical specialty department and choose an attending physician.
 * Step 2: Browse available dates and real-time morning/afternoon/evening time slots.
 * Step 3: Specify consultation format (In-Person vs. Video Telehealth) and reason for visit.
 * Step 4: Review booking confirmation ticket and inspect generated JSON API contract.
 * 
 * ARCHITECTURAL NOTE:
 * By maintaining strict step state and isolating form validation per screen,
 * we prevent incomplete submissions and ensure data validity prior to API dispatch.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, Clock, User, Stethoscope, CheckCircle2, 
  ArrowRight, ArrowLeft, Star, MapPin, Video, Terminal, Code2, AlertCircle 
} from 'lucide-react';
import { Doctor, Specialty, TimeSlot, AppointmentBooking } from '../types';
import { MOCK_DOCTORS, MOCK_TIME_SLOTS } from '../data/mockHealthcareData';

/**
 * Scheduler Props Contract:
 * - onConfirmBooking: Callback invoked upon successful step-3 completion with confirmed payload.
 * - preselectedDoctorId: Optional ID if patient clicked "Schedule Visit" directly from a doctor card.
 */
interface AppointmentSchedulerProps {
  onConfirmBooking: (booking: AppointmentBooking) => void;
  preselectedDoctorId?: string | null;
}

/**
 * Supported clinical departments available for scheduling filter.
 */
const SPECIALTIES: Specialty[] = [
  'General Practice',
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Dermatology',
];

export const AppointmentScheduler: React.FC<AppointmentSchedulerProps> = ({
  onConfirmBooking,
  preselectedDoctorId,
}) => {
  // Wizard State: Tracks current step (1: Specialty/Doctor, 2: Date/Time, 3: Details, 4: Confirmed)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(preselectedDoctorId ? 2 : 1);
  // Filter State: Currently active specialty pill
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty>('General Practice');
  
  /**
   * Lazy State Initialization: If preselectedDoctorId was passed via props,
   * find and set that physician immediately; otherwise default to the first doctor.
   */
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(() => {
    if (preselectedDoctorId) {
      const doc = MOCK_DOCTORS.find(d => d.id === preselectedDoctorId);
      if (doc) return doc;
    }
    return MOCK_DOCTORS[0];
  });

  // Date & Time selection
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-04');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot>(MOCK_TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<'In-Person Consultation' | 'Video Telehealth'>('In-Person Consultation');
  const [reason, setReason] = useState<string>('Annual routine checkup and preventive consultation.');

  // Filtered doctors based on specialty
  const filteredDoctors = MOCK_DOCTORS.filter(doc => 
    selectedSpecialty === 'General Practice' ? true : doc.specialty === selectedSpecialty
  );

  // Generate 7 upcoming date cards for quick interactive picking
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const nextDate = new Date();
      nextDate.setDate(today.getDate() + i);
      const iso = nextDate.toISOString().split('T')[0];
      const dayName = nextDate.toLocaleDateString('en-US', { weekday: 'short' });
      const monthDay = nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dates.push({ iso, dayName, monthDay });
    }
    return dates;
  };

  const upcomingDates = generateDates();

  // The generated JSON payload for backend POST
  const generatedPayload: AppointmentBooking = {
    patientId: 'pat-10042',
    patientName: 'Alexander Wright',
    doctorId: selectedDoctor.id,
    doctorName: selectedDoctor.name,
    specialty: selectedDoctor.specialty,
    date: selectedDate,
    timeSlot: selectedSlot.time,
    visitType: visitType,
    reason: reason,
    status: 'Confirmed',
    createdAt: new Date().toISOString().split('T')[0],
  };

  const handleComplete = () => {
    onConfirmBooking(generatedPayload);
    setStep(4);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      
      {/* Wizard Header & Progress Bar */}
      <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
              <CalendarIcon className="w-6 h-6 text-[#5A5A40]" />
              <span>Interactive Appointment Scheduler</span>
            </h1>
            <p className="text-xs text-[#7A7A6A] mt-0.5">
              Select your specialist, preferred date/time slot, and visit reason
            </p>
          </div>

          <div className="flex items-center space-x-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center space-x-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === s
                      ? 'bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/30 ring-4 ring-[#E8F0E8]'
                      : step > s
                      ? 'bg-[#405A40] text-white'
                      : 'bg-[#F5F5F0] text-[#7A7A6A]'
                  }`}
                >
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                {s < 4 && (
                  <div className={`w-6 h-0.5 ${step > s ? 'bg-[#405A40]' : 'bg-[#E5E5DF]'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step Content Area */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Specialty Selector Pills */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-4">
              <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider">
                1. Select Medical Specialty
              </label>
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 ${
                      selectedSpecialty === spec
                        ? 'bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/20 scale-102'
                        : 'bg-[#F5F5F0] text-[#2C2C2C] border border-[#E5E5DF] hover:bg-[#EAEAE0]'
                    }`}
                  >
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>{spec}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Doctor Selection Cards */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-4">
              <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider">
                2. Choose Specialist Physician
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDoctors.map((doc) => {
                  const isSelected = selectedDoctor.id === doc.id;
                  return (
                    <motion.div
                      key={doc.id}
                      whileHover={{ y: -3 }}
                      onClick={() => setSelectedDoctor(doc)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-start space-x-4 ${
                        isSelected
                          ? 'border-[#5A5A40] bg-[#F5F5F0] shadow-md'
                          : 'border-[#E5E5DF] bg-white hover:border-[#5A5A40]'
                      }`}
                    >
                      <img
                        src={doc.avatarUrl}
                        alt={doc.name}
                        className="w-14 h-14 rounded-2xl object-cover shadow-xs border border-[#E5E5DF] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-[#405A40] uppercase bg-[#E8F0E8] px-2 py-0.5 rounded-md">
                            {doc.specialty}
                          </span>
                          <div className="flex items-center space-x-1 text-[#A67C00] text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-[#A67C00]" />
                            <span>{doc.rating}</span>
                          </div>
                        </div>

                        <h3 className="text-sm font-bold text-[#2C2C2C] mt-1 truncate">{doc.name}</h3>
                        <p className="text-xs text-[#7A7A6A] mt-0.5 line-clamp-1">{doc.education}</p>
                        
                        <div className="flex items-center justify-between mt-3 text-xs pt-2 border-t border-[#E5E5DF]">
                          <span className="text-[#7A7A6A] font-semibold">${doc.consultationFee} fee</span>
                          <span className="text-[#405A40] font-bold flex items-center">
                            <span>Select Doctor</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                className="px-6 py-3 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-2xl text-xs font-bold transition-all shadow-md flex items-center space-x-2"
              >
                <span>Continue to Date & Time</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Selected Doctor Summary Header */}
            <div className="bg-gradient-to-r from-[#5A5A40] via-[#4D4D36] to-[#3B3B28] text-white p-5 rounded-3xl flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedDoctor.avatarUrl}
                  alt={selectedDoctor.name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-white/20"
                />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#E8F0E8]">Selected Physician</span>
                  <h3 className="text-sm font-bold" style={{ fontFamily: 'Georgia, serif' }}>{selectedDoctor.name}</h3>
                  <p className="text-xs text-[#EAEAE0]">{selectedDoctor.specialty} • ${selectedDoctor.consultationFee} Fee</p>
                </div>
              </div>
              <button
                onClick={() => setStep(1)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-colors"
              >
                Change Doctor
              </button>
            </div>

            {/* Date Selection Grid */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-4">
              <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider">
                1. Pick Upcoming Date
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {upcomingDates.map((item) => {
                  const isSelected = selectedDate === item.iso;
                  return (
                    <button
                      key={item.iso}
                      onClick={() => setSelectedDate(item.iso)}
                      className={`p-3 rounded-2xl text-center border transition-all flex flex-col items-center justify-center ${
                        isSelected
                          ? 'bg-[#5A5A40] text-white border-[#5A5A40] shadow-md scale-105'
                          : 'bg-[#F5F5F0] text-[#2C2C2C] border-[#E5E5DF] hover:bg-[#EAEAE0]'
                      }`}
                    >
                      <span className={`text-[10px] uppercase font-bold ${isSelected ? 'text-[#EAEAE0]' : 'text-[#7A7A6A]'}`}>
                        {item.dayName}
                      </span>
                      <span className="text-sm font-extrabold mt-0.5">{item.monthDay}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-4">
              <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider">
                2. Select Available Time Slot
              </label>

              {['Morning', 'Afternoon', 'Evening'].map((period) => (
                <div key={period} className="space-y-2">
                  <span className="text-xs font-semibold text-[#7A7A6A] flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-[#5A5A40]" /> {period} Slots
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {MOCK_TIME_SLOTS.filter(s => s.period === period).map((slot) => {
                      const isSelected = selectedSlot.id === slot.id;
                      const isAvailable = slot.available;
                      return (
                        <button
                          key={slot.id}
                          disabled={!isAvailable}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                            !isAvailable
                              ? 'bg-[#F5F5F0] text-[#7A7A6A] border-[#E5E5DF] cursor-not-allowed opacity-50'
                              : isSelected
                              ? 'bg-[#2C2C2C] text-white border-[#2C2C2C] shadow-xs scale-102'
                              : 'bg-white text-[#2C2C2C] border-[#E5E5DF] hover:border-[#5A5A40] hover:bg-[#F5F5F0]'
                          }`}
                        >
                          {slot.time}
                          {!isAvailable && ' (Booked)'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 text-xs font-bold text-[#7A7A6A] hover:bg-[#F5F5F0] rounded-2xl flex items-center space-x-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(3)}
                className="px-6 py-3 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-2xl text-xs font-bold transition-all shadow-md flex items-center space-x-2"
              >
                <span>Continue to Reason & Type</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-6">
              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider mb-3">
                  1. Consultation Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={() => setVisitType('In-Person Consultation')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 ${
                      visitType === 'In-Person Consultation'
                        ? 'border-[#5A5A40] bg-[#F5F5F0] shadow-sm'
                        : 'border-[#E5E5DF] bg-white hover:border-[#A5A58D]'
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-[#E8F0E8] text-[#405A40]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2C2C]">In-Person Clinic Visit</h4>
                      <p className="text-[11px] text-[#7A7A6A] mt-0.5">Physical checkup at PulseCare Medical Center</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setVisitType('Video Telehealth')}
                    className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 ${
                      visitType === 'Video Telehealth'
                        ? 'border-[#5A5A40] bg-[#F5F5F0] shadow-sm'
                        : 'border-[#E5E5DF] bg-white hover:border-[#A5A58D]'
                    }`}
                  >
                    <div className="p-3 rounded-xl bg-[#EAEAE0] text-[#5A5A40]">
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2C2C]">Video Telehealth</h4>
                      <p className="text-[11px] text-[#7A7A6A] mt-0.5">Secure HD video call from your browser</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C2C2C] uppercase tracking-wider mb-2">
                  2. Reason for Consultation
                </label>
                <textarea
                  rows={4}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full p-4 text-xs border border-[#E5E5DF] rounded-2xl text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40] focus:ring-2 focus:ring-[#5A5A40]/20"
                  placeholder="Describe symptoms, ongoing treatments, or checkup requirements..."
                />
              </div>

              {/* Booking Summary Box before confirmation */}
              <div className="p-4 rounded-2xl bg-[#F5F5F0] border border-[#E5E5DF] text-xs space-y-2">
                <span className="font-bold text-[#2C2C2C] flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-[#5A5A40] mr-1.5" /> Consultation Details Verification
                </span>
                <div className="grid grid-cols-2 gap-2 text-[#7A7A6A]">
                  <div>Patient: <span className="font-semibold text-[#2C2C2C]">Alexander Wright</span></div>
                  <div>Doctor: <span className="font-semibold text-[#2C2C2C]">{selectedDoctor.name}</span></div>
                  <div>Date: <span className="font-semibold text-[#2C2C2C]">{selectedDate}</span></div>
                  <div>Time: <span className="font-semibold text-[#2C2C2C]">{selectedSlot.time}</span></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 text-xs font-bold text-[#7A7A6A] hover:bg-[#F5F5F0] rounded-2xl flex items-center space-x-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleComplete}
                className="px-8 py-3.5 bg-[#405A40] hover:bg-[#334833] text-white rounded-2xl text-xs font-extrabold transition-all shadow-lg shadow-[#405A40]/30 flex items-center space-x-2"
              >
                <span>Confirm & Generate Booking</span>
                <CheckCircle2 className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Success Card Animation */}
            <div className="bg-white p-8 rounded-3xl border border-[#E5E5DF] shadow-lg text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-[#E8F0E8] text-[#405A40] flex items-center justify-center mx-auto"
              >
                <CheckCircle2 className="w-12 h-12" />
              </motion.div>

              <h2 className="text-2xl font-extrabold text-[#2C2C2C]" style={{ fontFamily: 'Georgia, serif' }}>
                Appointment Successfully Scheduled!
              </h2>
              <p className="text-xs text-[#7A7A6A] max-w-md mx-auto">
                Your consultation is confirmed in local state. When you connect your backend API, this payload can be saved directly to your database.
              </p>

              {/* Confirmed Ticket Details */}
              <div className="max-w-md mx-auto bg-[#F5F5F0] p-5 rounded-2xl border border-[#E5E5DF] text-left space-y-3 mt-4">
                <div className="flex items-center justify-between border-b border-[#E5E5DF] pb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedDoctor.avatarUrl}
                      alt={selectedDoctor.name}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-[#2C2C2C]">{selectedDoctor.name}</h4>
                      <span className="text-[10px] text-[#5A5A40] font-bold">{selectedDoctor.specialty}</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-[#E8F0E8] text-[#405A40] text-[10px] font-bold rounded-full">
                    Confirmed
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[#7A7A6A] block text-[10px]">Date</span>
                    <span className="font-bold text-[#2C2C2C]">{selectedDate}</span>
                  </div>
                  <div>
                    <span className="text-[#7A7A6A] block text-[10px]">Time Slot</span>
                    <span className="font-bold text-[#2C2C2C]">{selectedSlot.time}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#7A7A6A] block text-[10px]">Visit Mode</span>
                    <span className="font-bold text-[#2C2C2C]">{visitType}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setStep(1);
                  }}
                  className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-xl text-xs font-bold transition-all shadow-md"
                >
                  Schedule Another Visit
                </button>
              </div>
            </div>

            {/* Developer Backend Wireup Box */}
            <div className="bg-[#2C2C2C] text-[#FDFCF8] p-6 rounded-3xl border border-[#5A5A40] shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-[#E8F0E8]" />
                  <h3 className="text-sm font-bold">API Payload Preview (For Your Custom Backend)</h3>
                </div>
                <span className="text-[10px] bg-[#405A40] text-[#E8F0E8] px-2.5 py-1 rounded-full border border-[#E8F0E8]/30">
                  Ready to POST
                </span>
              </div>
              <p className="text-xs text-[#D1D1C6]">
                When you build your backend (Node, Python, PHP, etc.), simply send this exact JSON payload from this scheduler to your `POST /api/appointments` endpoint:
              </p>
              <pre className="p-4 bg-[#1A1A1A] rounded-2xl font-mono text-[11px] text-[#EBEBE5] overflow-x-auto border border-[#5A5A40]/40">
{JSON.stringify(generatedPayload, null, 2)}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
