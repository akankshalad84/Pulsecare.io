/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Developer Integration Guide Modal
 * -------------------------------------------------------------------------
 * This interactive documentation overlay explains how the codebase is structured
 * and provides clear copy-paste examples for connecting a custom REST or GraphQL API.
 * 
 * ARCHITECTURAL VALUE:
 * By including developer docs directly inside the preview UI, engineering teams
 * can immediately inspect JSON payload structures and file responsibilities without
 * having to hunt through readme markdown files.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Folder, FileCode, Server, Database, ArrowRight, CheckCircle2, Code2, Terminal } from 'lucide-react';

/**
 * Props Contract for the Documentation Modal.
 */
interface BackendGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackendGuideModal: React.FC<BackendGuideModalProps> = ({ isOpen, onClose }) => {
  // Modal UI State: Tracks active documentation tab ('files' | 'api-wiring' | 'payloads')
  const [activeTab, setActiveTab] = useState<'files' | 'api-wiring' | 'payloads'>('files');

  if (!isOpen) return null;

  /**
   * File structure inventory displayed in the 'files' tab.
   */
  const fileStructure = [
    {
      name: '/src/types.ts',
      icon: <FileCode className="w-4 h-4 text-amber-500" />,
      role: 'Data Models & Types',
      description: 'Defines TypeScript interfaces for Doctor, PatientProfile, VitalSign, MedicalRecord, and AppointmentBooking. Your backend API should return JSON data matching these schemas.',
    },
    {
      name: '/src/data/mockHealthcareData.ts',
      icon: <Database className="w-4 h-4 text-emerald-500" />,
      role: 'Simulated Database Store',
      description: 'Contains realistic mock patients, doctors, medical history records, and time slots. In your backend integration, you will replace these static exports with async API calls.',
    },
    {
      name: '/src/components/PatientDashboard.tsx',
      icon: <FileCode className="w-4 h-4 text-blue-500" />,
      role: 'Patient Records Dashboard',
      description: 'Renders animated vital sign cards, filterable medical history tables, lab reports, active prescriptions, and interactive record creation.',
    },
    {
      name: '/src/components/AppointmentScheduler.tsx',
      icon: <FileCode className="w-4 h-4 text-purple-500" />,
      role: 'Interactive Scheduling Engine',
      description: 'A multi-step booking flow (Specialty -> Doctor -> Date & Time Slot -> Reason -> Confirmation). Generates standard JSON payloads ready to POST to your backend server.',
    },
    {
      name: '/src/components/DoctorDirectory.tsx',
      icon: <FileCode className="w-4 h-4 text-teal-500" />,
      role: 'Doctor Showcase & Search',
      description: 'Provides specialty filtering, doctor profile cards, patient reviews, consultation fees, and direct deep-links into the scheduler.',
    },
    {
      name: '/src/components/HealthAnalytics.tsx',
      icon: <FileCode className="w-4 h-4 text-indigo-500" />,
      role: 'Visual Wellness Charts',
      description: 'Visualizes blood pressure trends, heart rate stability, and health scores over time using clean CSS/SVG interactive charts.',
    },
    {
      name: '/src/App.tsx',
      icon: <Folder className="w-4 h-4 text-slate-700" />,
      role: 'Core Router & State Hub',
      description: 'Manages navigation state, global patient data state, and animated tab transitions using Framer Motion.',
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#2C2C2C]/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-[#E5E5DF] overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-[#5A5A40] via-[#4D4D36] to-[#3B3B28] text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <Server className="w-6 h-6 text-[#E8F0E8]" />
              </div>
              <div>
                <h3 className="text-lg font-bold flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                  <span>Frontend Architecture & Backend Wiring Guide</span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-white/10 text-[#E8F0E8] border border-white/20">
                    Developer Docs
                  </span>
                </h3>
                <p className="text-xs text-[#EAEAE0]">
                  How these files are organized and how to connect your custom REST or GraphQL API
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-[#EAEAE0] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sub Nav Tabs */}
          <div className="flex border-b border-[#E5E5DF] bg-[#F5F5F0] px-6 pt-3 space-x-4">
            <button
              onClick={() => setActiveTab('files')}
              className={`pb-3 px-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors ${
                activeTab === 'files'
                  ? 'border-[#5A5A40] text-[#405A40]'
                  : 'border-transparent text-[#7A7A6A] hover:text-[#2C2C2C]'
              }`}
            >
              <Folder className="w-4 h-4 text-[#5A5A40]" />
              <span>File Structure & Functionality</span>
            </button>
            <button
              onClick={() => setActiveTab('api-wiring')}
              className={`pb-3 px-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors ${
                activeTab === 'api-wiring'
                  ? 'border-[#5A5A40] text-[#405A40]'
                  : 'border-transparent text-[#7A7A6A] hover:text-[#2C2C2C]'
              }`}
            >
              <Code2 className="w-4 h-4 text-[#405A40]" />
              <span>How to Connect Your Backend</span>
            </button>
            <button
              onClick={() => setActiveTab('payloads')}
              className={`pb-3 px-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition-colors ${
                activeTab === 'payloads'
                  ? 'border-[#5A5A40] text-[#405A40]'
                  : 'border-transparent text-[#7A7A6A] hover:text-[#2C2C2C]'
              }`}
            >
              <Terminal className="w-4 h-4 text-[#8A8A6E]" />
              <span>API Endpoints & JSON Contracts</span>
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#FDFCF8]">
            {activeTab === 'files' && (
              <div className="space-y-4">
                <div className="bg-[#E8F0E8]/60 border border-[#A5A58D]/40 rounded-2xl p-4 flex items-start space-x-3 text-[#2C2C2C] text-xs">
                  <CheckCircle2 className="w-5 h-5 text-[#405A40] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Clean Modular Architecture</p>
                    <p className="text-[#405A40] mt-0.5 leading-relaxed">
                      This frontend is designed without complex dependencies or spaghetti code. Each component is self-contained with explicit TypeScript types, smooth Framer Motion animations, and responsive Tailwind styling.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fileStructure.map((file, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-4 rounded-2xl border border-[#E5E5DF] shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-[#2C2C2C] bg-[#F5F5F0] px-2 py-1 rounded-lg flex items-center space-x-1.5">
                            {file.icon}
                            <span>{file.name}</span>
                          </span>
                          <span className="text-[11px] font-semibold text-[#405A40] bg-[#E8F0E8] px-2 py-0.5 rounded-full border border-[#A5A58D]/40">
                            {file.role}
                          </span>
                        </div>
                        <p className="text-xs text-[#7A7A6A] leading-relaxed">
                          {file.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'api-wiring' && (
              <div className="space-y-6 text-sm text-[#2C2C2C]">
                <div className="bg-white p-5 rounded-2xl border border-[#E5E5DF] shadow-xs">
                  <h4 className="font-bold text-[#2C2C2C] mb-2 flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                    <CheckCircle2 className="w-5 h-5 text-[#405A40]" />
                    <span>3-Step Backend Wiring Process</span>
                  </h4>
                  <p className="text-xs text-[#7A7A6A] mb-4 leading-relaxed">
                    Because this project separates data models (`types.ts`) from UI rendering, you can replace the mock data with your custom Node.js, Python (FastAPI/Django), Java, or Go backend in under 15 minutes.
                  </p>

                  <div className="space-y-4 text-xs">
                    <div className="flex items-start space-x-3 p-3 bg-[#F5F5F0] rounded-xl border border-[#E5E5DF]">
                      <div className="w-6 h-6 rounded-full bg-[#5A5A40] text-white font-bold flex items-center justify-center shrink-0 text-xs">1</div>
                      <div>
                        <p className="font-semibold text-[#2C2C2C]">Create an API Client Service</p>
                        <p className="text-[#7A7A6A] mt-1">
                          Create a file named `/src/services/api.ts` using native `fetch` or `axios`.
                        </p>
                        <pre className="mt-2 p-2.5 bg-[#2C2C2C] text-[#EBEBE5] rounded-lg font-mono text-[11px] overflow-x-auto border border-[#5A5A40]/40">
{`export async function getPatientProfile(patientId: string) {
  const res = await fetch(\`https://your-backend.com/api/patients/\${patientId}\`);
  return await res.json(); // Returns PatientProfile
}`}
                        </pre>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-3 bg-[#F5F5F0] rounded-xl border border-[#E5E5DF]">
                      <div className="w-6 h-6 rounded-full bg-[#5A5A40] text-white font-bold flex items-center justify-center shrink-0 text-xs">2</div>
                      <div>
                        <p className="font-semibold text-[#2C2C2C]">Replace Mock Data inside `App.tsx`</p>
                        <p className="text-[#7A7A6A] mt-1">
                          In `App.tsx`, replace the initial state load from `MOCK_PATIENT` with a standard React `useEffect()` hook calling your API:
                        </p>
                        <pre className="mt-2 p-2.5 bg-[#2C2C2C] text-[#EBEBE5] rounded-lg font-mono text-[11px] overflow-x-auto border border-[#5A5A40]/40">
{`useEffect(() => {
  api.getPatientProfile('pat-10042').then(data => setPatient(data));
}, []);`}
                        </pre>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-3 bg-[#F5F5F0] rounded-xl border border-[#E5E5DF]">
                      <div className="w-6 h-6 rounded-full bg-[#5A5A40] text-white font-bold flex items-center justify-center shrink-0 text-xs">3</div>
                      <div>
                        <p className="font-semibold text-[#2C2C2C]">Connect the Appointment Booking POST Endpoint</p>
                        <p className="text-[#7A7A6A] mt-1">
                          In `AppointmentScheduler.tsx`, inside `handleConfirmBooking()`, dispatch the generated JSON payload to your server:
                        </p>
                        <pre className="mt-2 p-2.5 bg-[#2C2C2C] text-[#EBEBE5] rounded-lg font-mono text-[11px] overflow-x-auto border border-[#5A5A40]/40">
{`const response = await fetch('/api/appointments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(bookingPayload)
});`}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payloads' && (
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-2xl border border-[#E5E5DF] shadow-xs">
                  <h4 className="font-bold text-[#2C2C2C] text-sm mb-1" style={{ fontFamily: 'Georgia, serif' }}>Recommended Backend API Routes</h4>
                  <p className="text-xs text-[#7A7A6A] mb-4">
                    Structure your backend endpoints to respond to these HTTP requests:
                  </p>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 bg-[#2C2C2C] text-[#FDFCF8] rounded-xl flex items-center justify-between border border-[#5A5A40]/40">
                      <div>
                        <span className="text-[#E8F0E8] font-bold mr-2">GET</span>
                        <span>/api/patients/:id</span>
                      </div>
                      <span className="text-[10px] text-[#D1D1C6] font-sans">Returns PatientProfile JSON</span>
                    </div>

                    <div className="p-3 bg-[#2C2C2C] text-[#FDFCF8] rounded-xl flex items-center justify-between border border-[#5A5A40]/40">
                      <div>
                        <span className="text-[#E8F0E8] font-bold mr-2">GET</span>
                        <span>/api/doctors?specialty=Cardiology</span>
                      </div>
                      <span className="text-[10px] text-[#D1D1C6] font-sans">Returns Doctor[] array</span>
                    </div>

                    <div className="p-3 bg-[#2C2C2C] text-[#FDFCF8] rounded-xl flex items-center justify-between border border-[#5A5A40]/40">
                      <div>
                        <span className="text-[#D4AF37] font-bold mr-2">POST</span>
                        <span>/api/appointments</span>
                      </div>
                      <span className="text-[10px] text-[#D1D1C6] font-sans">Accepts AppointmentBooking payload</span>
                    </div>

                    <div className="p-3 bg-[#2C2C2C] text-[#FDFCF8] rounded-xl flex items-center justify-between border border-[#5A5A40]/40">
                      <div>
                        <span className="text-[#D4AF37] font-bold mr-2">POST</span>
                        <span>/api/patients/:id/records</span>
                      </div>
                      <span className="text-[10px] text-[#D1D1C6] font-sans">Adds new lab result / note</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-white border-t border-[#E5E5DF] flex items-center justify-between">
            <span className="text-xs text-[#7A7A6A]">
              Need assistance? All TypeScript models are documented in `/src/types.ts`.
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-xl text-xs font-bold transition-all shadow-md"
            >
              Got it, back to app
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
