/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * PulseCare Clinical Care Portal - Core TypeScript Domain Models
 * -------------------------------------------------------------------------
 * This file defines the single source of truth for all data structures across
 * the application. By enforcing strict TypeScript interfaces, we guarantee type
 * safety between frontend UI components and future REST/GraphQL API backends.
 * 
 * ARCHITECTURAL DESIGN NOTE:
 * We use string union types (e.g., Specialty) rather than numeric enums. String
 * unions provide better readability during network debugging (as JSON payloads
 * contain readable text like "Cardiology" rather than obscure integers like 0 or 1),
 * and prevent accidental indexing bugs common with numeric enums.
 */

/**
 * Supported medical departments and clinical specialties within the facility.
 * Used for filtering physicians, routing appointment requests, and categorizing medical records.
 */
export type Specialty = 
  | 'Cardiology' 
  | 'Pediatrics' 
  | 'Neurology' 
  | 'Dermatology' 
  | 'General Practice' 
  | 'Orthopedics';

/**
 * Represents a board-certified physician or specialist in the facility network.
 * This model contains professional credentials, consultation schedules, and fee metadata.
 */
export interface Doctor {
  id: string;               // Unique database identifier (e.g., UUID or doctor staff code)
  name: string;             // Full professional title and name (e.g., "Dr. Sarah Jenkins, MD")
  specialty: Specialty;     // Primary clinical department assigned to this physician
  experienceYears: number;  // Total years of active clinical practice post-residency
  rating: number;           // Aggregate patient satisfaction score (scale: 1.0 to 5.0)
  reviewsCount: number;     // Total number of verified patient reviews submitted
  avatarUrl: string;        // URL path to professional portrait image
  bio: string;              // Short professional summary highlighting clinical focus areas
  education: string;        // Primary medical fellowship or graduation institution
  availableDays: string[];  // Weekly clinic schedule (e.g., ['Mon', 'Tue', 'Wed', 'Fri'])
  consultationFee: number;  // Standard fee in USD for a single standard consultation session
}

/**
 * Represents a real-time or recent biometric vital sign measurement.
 * Used in the patient overview dashboard to display physical status and alert indicators.
 */
export interface VitalSign {
  id: string;               // Unique vital identifier (e.g., "vital-bp", "vital-hr")
  label: string;            // Human-readable clinical label (e.g., "Blood Pressure")
  value: string;            // Formatted measurement reading (e.g., "118/76" or "72")
  unit: string;             // Standard medical measurement unit (e.g., "mmHg", "bpm", "%")
  status: 'normal' | 'warning' | 'critical'; // Color-coded severity tier for UI alerts
  lastUpdated: string;      // Relative timestamp indicating when the measurement was logged
  iconName: string;         // Lucide icon identifier used for dynamic UI rendering
  change: string;           // Historical trend context (e.g., "-2 bpm from baseline")
}

/**
 * Represents an entry in the patient's electronic health record (EHR).
 * Can be a lab test result, imaging report, clinical progress note, or prescription log.
 */
export interface MedicalRecord {
  id: string;               // Unique document or report ID
  date: string;             // Date of examination or test completion (YYYY-MM-DD format)
  title: string;            // Concise summary title of the procedure or test
  category: 'Lab Result' | 'Prescription' | 'Doctor Note' | 'Imaging'; // Record classification
  doctorName: string;       // Attending physician who authored or verified the document
  department: Specialty;    // Clinical department responsible for the report
  status: 'Completed' | 'Pending Review' | 'Active Prescribed'; // Workflow processing status
  summary: string;          // High-level plain-English summary of clinical findings
  details?: string;         // Optional expanded clinical observations and technical metrics
  attachmentName?: string;  // Optional filename for downloadable PDF/DICOM reports
}

/**
 * Represents an active or historical medication prescription.
 * Contains dosage instructions, frequency rules, and refill authorization limits.
 */
export interface Prescription {
  id: string;               // Prescription tracking code
  medicationName: string;   // Pharmacological name and concentration (e.g., "Lisinopril 10mg")
  dosage: string;           // Single intake quantity (e.g., "1 Tablet")
  frequency: string;        // Administration interval (e.g., "Once daily with food")
  startDate: string;        // Date medication regimen commenced
  endDate: string;          // Scheduled completion or review date
  prescribedBy: string;     // Authorizing physician name
  status: 'Active' | 'Completed'; // Current regimen status
  refillsLeft: number;      // Number of pharmacy refills remaining before re-authorization
}

/**
 * Comprehensive Patient Account Profile.
 * Aggregates personal demographic data, medical history, allergies, emergency contacts,
 * and arrays of vital signs and clinical records.
 */
export interface PatientProfile {
  id: string;               // Primary patient account number (e.g., "pat-10042")
  name: string;             // Patient full legal name
  age: number;              // Current age in years
  gender: string;           // Biological or administrative gender specification
  bloodGroup: string;       // Standard ABO/Rh blood typing (e.g., "O+", "A-")
  height: string;           // Standing height formatted with units (e.g., "178 cm")
  weight: string;           // Body weight formatted with units (e.g., "74 kg")
  allergies: string[];      // Known pharmacological or environmental allergies
  chronicConditions: string[]; // Diagnosed long-term health conditions being managed
  emergencyContact: {
    name: string;           // Primary emergency contact person
    relation: string;       // Relationship to patient (e.g., "Spouse", "Sibling")
    phone: string;          // Contact telephone number
  };
  vitals: VitalSign[];      // Array of latest biometric vital sign measurements
  records: MedicalRecord[]; // Chronological log of clinical documents and test results
  prescriptions: Prescription[]; // Active and past pharmaceutical prescriptions
}

/**
 * Represents a schedulable time block in a physician's daily calendar.
 */
export interface TimeSlot {
  id: string;               // Slot identifier (e.g., "slot-0900")
  time: string;             // Formatted 12-hour or 24-hour time string (e.g., "09:00 AM")
  period: 'Morning' | 'Afternoon' | 'Evening'; // Day-part grouping for UI filtering
  available: boolean;       // Boolean flag indicating if the slot is free or already booked
}

/**
 * Represents an appointment reservation request or confirmed booking payload.
 * When a patient schedules a visit, this object is compiled and sent via POST to the backend API.
 */
export interface AppointmentBooking {
  id?: string;              // Optional database primary key (assigned by server upon creation)
  patientId: string;        // Reference ID of the booking patient
  patientName: string;      // Name of patient attending the appointment
  doctorId: string;         // Reference ID of the selected specialist physician
  doctorName: string;       // Name of the selected physician
  specialty: Specialty;     // Department specialty of the consultation
  date: string;             // Selected calendar date (YYYY-MM-DD format)
  timeSlot: string;         // Selected time string (e.g., "10:30 AM")
  visitType: 'In-Person Consultation' | 'Video Telehealth' | 'Follow-up'; // Delivery mode
  reason: string;           // Patient-provided description of symptoms or consultation purpose
  status: 'Confirmed' | 'Pending' | 'Cancelled'; // Lifecycle status of the reservation
  createdAt: string;        // ISO 8601 timestamp recording when the booking was initiated
}

