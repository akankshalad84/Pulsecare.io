/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Doctor Directory Showcase
 * -------------------------------------------------------------------------
 * This module renders an interactive, searchable catalog of attending specialists.
 * 
 * ARCHITECTURAL FEATURES:
 * 1. Client-Side Search & Filtering: Filters physicians instantaneously by clinical department
 *    or free-text query matching against names, bios, and fellowships.
 * 2. Cross-Module Coordination: When a user clicks "Book Visit", it invokes `onSelectDoctorForBooking`,
 *    which tells `App.tsx` to switch to the scheduling wizard and preselect that exact physician.
 * 3. Responsive Layout Grid: Adaptively formats physician cards with credentials, fee schedules,
 *    and office availability days.
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Star, Award, Calendar, DollarSign, ArrowRight, Stethoscope, CheckCircle, MapPin } from 'lucide-react';
import { Doctor, Specialty } from '../types';
import { MOCK_DOCTORS } from '../data/mockHealthcareData';

/**
 * Component Props Contract:
 * - onSelectDoctorForBooking: Navigation callback triggered when user initiates scheduling with a doctor.
 */
interface DoctorDirectoryProps {
  onSelectDoctorForBooking: (doctorId: string) => void;
}

export const DoctorDirectory: React.FC<DoctorDirectoryProps> = ({ onSelectDoctorForBooking }) => {
  // Filter State: Stores selected clinical department pill ('All' or specific specialty)
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  // Search State: Keyword string used to filter doctors by name or biography text
  const [searchQuery, setSearchQuery] = useState<string>('');

  /**
   * Available departments for filtering buttons.
   */
  const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Dermatology', 'General Practice'];

  /**
   * Memoized filter evaluation computed client-side for immediate responsiveness.
   */
  const filteredDoctors = MOCK_DOCTORS.filter((doc) => {
    const matchesSpec = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSpec && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-16">
      
      {/* Directory Banner */}
      <div className="bg-gradient-to-r from-[#5A5A40] via-[#4D4D36] to-[#3B3B28] p-8 rounded-3xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-[#E8F0E8] border border-white/10">
            Specialist Network
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Meet Our Board-Certified Physicians
          </h1>
          <p className="text-xs sm:text-sm text-[#EAEAE0] leading-relaxed">
            Every specialist in the PulseCare network is vetted for clinical excellence, patient communication, and modern evidence-based practices.
          </p>
        </div>
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-[#E8F0E8]/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Filter & Search Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E5E5DF] shadow-xs">
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {specialties.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedSpecialty === spec
                  ? 'bg-[#5A5A40] text-white shadow-xs'
                  : 'bg-[#F5F5F0] text-[#7A7A6A] hover:bg-[#EAEAE0]'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#7A7A6A]" />
          <input
            type="text"
            placeholder="Search doctor name or expertise..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F5F5F0] border border-[#E5E5DF] rounded-xl text-[#2C2C2C] focus:outline-none focus:bg-white focus:border-[#5A5A40] focus:ring-2 focus:ring-[#5A5A40]/20"
          />
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl border border-[#E5E5DF] p-6 shadow-xs hover:shadow-xl hover:border-[#5A5A40] transition-all flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start space-x-4">
                <div className="relative shrink-0">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-sm border border-[#E5E5DF]"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-[#405A40] text-white p-1 rounded-lg shadow-xs" title="Verified Specialist">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-[#405A40] uppercase bg-[#E8F0E8] px-2.5 py-0.5 rounded-full border border-[#A5A58D]/40">
                      {doc.specialty}
                    </span>
                    <div className="flex items-center space-x-1 bg-[#FDFCF8] px-2 py-0.5 rounded-lg border border-[#E5E5DF] text-[#A67C00] text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#A67C00] text-[#A67C00]" />
                      <span>{doc.rating}</span>
                      <span className="text-[#7A7A6A] font-normal">({doc.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="text-base font-extrabold text-[#2C2C2C] mt-1.5" style={{ fontFamily: 'Georgia, serif' }}>{doc.name}</h3>
                  <p className="text-xs text-[#7A7A6A] font-medium flex items-center mt-0.5">
                    <Award className="w-3.5 h-3.5 text-[#5A5A40] mr-1 shrink-0" />
                    <span className="truncate">{doc.education}</span>
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-xs text-[#7A7A6A] leading-relaxed bg-[#F5F5F0] p-3.5 rounded-2xl border border-[#E5E5DF]">
                "{doc.bio}"
              </p>

              {/* Stats & Days */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#E5E5DF]">
                <div>
                  <span className="text-[#7A7A6A] text-[10px] uppercase block font-semibold">Experience</span>
                  <span className="font-bold text-[#2C2C2C]">{doc.experienceYears}+ Years Clinical Practice</span>
                </div>
                <div>
                  <span className="text-[#7A7A6A] text-[10px] uppercase block font-semibold">Consultation Fee</span>
                  <span className="font-bold text-[#405A40]">${doc.consultationFee} / session</span>
                </div>
              </div>

              {/* Available Days Tags & Action Button */}
              <div className="pt-3 flex items-center justify-between gap-2 border-t border-[#E5E5DF]">
                <div className="flex items-center space-x-1 overflow-x-auto">
                  <span className="text-[10px] font-semibold text-[#7A7A6A] mr-1">Days:</span>
                  {doc.availableDays.map((day) => (
                    <span key={day} className="px-2 py-0.5 bg-[#F5F5F0] text-[#2C2C2C] text-[10px] font-bold rounded-md">
                      {day}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectDoctorForBooking(doc.id)}
                  className="px-4 py-2 bg-[#5A5A40] hover:bg-[#484833] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center space-x-1.5 shrink-0"
                >
                  <span>Book Visit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};
