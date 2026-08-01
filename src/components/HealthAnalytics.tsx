/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Biometric Health Analytics
 * -------------------------------------------------------------------------
 * This module renders historical cardiovascular progression and organ efficiency scores.
 * 
 * ARCHITECTURAL DESIGN NOTE:
 * Instead of importing heavy external charting dependencies (like Chart.js or Recharts)
 * which bloat bundle sizes and slow down mobile rendering, we construct custom,
 * highly performant SVG and Framer Motion bar charts. This guarantees crisp 60fps
 * animations, exact CSS variable color matching, and zero external dependency overhead.
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, Activity, Heart, TrendingUp, ShieldCheck, Zap, Award, ArrowUpRight } from 'lucide-react';

export const HealthAnalytics: React.FC = () => {
  // Filter State: Time range window for blood pressure historical chart
  const [timeRange, setTimeRange] = useState<'6M' | '3M' | '1M'>('6M');

  /**
   * Simulated time-series biometric dataset.
   * When connecting to a custom backend, replace this array with a query from your DB:
   * e.g., `fetch('/api/patients/:id/vitals/history?range=' + timeRange)`
   */
  const bpHistory = [
    { month: 'Feb', systolic: 124, diastolic: 82, hr: 76 },
    { month: 'Mar', systolic: 122, diastolic: 80, hr: 75 },
    { month: 'Apr', systolic: 126, diastolic: 84, hr: 78 },
    { month: 'May', systolic: 120, diastolic: 78, hr: 73 },
    { month: 'Jun', systolic: 119, diastolic: 77, hr: 74 },
    { month: 'Jul', systolic: 118, diastolic: 76, hr: 72 },
  ];

  /**
   * Ceiling reference value used to calculate bar percentage heights mathematically.
   * Standard clinical alert threshold for systolic BP is 140 mmHg.
   */
  const maxSystolic = 140;

  return (
    <div className="space-y-8 pb-16">
      
      {/* Analytics Hero */}
      <div className="bg-gradient-to-r from-[#5A5A40] via-[#4D4D36] to-[#3B3B28] p-8 rounded-3xl text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 max-w-xl space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/10 text-[#E8F0E8] border border-white/10">
            Preventive Health Insights
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Biometric Trends & Health Score
          </h1>
          <p className="text-xs sm:text-sm text-[#EAEAE0] leading-relaxed">
            Your cardiovascular stress levels have decreased by <span className="text-[#E8F0E8] font-bold">14%</span> since starting Vitamin D3 supplementation and moderate aerobic walking.
          </p>
        </div>

        {/* Wellness Score Badge */}
        <div className="relative z-10 bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/20 flex items-center space-x-4 shrink-0">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" className="text-white/20 fill-none" />
              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" strokeDasharray="175" strokeDashoffset="26" className="text-[#E8F0E8] fill-none" />
            </svg>
            <span className="absolute text-lg font-extrabold text-white">92</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#E8F0E8] uppercase">Overall Wellness</span>
            <h3 className="text-base font-extrabold" style={{ fontFamily: 'Georgia, serif' }}>Optimal Tier</h3>
            <p className="text-[10px] text-[#EAEAE0]">Top 10% for age group</p>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Blood Pressure & Heart Rate Bar Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
                <Activity className="w-5 h-5 text-[#5A5A40]" />
                <span>6-Month Blood Pressure Progression</span>
              </h3>
              <p className="text-xs text-[#7A7A6A]">Systolic (top) vs Diastolic (bottom) mmHg</p>
            </div>

            <div className="flex items-center space-x-1 bg-[#F5F5F0] p-1 rounded-xl text-xs font-bold">
              {['6M', '3M', '1M'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range as any)}
                  className={`px-3 py-1 rounded-lg transition-all ${
                    timeRange === range ? 'bg-white text-[#2C2C2C] shadow-2xs' : 'text-[#7A7A6A] hover:text-[#2C2C2C]'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Canvas */}
          <div className="h-64 flex items-end justify-between gap-4 pt-8 pb-2 px-4 border-b border-[#E5E5DF]">
            {bpHistory.map((item, idx) => {
              const systolicHeight = (item.systolic / maxSystolic) * 100;
              const diastolicHeight = (item.diastolic / maxSystolic) * 100;
              return (
                <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="relative w-full max-w-[40px] flex items-end justify-center h-full">
                    
                    {/* Systolic Bar */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${systolicHeight}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="w-full bg-gradient-to-t from-[#5A5A40] to-[#8A8A6E] rounded-xl relative group-hover:brightness-110 transition-all shadow-xs"
                    >
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#2C2C2C] text-[#FDFCF8] text-[10px] font-mono px-2 py-1 rounded-lg pointer-events-none whitespace-nowrap z-10 shadow-md">
                        {item.systolic}/{item.diastolic} mmHg
                      </div>

                      {/* Diastolic Inner Indicator */}
                      <div
                        style={{ height: `${(item.diastolic / item.systolic) * 100}%` }}
                        className="absolute bottom-0 inset-x-0 bg-[#3B3B28]/40 rounded-b-xl border-t border-white/20"
                      />
                    </motion.div>
                  </div>

                  <span className="text-xs font-bold text-[#7A7A6A]">{item.month}</span>
                </div>
              );
            })}
          </div>

          {/* Chart Legend */}
          <div className="flex items-center justify-between text-xs text-[#7A7A6A] pt-2">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <span className="w-3 h-3 rounded-md bg-[#8A8A6E] inline-block mr-1.5" />
                Systolic (Target &lt;120)
              </span>
              <span className="flex items-center">
                <span className="w-3 h-3 rounded-md bg-[#5A5A40] inline-block mr-1.5" />
                Diastolic (Target &lt;80)
              </span>
            </div>
            <span className="text-[#405A40] font-bold flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" /> -5% reduction trend
            </span>
          </div>
        </div>

        {/* Right Column: Health Score Breakdown */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-[#E5E5DF] shadow-xs space-y-5">
            <h3 className="text-base font-extrabold text-[#2C2C2C] flex items-center space-x-2" style={{ fontFamily: 'Georgia, serif' }}>
              <Award className="w-5 h-5 text-[#A67C00]" />
              <span>Biometric Breakdown</span>
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#2C2C2C]">Cardiovascular Efficiency</span>
                  <span className="text-[#405A40]">95%</span>
                </div>
                <div className="w-full h-2.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '95%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-[#5A5A40] to-[#8A8A6E] rounded-full"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#2C2C2C]">Respiratory & Oxygenation</span>
                  <span className="text-[#5A5A40]">98%</span>
                </div>
                <div className="w-full h-2.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '98%' }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-[#4D4D36] to-[#7A7A6A] rounded-full"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#2C2C2C]">Metabolic & Glucose Balance</span>
                  <span className="text-[#A67C00]">82%</span>
                </div>
                <div className="w-full h-2.5 bg-[#F5F5F0] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '82%' }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="h-full bg-gradient-to-r from-[#A67C00] to-[#D4AF37] rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E5DF] text-xs text-[#7A7A6A] leading-relaxed">
              Based on WHO and AHA clinical standards for male age group 30-39.
            </div>
          </div>

          <div className="bg-[#2C2C2C] text-[#FDFCF8] p-6 rounded-3xl border border-[#5A5A40] shadow-lg space-y-3">
            <Zap className="w-6 h-6 text-[#E8F0E8]" />
            <h4 className="text-sm font-bold">Frontend Chart Engine</h4>
            <p className="text-xs text-[#D1D1C6] leading-relaxed">
              These charts render cleanly without heavy external chart libraries. When your backend API supplies historical time-series data, update the `bpHistory` array state.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
