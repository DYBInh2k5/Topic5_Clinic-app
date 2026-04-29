import type { AppointmentStatus, SlotStatus, Priority } from '../types';

// ─── Appointment Status ───────────────────────────────────────────────────────

export const statusConfig: Record<
  AppointmentStatus,
  { label: string; color: string; bg: string; dot: string }
> = {
  booked: {
    label: 'Đặt lịch',
    color: '#3B82F6',
    bg: '#EFF6FF',
    dot: '#3B82F6',
  },
  waiting: {
    label: 'Đang chờ',
    color: '#F59E0B',
    bg: '#FFFBEB',
    dot: '#F59E0B',
  },
  done: {
    label: 'Đã khám xong',
    color: '#10B981',
    bg: '#ECFDF5',
    dot: '#10B981',
  },
  cancelled: {
    label: 'Đã hủy',
    color: '#EF4444',
    bg: '#FEF2F2',
    dot: '#EF4444',
  },
};

export const slotStatusConfig: Record<
  SlotStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  available: { label: 'Trống', color: '#9CA3AF', bg: '#F9FAFB', border: '#E5E7EB' },
  booked:    { label: 'Đặt lịch', color: '#3B82F6', bg: '#EFF6FF', border: '#BFDBFE' },
  waiting:   { label: 'Đang chờ', color: '#F59E0B', bg: '#FFFBEB', border: '#FDE68A' },
  done:      { label: 'Đã khám', color: '#10B981', bg: '#ECFDF5', border: '#A7F3D0' },
  cancelled: { label: 'Đã hủy', color: '#EF4444', bg: '#FEF2F2', border: '#FECACA' },
  off:       { label: 'Nghỉ', color: '#D1D5DB', bg: '#F3F4F6', border: '#E5E7EB' },
};

export const priorityConfig: Record<
  Priority,
  { label: string; color: string; bg: string }
> = {
  normal:   { label: 'Bình thường', color: '#10B981', bg: '#ECFDF5' },
  urgent:   { label: 'Khẩn cấp',   color: '#F59E0B', bg: '#FFFBEB' },
  critical: { label: 'Nguy cấp',   color: '#EF4444', bg: '#FEF2F2' },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function formatDateTime(isoStr: string): string {
  const dt = new Date(isoStr);
  const d = String(dt.getDate()).padStart(2, '0');
  const mo = String(dt.getMonth() + 1).padStart(2, '0');
  const y = dt.getFullYear();
  const h = String(dt.getHours()).padStart(2, '0');
  const mi = String(dt.getMinutes()).padStart(2, '0');
  return `${d}/${mo}/${y} – ${h}:${mi}`;
}

export function calcAge(dob: string): number {
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

export function genderLabel(g: string): string {
  return g === 'male' ? 'Nam' : g === 'female' ? 'Nữ' : 'Khác';
}
