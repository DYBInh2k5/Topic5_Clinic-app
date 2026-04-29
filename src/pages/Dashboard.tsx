import { useState } from 'react';
import {
  CalendarCheck, Hourglass, CheckCircle, XCircle, Plus, Calendar,
  DoorOpen, MoreHorizontal,
} from 'lucide-react';
import { appointments, doctors, patients, timeSlots } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import Avatar from '../components/Avatar';
import { formatDate, slotStatusConfig } from '../utils/statusHelpers';
import type { AppointmentStatus } from '../types';
import NewAppointmentModal from './NewAppointmentModal';

const TODAY = '2026-04-29';

type FilterStatus = 'all' | AppointmentStatus;

const filterOptions: { key: FilterStatus; label: string }[] = [
  { key: 'all',       label: 'Tất cả' },
  { key: 'booked',    label: 'Đặt lịch' },
  { key: 'waiting',   label: 'Đang chờ' },
  { key: 'done',      label: 'Đã khám' },
  { key: 'cancelled', label: 'Đã hủy' },
];

export default function Dashboard() {
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [showModal, setShowModal] = useState(false);

  const todayAppts = appointments.filter(a => a.date === TODAY);
  const filtered = filter === 'all' ? todayAppts : todayAppts.filter(a => a.status === filter);

  const stats = {
    total:     todayAppts.length,
    waiting:   todayAppts.filter(a => a.status === 'waiting').length,
    done:      todayAppts.filter(a => a.status === 'done').length,
    cancelled: todayAppts.filter(a => a.status === 'cancelled').length,
  };

  const todaySlots = timeSlots.filter(s => s.date === TODAY);

  return (
    <div className="page-content">
      {/* Header */}
      <div className="page-header">
        <div>
          <div className="page-title">Lịch Khám Hôm Nay</div>
          <div className="page-subtitle">Thứ Tư, 29 tháng 4 năm 2026</div>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary">
            <Calendar size={15} />
            {formatDate(TODAY)}
          </button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            Đặt Lịch Mới
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#EFF6FF' }}>
            <CalendarCheck size={22} color="#3B82F6" />
          </div>
          <div>
            <div className="stat-num">{stats.total}</div>
            <div className="stat-label">Tổng lịch hôm nay</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FFFBEB' }}>
            <Hourglass size={22} color="#F59E0B" />
          </div>
          <div>
            <div className="stat-num">{stats.waiting}</div>
            <div className="stat-label">Đang chờ khám</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ECFDF5' }}>
            <CheckCircle size={22} color="#10B981" />
          </div>
          <div>
            <div className="stat-num">{stats.done}</div>
            <div className="stat-label">Đã khám xong</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FEF2F2' }}>
            <XCircle size={22} color="#EF4444" />
          </div>
          <div>
            <div className="stat-num">{stats.cancelled}</div>
            <div className="stat-label">Đã hủy lịch</div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Appointment table */}
        <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div className="card-header">
            <span className="card-title">Lịch Khám Theo Bác Sĩ</span>
            <div className="filter-row">
              <span style={{ fontSize: 12, color: '#666' }}>Lọc:</span>
              {filterOptions.map(opt => (
                <button
                  key={opt.key}
                  className={`filter-chip${filter === opt.key ? ' active' : ''}`}
                  onClick={() => setFilter(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="table-wrap" style={{ flex: 1, overflow: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th style={{ width: 110 }}>Thời Gian</th>
                  <th style={{ width: 180 }}>Bác Sĩ / Phòng</th>
                  <th>Bệnh Nhân</th>
                  <th style={{ width: 160 }}>Lý Do Khám</th>
                  <th style={{ width: 140 }}>Trạng Thái</th>
                  <th style={{ width: 80 }}>Thao Tác</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(appt => {
                  const doctor = doctors.find(d => d.id === appt.doctorId);
                  const patient = patients.find(p => p.id === appt.patientId);
                  if (!doctor || !patient) return null;
                  return (
                    <tr key={appt.id}>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{appt.startTime}</div>
                        <div style={{ fontSize: 11, color: '#888' }}>
                          {appt.endTime} ({Math.round((new Date(`2000-01-01T${appt.endTime}`).getTime() - new Date(`2000-01-01T${appt.startTime}`).getTime()) / 60000)} phút)
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{doctor.name}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                          <DoorOpen size={12} color="#888" />
                          <span style={{ fontSize: 11, color: '#888' }}>{doctor.room}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Avatar initials={patient.avatarInitials} color={patient.avatarColor} />
                          <div>
                            <div style={{ fontWeight: 500, fontSize: 13 }}>{patient.name}</div>
                            <div style={{ fontSize: 11, color: '#888' }}>
                              {new Date().getFullYear() - new Date(patient.dob).getFullYear()} tuổi •{' '}
                              {patient.gender === 'male' ? 'Nam' : 'Nữ'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontSize: 13, color: '#666' }}>{appt.reason}</span>
                      </td>
                      <td>
                        <StatusBadge status={appt.status} />
                      </td>
                      <td>
                        <button className="btn btn-secondary btn-sm btn-icon">
                          <MoreHorizontal size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', color: '#888', padding: '32px 0' }}>
                      Không có lịch hẹn nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right panel */}
        <div style={{ width: 300, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Doctors on duty */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Bác Sĩ Trực Hôm Nay</span>
              <span
                className="status-badge"
                style={{ background: '#4A9FD8', color: '#fff', fontSize: 12 }}
              >
                {doctors.filter(d => d.isActive).length}
              </span>
            </div>
            <div style={{ padding: '8px 0' }}>
              {doctors.filter(d => d.isActive).map(doc => (
                <div
                  key={doc.id}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px' }}
                >
                  <Avatar initials={doc.avatarInitials} color={doc.avatarColor} size="lg" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{doc.name}</div>
                    <div style={{ fontSize: 11, color: '#888' }}>{doc.specialty} • {doc.room}</div>
                  </div>
                  <span
                    className="status-badge"
                    style={{ background: '#ECFDF5', color: '#10B981', fontSize: 11 }}
                  >
                    {doc.todayAppointments} ca
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Slot summary */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Khung Giờ Hôm Nay</span>
              <span style={{ fontSize: 12, color: '#888' }}>{formatDate(TODAY)}</span>
            </div>
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {/* Slot grid 3 cols */}
              {[0, 1, 2].map(rowIdx => (
                <div key={rowIdx} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
                  {todaySlots.slice(rowIdx * 3, rowIdx * 3 + 3).map(slot => {
                    const cfg = slotStatusConfig[slot.status];
                    return (
                      <div
                        key={slot.id}
                        style={{
                          background: cfg.bg, border: `1px solid ${cfg.border}`,
                          borderRadius: 8, padding: '6px 8px',
                        }}
                      >
                        <div style={{ fontSize: 11, fontWeight: 700, color: cfg.color }}>{slot.startTime}</div>
                        <div style={{ fontSize: 10, color: cfg.color }}>{cfg.label}</div>
                      </div>
                    );
                  })}
                </div>
              ))}
              {/* Legend */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                {(['done','waiting','booked','cancelled','available'] as const).map(s => {
                  const cfg = slotStatusConfig[s];
                  return (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.color }} />
                      <span style={{ fontSize: 10, color: '#666' }}>{cfg.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && <NewAppointmentModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
