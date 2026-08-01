/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Top Navigation Header
 * -------------------------------------------------------------------------
 * This component renders the sticky top navigation bar with:
 * 1. Facility Branding & Logo with animated hover interactions.
 * 2. Primary view navigation links with Framer Motion layout transition indicators.
 * 3. Quick patient status badge and notification triggers.
 * 4. A developer assistance shortcut to launch the backend integration wiring guide.
 */

import React from 'react';
import { Activity, Calendar, UserCheck, BarChart3, HelpCircle, Bell, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

/**
 * Union type representing valid top-level application views.
 */
export type NavTab = 'dashboard' | 'scheduler' | 'doctors' | 'analytics';

/**
 * Navbar Component Props:
 * - activeTab: Current selected tab state passed down from App.tsx.
 * - onSelectTab: Callback fired when a user clicks a navigation link.
 * - onOpenBackendGuide: Callback fired to reveal the architecture modal.
 * - patientName: Active patient's full name for personalization.
 */
interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenBackendGuide: () => void;
  patientName: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenBackendGuide,
  patientName,
}) => {
  /**
   * Navigation configuration array. Isolating this data enables easy scaling
   * if future modules (e.g. Telehealth Room or Pharmacy Billing) are added.
   */
  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Patient Dashboard', icon: <Activity className="w-4 h-4" /> },
    { id: 'scheduler', label: 'Interactive Scheduler', icon: <Calendar className="w-4 h-4" /> },
    { id: 'doctors', label: 'Doctor Directory', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'analytics', label: 'Health Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCF8]/90 backdrop-blur-md border-b border-[#E5E5DF] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-xl bg-[#5A5A40] flex items-center justify-center text-white shadow-md shadow-[#5A5A40]/20"
            >
              <Activity className="w-6 h-6 animate-pulse" />
            </motion.div>
            <div>
              <span className="text-xl font-bold text-[#2C2C2C]" style={{ fontFamily: 'Georgia, serif' }}>
                PulseCare Portal
              </span>
              {/* <div className="flex items-center space-x-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-[#405A40] animate-ping"></span>
                <span className="text-xs font-medium text-[#7A7A6A] uppercase tracking-wider">
                  Frontend Mode • API Ready
                </span>
              </div> */}
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#F5F5F0] p-1.5 rounded-2xl border border-[#E5E5DF]">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#2C2C2C] font-semibold'
                      : 'text-[#7A7A6A] hover:text-[#2C2C2C] hover:bg-white/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBadge"
                      className="absolute inset-0 bg-white rounded-xl shadow-xs border border-[#E5E5DF]"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center space-x-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Profile */}
          <div className="flex items-center space-x-3">
            
            {/* Backend Integration Help Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenBackendGuide}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#E8F0E8] border border-[#A5A58D] text-[#405A40] hover:bg-[#D8E6D8] transition-colors text-xs font-semibold shadow-xs"
              title="Learn how frontend files are organized & how to connect your backend API"
            >
              {/* <HelpCircle className="w-4 h-4 text-[#5A5A40]" />
              <span className="hidden sm:inline">Backend Guide & Docs</span> */}
            </motion.button>

            {/* Notification Bell */}
            <button className="relative p-2 rounded-xl text-[#7A7A6A] hover:text-[#2C2C2C] hover:bg-[#F5F5F0] transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#A64040] rounded-full animate-pulse"></span>
            </button>

            {/* Patient Profile Pill */}
            <div className="flex items-center space-x-2 pl-2 border-l border-[#E5E5DF]">
              <div className="w-8 h-8 rounded-full bg-[#5A5A40] text-white font-bold flex items-center justify-center text-xs shadow-xs">
                AW
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-[#2C2C2C] leading-none">
                  {patientName}
                </div>
                <div className="text-[10px] text-[#405A40] font-semibold flex items-center mt-0.5">
                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                  Verified Patient
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex md:hidden overflow-x-auto py-2 border-t border-[#E5E5DF] space-x-2 scrollbar-none">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-[#5A5A40] text-white font-semibold shadow-xs'
                  : 'bg-[#F5F5F0] text-[#7A7A6A] hover:bg-[#EAEAE0]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
