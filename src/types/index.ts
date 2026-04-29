// ─── Enums ────────────────────────────────────────────────────────────────────

export type AppointmentStatus = 'booked' | 'waiting' | 'done' | 'cancelled';
export type SlotStatus = 'available' | 'booked' | 'waiting' | 'done' | 'cancelled' | 'off';
export type Priority = 'normal' | 'urgent' | 'critical';
export type Gender = 'male' | 'female' | 'other';
export type UserRole = 'receptionist' | 'doctor' | 'patient';

// ─── Doctor ───────────────────────────────────────────────────────────────────

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  room: string;
  avatarInitials: string;
  avatarColor: string;
  isActive: boolean;
  todayAppointments: number;
  monthAppointments: number;
  rating: number;
  phone: string;
  email: string;
}

// ─── Patient ──────────────────────────────────────────────────────────────────

export interface Patient {
  id: string;
  name: string;
  phone: string;
  dob: string;
  gender: Gender;
  avatarInitials: string;
  avatarColor: string;
  lastVisit?: string;
  totalVisits: number;
  allergies?: string[];
  notes?: string;
}

// ─── Slot ─────────────────────────────────────────────────────────────────────

export interface TimeSlot {
  id: string;
  doctorId: string;
  date: string;          // YYYY-MM-DD
  startTime: string;     // HH:mm
  endTime: string;       // HH:mm
  durationMinutes: number;
  status: SlotStatus;
  appointmentId?: string;
}

// ─── Appointment ──────────────────────────────────────────────────────────────

export interface Appointment {
  id: string;
  code: string;          // APT-2026-0429
  patientId: string;
  doctorId: string;
  slotId: string;
  date: string;          // YYYY-MM-DD
  startTime: string;
  endTime: string;
  room: string;
  reason: string;
  status: AppointmentStatus;
  priority: Priority;
  notes?: string;
  createdAt: string;
  createdBy: string;
  history: AppointmentHistory[];
}

export interface AppointmentHistory {
  id: string;
  action: string;
  description: string;
  timestamp: string;
  actor: string;
}

// ─── Stats ────────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalToday: number;
  waiting: number;
  done: number;
  cancelled: number;
}
