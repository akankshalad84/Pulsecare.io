/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Primary Application Controller
 * -------------------------------------------------------------------------
 * This file serves as the core orchestration layer (Root Component) for the portal.
 * 
 * ARCHITECTURAL RESPONSIBILITIES:
 * 1. Global View Routing: Manages active navigation tab state without external router dependencies.
 * 2. Client-Side Store Simulator: Maintains the local patient profile state, allowing immediate
 *    UI reactivity when testing medical record creation or booking workflows before backend wiring.
 * 3. Cross-Component Coordination: Facilitates direct navigation transitions (e.g., jumping from
 *    a specialist profile in DoctorDirectory directly to AppointmentScheduler with doctor preselected).
 * 4. Feedback Notifications: Manages transient toast alerts for user confirmation.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, NavTab } from './components/Navbar';
import { PatientDashboard } from './components/PatientDashboard';
import { AppointmentScheduler } from './components/AppointmentScheduler';
import { DoctorDirectory } from './components/DoctorDirectory';
import { HealthAnalytics } from './components/HealthAnalytics';
import { BackendGuideModal } from './components/BackendGuideModal';
import { MOCK_PATIENT } from './data/mockHealthcareData';
import { PatientProfile, MedicalRecord, AppointmentBooking } from './types';
import { CheckCircle2, Server, Terminal, HeartPulse, Shield, HelpCircle, Code } from 'lucide-react';

export default function App() {
  // Navigation State: Determines which top-level view module is currently mounted
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  // Domain State: Stores active patient profile and medical records (simulates remote DB fetch)
  const [patient, setPatient] = useState<PatientProfile>(MOCK_PATIENT);
  // Modal State: Controls visibility of the Developer Architecture Guide modal
  const [isBackendGuideOpen, setIsBackendGuideOpen] = useState<boolean>(false);
  // Coordination State: Holds selected doctor ID when transitioning from Directory to Scheduler
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string | null>(null);
  // Transaction State: Retains last confirmed booking payload for preview or verification
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState<AppointmentBooking | null>(null);
  // Notification State: Manages floating confirmation toast visibility and text
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  /**
   * State Mutation Handler: Adds a new medical note/report to the patient's records array.
   * In a full-stack deployment, this function would invoke `fetch('/api/patients/:id/records', { method: 'POST' })`
   * and subsequently update local UI state upon receiving a 201 Created server response.
   */
  const handleAddRecord = (newRecord: MedicalRecord) => {
    setPatient((prev) => ({
      ...prev,
      records: [newRecord, ...prev.records],
    }));
    triggerToast(`New record "${newRecord.title}" saved to local UI state!`);
  };

  /**
   * Cross-Module Navigation Handler: Transitions smoothly to the scheduling wizard.
   * If a doctorId is supplied (e.g. user clicked "Book Visit" on Dr. Vance's card),
   * the scheduler will auto-select that physician on mount.
   */
  const handleJumpToScheduler = (doctorId?: string) => {
    if (doctorId) {
      setPreselectedDoctorId(doctorId);
    } else {
      setPreselectedDoctorId(null);
    }
    setActiveTab('scheduler');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Transaction Completion Handler: Called when appointment wizard finishes.
   */
  const handleConfirmBooking = (booking: AppointmentBooking) => {
    setLastConfirmedBooking(booking);
    triggerToast(`Consultation with ${booking.doctorName} confirmed!`);
  };

  /**
   * Utility Helper: Displays a self-dismissing notification banner in the bottom corner.
   */
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#2C2C2C] font-sans flex flex-col selection:bg-[#5A5A40] selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab !== 'scheduler') setPreselectedDoctorId(null);
          setActiveTab(tab);
        }}
        onOpenBackendGuide={() => setIsBackendGuideOpen(true)}
        patientName={patient.name}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
        <AnimatePresence mode="wait">
          
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <PatientDashboard
                patient={patient}
                onAddRecord={handleAddRecord}
                onJumpToScheduler={() => handleJumpToScheduler()}
              />
            </motion.div>
          )}

          {activeTab === 'scheduler' && (
            <motion.div
              key="scheduler"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <AppointmentScheduler
                onConfirmBooking={handleConfirmBooking}
                preselectedDoctorId={preselectedDoctorId}
              />
            </motion.div>
          )}

          {activeTab === 'doctors' && (
            <motion.div
              key="doctors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <DoctorDirectory
                onSelectDoctorForBooking={(docId) => handleJumpToScheduler(docId)}
              />
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <HealthAnalytics />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating Developer Alert / Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-[#5A5A40] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[#A5A58D] flex items-center space-x-3 max-w-md"
          >
            <div className="p-1 rounded-full bg-[#E8F0E8] text-[#405A40] font-bold shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <p className="font-bold text-[#FDFCF8]" style={{ fontFamily: 'Georgia, serif' }}>Frontend State Updated</p>
              <p className="text-[#EBEBE5] mt-0.5">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backend Integration Guide Modal */}
      <BackendGuideModal
        isOpen={isBackendGuideOpen}
        onClose={() => setIsBackendGuideOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-[#F5F5F0] border-t border-[#E5E5DF] py-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7A6A]">
          <div className="flex items-center space-x-2">
            <HeartPulse className="w-5 h-5 text-[#5A5A40] animate-pulse" />
            <span className="font-bold text-[#2C2C2C]" style={{ fontFamily: 'Georgia, serif' }}>PulseCare Healthcare Portal</span>
            <span>•</span>
            <span>Clean Modular Frontend Architecture</span>
          </div>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => setIsBackendGuideOpen(true)}
              className="text-[#5A5A40] font-bold hover:underline flex items-center space-x-1"
            >
              <Code className="w-3.5 h-3.5 mr-1" />
              <span>How are files arranged? (Backend Guide)</span>
            </button>
            <span className="flex items-center text-[#405A40] font-semibold bg-[#E8F0E8] px-2.5 py-1 rounded-full">
              <Shield className="w-3.5 h-3.5 mr-1" /> Ready for your custom API
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}

