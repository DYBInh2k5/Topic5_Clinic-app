import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, DoorOpen } from 'lucide-react';
import { appointments, doctors, patients } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import Avatar from '../components/Avatar';
import { formatDate, priorityConfig } from '../utils/statusHelpers';
import type { AppointmentStatus } from '../types';
import NewAppointmentModal from './NewAppointmentModal';

type FilterStatus = 'all' | AppointmentStatus;

const filterOptions: { key: FilterStatus; label: string }[] = [
  { key: 'all',       label: 'Tất cả' },
  { key: 'booked',    label: 'Đặt lịch' },
  { key: 'waiting',   label: 'Đang chờ' },
  { key: 'done',      label: 'Đã khám' },
  { key: 'cancelled', label: 'Đã hủy' },
];

export default function Appointments() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = appointments.filter(a => {
    const patient = patients.find(p => p.id === a.patientId);
    const doctor  = doctors.find(d => d.id === a.doctorId);
    const matchStatus = filter === 'all' || a.status === filter;
    const matchSearch = !search ||
      patient?.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor?.name.toLowerCase().includes(search.toLowerCase()) ||
      a.code.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <div className="page-title">Danh Sách Lịch Hẹn</div>
          <div className="page-subtitle">Quản lý tất cả lịch hẹn khám bệnh</div>
        </div>
        <div className="page-actions">
          <div className="search-box">
            <Search size={15} color="#9CA3AF" />
            <input
              placeholder="Tìm bệnh nhân, bác sĩ..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={16} />
            Đặt Lịch Mới
          </button>
        </div>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <span className="card-title">
            Tất cả lịch hẹn
            <span style={{ background: '#EFF6FF', color: '#3B82F6', borderRadius: 9999, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>
              {filtered.length}
            </span>
          </span>
          <div className="filter-row">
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
                <th style={{ width: 140 }}>Mã lịch hẹn</th>
                <th style={{ width: 110 }}>Ngày / Giờ</th>
                <th style={{ width: 180 }}>Bác Sĩ / Phòng</th>
                <th>Bệnh Nhân</th>
                <th style={{ width: 150 }}>Lý Do Khám</th>
                <th style={{ width: 100 }}>Ưu tiên</th>
                <th style={{ width: 140 }}>Trạng Thái</th>
                <th style={{ width: 80 }}>Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(appt => {
                const doctor  = doctors.find(d => d.id === appt.doctorId);
                const patient = patients.find(p => p.id === appt.patientId);
                if (!doctor || !patient) return null;
                const pCfg = priorityConfig[appt.priority];
                return (
                  <tr key={appt.id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/appointments/${appt.id}`)}>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#666' }}>{appt.code}</span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{formatDate(appt.date)}</div>
                      <div style={{ fontSize: 11, color: '#888' }}>{appt.startTime} – {appt.endTime}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{doctor.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                        <DoorOpen size={11} color="#888" />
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
                    <td><span style={{ fontSize: 13, color: '#666' }}>{appt.reason}</span></td>
                    <td>
                      <span className="status-badge" style={{ background: pCfg.bg, color: pCfg.color }}>
                        {pCfg.label}
                      </span>
                    </td>
                    <td><StatusBadge status={appt.status} /></td>
                    <td>
                      <button className="btn btn-secondary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/appointments/${appt.id}`); }}>
                        Xem
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', color: '#888', padding: '32px 0' }}>
                    Không tìm thấy lịch hẹn nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && <NewAppointmentModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
