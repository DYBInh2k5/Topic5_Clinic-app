import { useState } from 'react';
import { Plus, Search, Stethoscope, DoorOpen, Eye, Pencil, Star } from 'lucide-react';
import { doctors } from '../data/mockData';

export default function Doctors() {
  const [search, setSearch] = useState('');

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const stats = {
    total:  doctors.length,
    active: doctors.filter(d => d.isActive).length,
    monthAppts: doctors.reduce((s, d) => s + d.monthAppointments, 0),
    avgRating: (doctors.reduce((s, d) => s + d.rating, 0) / doctors.length).toFixed(1),
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <div className="page-title">Quản Lý Bác Sĩ</div>
          <div className="page-subtitle">Danh sách bác sĩ trong phòng khám</div>
        </div>
        <div className="page-actions">
          <div className="search-box">
            <Search size={15} color="#9CA3AF" />
            <input
              placeholder="Tìm kiếm bác sĩ..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary">
            <Plus size={16} /> Thêm Bác Sĩ
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#EFF6FF' }}>
            <Stethoscope size={22} color="#3B82F6" />
          </div>
          <div><div className="stat-num">{stats.total}</div><div className="stat-label">Tổng bác sĩ</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ECFDF5' }}>
            <Stethoscope size={22} color="#10B981" />
          </div>
          <div><div className="stat-num">{stats.active}</div><div className="stat-label">Đang hoạt động</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FFFBEB' }}>
            <Star size={22} color="#F59E0B" />
          </div>
          <div><div className="stat-num">{stats.monthAppts}</div><div className="stat-label">Lịch hẹn tháng này</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#F3E8FF' }}>
            <Star size={22} color="#7C3AED" />
          </div>
          <div><div className="stat-num">{stats.avgRating}</div><div className="stat-label">Đánh giá trung bình</div></div>
        </div>
      </div>

      {/* Doctor cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {filtered.map(doc => (
          <div key={doc.id} className="doctor-card">
            {/* Top banner */}
            <div
              className="doctor-card-top"
              style={{ background: doc.avatarColor + '55' }}
            >
              <div
                style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: doc.avatarColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 700, color: '#1A1A1A',
                }}
              >
                {doc.avatarInitials}
              </div>
              {/* Active dot */}
              <div
                className="doctor-active-dot"
                style={{ background: doc.isActive ? '#10B981' : '#D1D5DB' }}
              />
            </div>

            {/* Body */}
            <div className="doctor-card-body">
              <div style={{ fontWeight: 700, fontSize: 15 }}>{doc.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Stethoscope size={13} color="#4A9FD8" />
                <span style={{ fontSize: 12, color: '#4A9FD8', fontWeight: 500 }}>{doc.specialty}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <DoorOpen size={13} color="#888" />
                <span style={{ fontSize: 12, color: '#888' }}>{doc.room}</span>
              </div>

              {!doc.isActive && (
                <span className="status-badge" style={{ background: '#F3F4F6', color: '#9CA3AF', width: 'fit-content' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#9CA3AF', display: 'inline-block' }} />
                  Nghỉ phép hôm nay
                </span>
              )}

              <div style={{ height: 1, background: '#F3F4F6' }} />

              <div className="doctor-stats">
                <div className="doctor-stat">
                  <span className="doctor-stat-num" style={{ color: doc.isActive ? '#1A1A1A' : '#9CA3AF' }}>
                    {doc.todayAppointments}
                  </span>
                  <span className="doctor-stat-label">Ca hôm nay</span>
                </div>
                <div className="doctor-stat">
                  <span className="doctor-stat-num">{doc.monthAppointments}</span>
                  <span className="doctor-stat-label">Tháng này</span>
                </div>
                <div className="doctor-stat">
                  <span className="doctor-stat-num">{doc.rating}</span>
                  <span className="doctor-stat-label">Đánh giá</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="doctor-card-footer">
              <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                <Eye size={14} /> Xem lịch
              </button>
              <button
                className="btn btn-sm"
                style={{
                  flex: 1, justifyContent: 'center',
                  background: doc.isActive ? '#4A9FD8' : '#F7F8FA',
                  color: doc.isActive ? '#fff' : '#666',
                  border: doc.isActive ? 'none' : '1px solid #E5E7EB',
                }}
              >
                <Pencil size={14} /> Chỉnh sửa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
