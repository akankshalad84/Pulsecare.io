/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Patient Overview Dashboard
 * -------------------------------------------------------------------------
 * This component acts as the primary clinical cockpit for the patient. It renders:
 * 1. Demographic & biometric summaries (vitals grid with normal/warning statuses).
 * 2. Interactive medical records log with search and category filtering.
 * 3. Active prescription regimen tracking with refill reminders.
 * 4. A client-side record submission simulator to demonstrate how REST API POST operations integrate with React UI state.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Activity, Wind, Droplet, FileText, Pill, Stethoscope, 
  Plus, Search, Download, CheckCircle, AlertTriangle, Clock, 
  FileCheck, ShieldAlert, ChevronRight, PhoneCall, Sparkles, Filter 
} from 'lucide-react';
import { PatientProfile, MedicalRecord, VitalSign } from '../types';

/**
 * Component Props Contract:
 * - patient: Complete profile object loaded from parent state (or backend API).
 * - onAddRecord: Callback function invoked when the user submits a new clinical note.
 * - onJumpToScheduler: Navigation callback to transition to the scheduling wizard.
 */
interface PatientDashboardProps {
  patient: PatientProfile;
  onAddRecord: (newRecord: MedicalRecord) => void;
  onJumpToScheduler: () => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  patient,
  onAddRecord,
  onJumpToScheduler,
}) => {
  // UI State: Active category filter for the medical history list ('All' or specific category)
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  // UI State: Keyword query for matching diagnoses, doctor names, or report summaries
  const [searchQuery, setSearchQuery] = useState<string>('');
  // UI State: Controls visibility of the "Add New Record" simulator dialog
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  // UI State: Tracks which document ID is currently simulating a download effect
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  // Form State for simulating new record creation
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<'Lab Result' | 'Prescription' | 'Doctor Note' | 'Imaging'>('Doctor Note');
  const [formDoctor, setFormDoctor] = useState('Dr. Chloe Mitchell, MD');
  const [formSummary, setFormSummary] = useState('');

  /**
   * Helper function that maps vital sign icon string names to Lucide UI components.
   * Color codes follow our warm, editorial medical palette (crimson for heart, olive for activity).
   */
  const getVitalIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-6 h-6 text-[#A64040] animate-bounce" style={{ animationDuration: '2s' }} />;
      case 'Activity': return <Activity className="w-6 h-6 text-[#5A5A40]" />;
      case 'Wind': return <Wind className="w-6 h-6 text-[#5A6E82]" />;
      case 'Droplet': return <Droplet className="w-6 h-6 text-[#A67C00]" />;
      default: return <Activity className="w-6 h-6 text-[#5A5A40]" />;
    }
  };

  /**
   * Evaluates records array against selected category pill and keyword search.
   * This is computed client-side for rapid responsiveness.
   */
  const filteredRecords = patient.records.filter((rec) => {
    const matchesCat = selectedCategory === 'All' || rec.category === selectedCategory;
    const matchesSearch = rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rec.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          rec.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  /**
   * Form submission handler for the UI Record Simulator.
   * Constructs a valid MedicalRecord object and invokes parent state callback.
   */
  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formSummary.trim()) return;

    const newRec: MedicalRecord = {
      id: `rec-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      title: formTitle,
      category: formCategory,
      doctorName: formDoctor,
      department: formCategory === 'Imaging' ? 'Cardiology' : 'General Practice',
      status: 'Completed',
      summary: formSummary,
      details: 'Added locally via Frontend UI Simulator.',
      attachmentName: `${formTitle.replace(/\s+/g, '_')}_Report.pdf`
    };

    onAddRecord(newRec);
    setFormTitle('');
    setFormSummary('');
    setIsAddModalOpen(false);
  };

  const handleSimulateDownload = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Patient Welcome Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5A5A40] via-[#4D4D36] to-[#3B3B28] p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-1 rounded-full bg-[#E8F0E8]/20 text-[#E8F0E8] border border-[#E8F0E8]/30 text-[11px] font-semibold tracking-wider uppercase">
                Active Electronic Health Record
              </span>
              <span className="text-[#D1D1C6] text-xs">• Patient ID: #{patient.id}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Welcome back, {patient.name}
            </h1>
            <p className="text-[#EAEAE0] text-sm max-w-2xl leading-relaxed">
              Your vitals remain within healthy baseline limits. You have <span className="text-[#E8F0E8] font-semibold">1 upcoming appointment</span> and <span className="text-[#D1D1C6] font-semibold">2 active prescriptions</span> ready for review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-[#FDFCF8] text-[#2C2C2C] hover:bg-[#F5F5F0] rounded-2xl text-xs font-bold transition-all shadow-md flex items-center space-x-2"
            >
              <Plus className="w-4 h-4 text-[#5A5A40] font-bold" />
              <span>Add Record / Note</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onJumpToScheduler}
              className="px-4 py-2.5 bg-[#405A40] hover:bg-[#334833] text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-[#405A40]/30 flex items-center space-x-2 border border-[#5A5A40]"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Schedule Doctor Visit</span>
            </motion.button>
          </div>
        </div>

        {/* Decorative Background Blob */}
        <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      </motion.div>

      {/* Patient Demographics & Emergency Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5DF] shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-[#7A7A6A] uppercase">Age / Gender</span>
          <span className="text-sm font-bold text-[#2C2C2C] mt-1">{patient.age} yrs • {patient.gender}</span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5DF] shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-[#7A7A6A] uppercase">Blood Group</span>
          <span className="text-sm font-bold text-[#A64040] mt-1">{patient.bloodGroup}</span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5DF] shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-[#7A7A6A] uppercase">Height / Weight</span>
          <span className="text-sm font-bold text-[#2C2C2C] mt-1">182 cm • 78 kg</span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5DF] shadow-2xs flex flex-col justify-between">
          <span className="text-[11px] font-semibold text-[#7A7A6A] uppercase">Known Allergies</span>
          <span className="text-xs font-bold text-[#A67C00] bg-[#FFF4E5] px-2 py-0.5 rounded-md mt-1 w-fit border border-[#FFE2BF]">
            {patient.allergies[0]} +2
          </span>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5E5DF] shadow-2xs flex flex-col justify-between col-span-2">
          <span className="text-[11px] font-semibold text-[#7A7A6A] uppercase flex items-center">
            <PhoneCall className="w-3 h-3 mr-1 text-[#405A40]" /> Emergency Contact
          </span>
          <span className="text-xs font-bold text-[#2C2C2C] mt-1 truncate">
            {patient.emergencyContact.name} ({patient.emergencyContact.relation}) • {patient.emergencyContact.phone}
          </span>
        </div>
      </div>

      {/* Live Vital Signs Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
            <Activity className="w-5 h-5 text-[#5A5A40]" />
            <span>Live Biometric Vitals</span>
          </h2>
          <span className="text-xs text-[#7A7A6A] font-medium flex items-center">
            <span className="w-2 h-2 rounded-full bg-[#405A40] inline-block mr-1.5 animate-ping"></span>
            Sensors synced 10m ago
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {patient.vitals.map((vital, index) => {
            const isWarning = vital.status === 'warning';
            return (
              <motion.div
                key={vital.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`relative p-5 rounded-3xl border transition-all ${
                  isWarning
                    ? 'bg-[#FFF4E5] border-[#FFE2BF] shadow-sm'
                    : 'bg-white border-[#E5E5DF] shadow-xs hover:shadow-md hover:border-[#5A5A40]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-2xl ${isWarning ? 'bg-[#FFE8CC] text-[#A67C00]' : 'bg-[#F5F5F0] text-[#5A5A40]'}`}>
                    {getVitalIcon(vital.iconName)}
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    isWarning
                      ? 'bg-[#FFE8CC] text-[#A67C00] border border-[#FFE2BF]'
                      : 'bg-[#E8F0E8] text-[#405A40] border border-[#D8E6D8]'
                  }`}>
                    {vital.status}
                  </span>
                </div>

                <div className="mt-4">
                  <span className="text-xs font-semibold text-[#7A7A6A] uppercase">{vital.label}</span>
                  <div className="flex items-baseline space-x-1.5 mt-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#2C2C2C] tracking-tight">
                      {vital.value}
                    </span>
                    <span className="text-xs font-bold text-[#7A7A6A]">{vital.unit}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#E5E5DF]/60 flex items-center justify-between text-[11px]">
                  <span className={`font-medium ${isWarning ? 'text-[#A67C00]' : 'text-[#7A7A6A]'}`}>
                    {vital.change}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid: Records Table + Active Prescriptions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Medical Records & History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                <FileText className="w-5 h-5 text-[#5A5A40]" />
                <span>Patient Medical History & Reports</span>
              </h2>
              <p className="text-xs text-[#7A7A6A]">Filter clinical notes, diagnostic scans, and blood work</p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#7A7A6A]" />
              <input
                type="text"
                placeholder="Search diagnoses, doctors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#E5E5DF] rounded-xl text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40] focus:ring-2 focus:ring-[#5A5A40]/20"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['All', 'Lab Result', 'Prescription', 'Doctor Note', 'Imaging'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#5A5A40] text-white shadow-xs'
                    : 'bg-white text-[#7A7A6A] border border-[#E5E5DF] hover:bg-[#F5F5F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Records List */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredRecords.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8 text-center bg-white rounded-3xl border border-dashed border-[#E5E5DF] text-[#7A7A6A]"
                >
                  <AlertTriangle className="w-8 h-8 mx-auto text-[#A67C00] mb-2 opacity-80" />
                  <p className="text-sm font-semibold text-[#2C2C2C]">No medical records found</p>
                  <p className="text-xs text-[#7A7A6A] mt-1">Try resetting your filter or search term</p>
                </motion.div>
              ) : (
                filteredRecords.map((rec) => (
                  <motion.div
                    key={rec.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="p-5 rounded-3xl bg-white border border-[#E5E5DF] shadow-2xs hover:shadow-md transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2.5 rounded-2xl bg-[#E8F0E8] text-[#405A40] font-bold text-xs mt-0.5">
                          <FileCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-[#5A5A40] uppercase tracking-wider">
                            {rec.category} • {rec.department}
                          </span>
                          <h3 className="text-sm font-bold text-[#2C2C2C]">{rec.title}</h3>
                          <div className="flex items-center space-x-2 text-xs text-[#7A7A6A] mt-1">
                            <span className="font-medium text-[#2C2C2C]">{rec.doctorName}</span>
                            <span>•</span>
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1 text-[#7A7A6A]" />
                              {rec.date}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${
                        rec.status === 'Completed'
                          ? 'bg-[#E8F0E8] text-[#405A40]'
                          : 'bg-[#F0F0E8] text-[#5A5A40]'
                      }`}>
                        {rec.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#2C2C2C] leading-relaxed bg-[#F5F5F0] p-3 rounded-2xl border border-[#E5E5DF]">
                      {rec.summary}
                    </p>

                    {rec.details && (
                      <p className="text-[11px] text-[#7A7A6A] italic pl-3 border-l-2 border-[#5A5A40]">
                        "{rec.details}"
                      </p>
                    )}

                    {rec.attachmentName && (
                      <div className="pt-2 flex items-center justify-between border-t border-[#E5E5DF]">
                        <div className="flex items-center space-x-2 text-xs text-[#7A7A6A] font-medium">
                          <FileText className="w-4 h-4 text-[#7A7A6A]" />
                          <span>{rec.attachmentName}</span>
                        </div>
                        <button
                          onClick={() => handleSimulateDownload(rec.id)}
                          className="px-3 py-1.5 rounded-xl bg-[#F5F5F0] hover:bg-[#E8F0E8] hover:text-[#405A40] text-[#2C2C2C] text-xs font-semibold transition-colors flex items-center space-x-1.5 border border-[#E5E5DF]"
                        >
                          {downloadedId === rec.id ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5 text-[#405A40] animate-bounce" />
                              <span className="text-[#405A40]">Downloaded!</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" />
                              <span>Download Report</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right 1 Column: Active Prescriptions & Quick Tips */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                <Pill className="w-5 h-5 text-[#5A5A40]" />
                <span>Active Prescriptions</span>
              </h3>
              <span className="text-xs font-bold text-[#405A40] bg-[#E8F0E8] px-2 py-0.5 rounded-full">
                {patient.prescriptions.filter(p => p.status === 'Active').length} Active
              </span>
            </div>

            <div className="space-y-3">
              {patient.prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    rx.status === 'Active'
                      ? 'bg-[#F5F5F0] border-[#E5E5DF]'
                      : 'bg-[#FDFCF8] border-[#E5E5DF]/50 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#2C2C2C]">{rx.medicationName}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      rx.status === 'Active' ? 'bg-[#E8F0E8] text-[#405A40]' : 'bg-[#E5E5DF] text-[#7A7A6A]'
                    }`}>
                      {rx.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#7A7A6A] mt-1 font-medium">
                    {rx.dosage} • {rx.frequency}
                  </div>
                  <div className="mt-3 pt-2 border-t border-[#E5E5DF]/60 flex items-center justify-between text-[11px] text-[#7A7A6A]">
                    <span>Prescribed by: {rx.prescribedBy.split(',')[0]}</span>
                    {rx.refillsLeft > 0 && (
                      <span className="font-bold text-[#5A5A40]">
                        {rx.refillsLeft} refills left
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Protocol Recommendation Widget */}
          <div className="bg-[#5A5A40] p-6 rounded-3xl text-white shadow-lg relative overflow-hidden border border-[#A5A58D]">
            <ShieldAlert className="w-8 h-8 text-[#E8F0E8] mb-3" />
            <h4 className="text-base font-bold" style={{ fontFamily: 'Georgia, serif' }}>Attending Physician Care Protocol</h4>
            <p className="text-xs text-[#EBEBE5] mt-1 leading-relaxed">
              Based on your fasting glucose reading (108 mg/dL), consider a 15-minute brisk walk after dinner to naturally stabilize insulin levels and improve cardiovascular recovery.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#E8F0E8] font-semibold">
              <span>Verified Clinical Guideline</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

      </div>

      {/* Add New Record Modal (Frontend Simulator) */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-[#2C2C2C]/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E5E5DF] p-6 z-10 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#E5E5DF] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#2C2C2C]" style={{ fontFamily: 'Georgia, serif' }}>Add New Patient Record</h3>
                  <p className="text-xs text-[#7A7A6A]">Test frontend interactivity before connecting your API</p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 text-[#7A7A6A] hover:text-[#2C2C2C] rounded-full hover:bg-[#F5F5F0]"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateRecord} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] uppercase mb-1">
                    Record Title / Diagnosis
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Annual Eye Consultation"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-[#E5E5DF] rounded-xl text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] uppercase mb-1">
                      Category
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      className="w-full px-3.5 py-2 text-xs border border-[#E5E5DF] rounded-xl bg-white text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40]"
                    >
                      <option value="Doctor Note">Doctor Note</option>
                      <option value="Lab Result">Lab Result</option>
                      <option value="Prescription">Prescription</option>
                      <option value="Imaging">Imaging</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2C2C2C] uppercase mb-1">
                      Attending Doctor
                    </label>
                    <select
                      value={formDoctor}
                      onChange={(e) => setFormDoctor(e.target.value)}
                      className="w-full px-3.5 py-2 text-xs border border-[#E5E5DF] rounded-xl bg-white text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40]"
                    >
                      <option value="Dr. Sarah Jenkins, MD">Dr. Sarah Jenkins, MD</option>
                      <option value="Dr. Marcus Vance, MD">Dr. Marcus Vance, MD</option>
                      <option value="Dr. Elena Rostova, MD">Dr. Elena Rostova, MD</option>
                      <option value="Dr. Chloe Mitchell, MD">Dr. Chloe Mitchell, MD</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2C2C2C] uppercase mb-1">
                    Clinical Summary / Notes
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Enter patient observations, diagnostic notes, or lab summary..."
                    value={formSummary}
                    onChange={(e) => setFormSummary(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-[#E5E5DF] rounded-xl text-[#2C2C2C] focus:outline-none focus:border-[#5A5A40]"
                  />
                </div>

                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[#E5E5DF]">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-[#7A7A6A] hover:bg-[#F5F5F0] rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-xl text-xs font-bold shadow-md shadow-[#5A5A40]/20"
                  >
                    Save Record to UI State
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
