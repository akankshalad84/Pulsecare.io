/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Simulated Client-Side Database
 * -------------------------------------------------------------------------
 * This module exports static, high-fidelity healthcare datasets (physicians,
 * patient records, vitals, and consultation slots) to power the interactive UI.
 * 
 * ARCHITECTURAL MIGRATION GUIDE:
 * When connecting your custom backend API (Express.js, Django, FastAPI, Spring Boot):
 * 1. Remove or deprecate these exported arrays.
 * 2. Create an async API client service (e.g. `/src/services/api.ts`).
 * 3. In your React components (such as `App.tsx` or `DoctorDirectory.tsx`), replace
 *    initial state assignments with `useEffect` fetch hooks calling your server endpoints.
 */

import { Doctor, PatientProfile, TimeSlot, AppointmentBooking } from '../types';

/**
 * Roster of board-certified specialists across various departments.
 * Maps to `/api/doctors` GET endpoint in a full-stack deployment.
 */
export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins, MD',
    specialty: 'Cardiology',
    experienceYears: 14,
    rating: 4.9,
    reviewsCount: 128,
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    bio: 'Senior Cardiologist specializing in preventive heart health, arrhythmia management, and non-invasive diagnostic cardiology.',
    education: 'Harvard Medical School, Fellowship at Johns Hopkins',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    consultationFee: 150,
  },
  {
    id: 'doc-2',
    name: 'Dr. Marcus Vance, MD',
    specialty: 'Neurology',
    experienceYears: 11,
    rating: 4.8,
    reviewsCount: 94,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    bio: 'Neurology specialist focusing on chronic migraine treatments, sleep disorders, and neuro-rehabilitation therapy.',
    education: 'Stanford University School of Medicine',
    availableDays: ['Mon', 'Wed', 'Thu', 'Sat'],
    consultationFee: 175,
  },
  {
    id: 'doc-3',
    name: 'Dr. Elena Rostova, MD',
    specialty: 'Pediatrics',
    experienceYears: 9,
    rating: 4.9,
    reviewsCount: 210,
    avatarUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300',
    bio: 'Dedicated pediatrician with a gentle approach to child development, immunizations, and adolescent preventive medicine.',
    education: 'University of Pennsylvania School of Medicine',
    availableDays: ['Tue', 'Wed', 'Fri', 'Sat'],
    consultationFee: 120,
  },
  {
    id: 'doc-4',
    name: 'Dr. Aris Thorne, MD',
    specialty: 'Dermatology',
    experienceYears: 16,
    rating: 4.7,
    reviewsCount: 156,
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
    bio: 'Board-certified dermatologist experienced in clinical skin pathology, laser therapies, and advanced skin cancer screening.',
    education: 'Columbia University College of Physicians and Surgeons',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    consultationFee: 140,
  },
  {
    id: 'doc-5',
    name: 'Dr. Chloe Mitchell, MD',
    specialty: 'General Practice',
    experienceYears: 8,
    rating: 4.9,
    reviewsCount: 182,
    avatarUrl: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300',
    bio: 'Holistic primary care physician dedicated to comprehensive annual checkups, lifestyle medicine, and diabetes management.',
    education: 'UCSF School of Medicine',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    consultationFee: 100,
  }
];

export const MOCK_PATIENT: PatientProfile = {
  id: 'pat-10042',
  name: 'Alexander Wright',
  age: 34,
  gender: 'Male',
  bloodGroup: 'O+',
  height: '182 cm (5\'11")',
  weight: '78 kg (172 lbs)',
  allergies: ['Penicillin', 'Peanuts', 'Sulfa Antibiotics'],
  chronicConditions: ['Mild Seasonal Asthma', 'Vitamin D Deficiency'],
  emergencyContact: {
    name: 'Sophia Wright',
    relation: 'Spouse',
    phone: '+1 (555) 382-9104',
  },
  vitals: [
    {
      id: 'v-1',
      label: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      lastUpdated: '10 mins ago',
      iconName: 'Heart',
      change: '-3 bpm vs resting average',
    },
    {
      id: 'v-2',
      label: 'Blood Pressure',
      value: '118/76',
      unit: 'mmHg',
      status: 'normal',
      lastUpdated: '10 mins ago',
      iconName: 'Activity',
      change: 'Optimal systolic range',
    },
    {
      id: 'v-3',
      label: 'Blood Oxygen',
      value: '98',
      unit: '% SpO2',
      status: 'normal',
      lastUpdated: '1 hour ago',
      iconName: 'Wind',
      change: 'Normal respiration oxygenation',
    },
    {
      id: 'v-4',
      label: 'Fasting Glucose',
      value: '108',
      unit: 'mg/dL',
      status: 'warning',
      lastUpdated: 'Yesterday morning',
      iconName: 'Droplet',
      change: '+6 mg/dL above standard baseline',
    },
  ],
  records: [
    {
      id: 'rec-1',
      date: '2026-07-20',
      title: 'Comprehensive Lipid & Metabolic Panel',
      category: 'Lab Result',
      doctorName: 'Dr. Chloe Mitchell, MD',
      department: 'General Practice',
      status: 'Completed',
      summary: 'Cholesterol levels slightly elevated (LDL 134 mg/dL). Kidney and liver enzymes within normal physiological limits.',
      details: 'Recommended daily 30-minute cardio exercise and dietary fiber increase. Repeat lipid screening in 6 months.',
      attachmentName: 'Lipid_Panel_Report_July2026.pdf',
    },
    {
      id: 'rec-2',
      date: '2026-06-15',
      title: 'Echocardiogram & Stress Test Screening',
      category: 'Imaging',
      doctorName: 'Dr. Sarah Jenkins, MD',
      department: 'Cardiology',
      status: 'Completed',
      summary: 'Normal left ventricular ejection fraction (62%). No evidence of ischemia or exercise-induced arrhythmia.',
      details: 'Patient achieved 96% of maximum predicted heart rate without chest discomfort or ST depression.',
      attachmentName: 'Echo_Cardio_Scan_Result.dcm',
    },
    {
      id: 'rec-3',
      date: '2026-05-10',
      title: 'Annual Respiratory Asthma Follow-up',
      category: 'Doctor Note',
      doctorName: 'Dr. Marcus Vance, MD',
      department: 'Neurology',
      status: 'Completed',
      summary: 'Patient reports mild wheezing only during high pollen counts. Albuterol inhaler usage less than twice a month.',
      details: 'Continued current preventive inhaler regimen. Advised HEPA air filtration at home during spring peak.',
    },
    {
      id: 'rec-4',
      date: '2026-07-25',
      title: 'Vitamin D3 & Omega-3 Supplementation',
      category: 'Prescription',
      doctorName: 'Dr. Chloe Mitchell, MD',
      department: 'General Practice',
      status: 'Active Prescribed',
      summary: 'Colecalciferol (Vitamin D3) 5,000 IU daily for 8 weeks to correct baseline deficiency.',
      details: 'Take with morning meal containing healthy fats for optimal gastrointestinal absorption.',
      attachmentName: 'Rx_Order_78912.pdf',
    }
  ],
  prescriptions: [
    {
      id: 'rx-101',
      medicationName: 'Albuterol Sulfate Inhaler',
      dosage: '90 mcg/actuation',
      frequency: '2 puffs as needed for wheezing',
      startDate: '2026-01-15',
      endDate: '2027-01-15',
      prescribedBy: 'Dr. Chloe Mitchell, MD',
      status: 'Active',
      refillsLeft: 3,
    },
    {
      id: 'rx-102',
      medicationName: 'Vitamin D3 (Colecalciferol)',
      dosage: '5,000 IU Capsule',
      frequency: '1 capsule daily with food',
      startDate: '2026-07-25',
      endDate: '2026-09-25',
      prescribedBy: 'Dr. Chloe Mitchell, MD',
      status: 'Active',
      refillsLeft: 1,
    },
    {
      id: 'rx-103',
      medicationName: 'Amoxicillin Trihydrate',
      dosage: '500 mg Tablet',
      frequency: 'Every 8 hours for 7 days',
      startDate: '2026-03-01',
      endDate: '2026-03-08',
      prescribedBy: 'Dr. Elena Rostova, MD',
      status: 'Completed',
      refillsLeft: 0,
    }
  ],
};

export const MOCK_TIME_SLOTS: TimeSlot[] = [
  { id: 'ts-1', time: '08:30 AM', period: 'Morning', available: true },
  { id: 'ts-2', time: '09:15 AM', period: 'Morning', available: true },
  { id: 'ts-3', time: '10:00 AM', period: 'Morning', available: false },
  { id: 'ts-4', time: '10:45 AM', period: 'Morning', available: true },
  { id: 'ts-5', time: '11:30 AM', period: 'Morning', available: true },
  { id: 'ts-6', time: '01:30 PM', period: 'Afternoon', available: true },
  { id: 'ts-7', time: '02:15 PM', period: 'Afternoon', available: false },
  { id: 'ts-8', time: '03:00 PM', period: 'Afternoon', available: true },
  { id: 'ts-9', time: '03:45 PM', period: 'Afternoon', available: true },
  { id: 'ts-10', time: '04:30 PM', period: 'Afternoon', available: true },
  { id: 'ts-11', time: '05:15 PM', period: 'Evening', available: true },
  { id: 'ts-12', time: '06:00 PM', period: 'Evening', available: true },
];

export const MOCK_APPOINTMENTS: AppointmentBooking[] = [
  {
    id: 'apt-901',
    patientId: 'pat-10042',
    patientName: 'Alexander Wright',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Jenkins, MD',
    specialty: 'Cardiology',
    date: '2026-08-04',
    timeSlot: '10:45 AM',
    visitType: 'In-Person Consultation',
    reason: 'Annual cardiovascular risk screening and stress test follow-up.',
    status: 'Confirmed',
    createdAt: '2026-07-26',
  },
  {
    id: 'apt-902',
    patientId: 'pat-10042',
    patientName: 'Alexander Wright',
    doctorId: 'doc-5',
    doctorName: 'Dr. Chloe Mitchell, MD',
    specialty: 'General Practice',
    date: '2026-08-18',
    timeSlot: '03:00 PM',
    visitType: 'Video Telehealth',
    reason: 'Review vitamin D level progress and general wellness check.',
    status: 'Confirmed',
    createdAt: '2026-07-27',
  }
];
