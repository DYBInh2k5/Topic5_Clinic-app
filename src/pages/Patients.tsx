import { useState } from 'react';
import { Plus, Search, Phone, Calendar } from 'lucide-react';
import { patients, appointments } from '../data/mockData';
import Avatar from '../components/Avatar';
import { formatDate, calcAge, genderLabel } from '../utils/statusHelpers';

export default function Patients() {
  const [search, setSearch] = useState('');

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <div className="page-title">Danh Sách Bệnh Nhân</div>
          <div className="page-subtitle">Quản lý thông tin bệnh nhân</div>
        </div>
        <div className="page-actions">
          <div className="search-box">
            <Search size={15} color="#9CA3AF" />
            <input
              placeholder="Tìm tên, số điện thoại..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary">
            <Plus size={16} /> Thêm Bệnh Nhân
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#EFF6FF' }}>
            <Search size={22} color="#3B82F6" />
          </div>
          <div><div className="stat-num">{patients.length}</div><div className="stat-label">Tổng bệnh nhân</div></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#ECFDF5' }}>
            <Calendar size={22} color="#10B981" />
          </div>
          <div>
            <div className="stat-num">{patients.filter(p => p.lastVisit === '2026-04-29').length}</div>
            <div className="stat-label">Khám hôm nay</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FFFBEB' }}>
            <Phone size={22} color="#F59E0B" />
          </div>
          <div>
            <div className="stat-num">{appointments.length}</div>
            <div className="stat-label">Tổng lịch hẹn</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="card-header">
          <span className="card-title">
            Bệnh nhân
            <span style={{ background: '#EFF6FF', color: '#3B82F6', borderRadius: 9999, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>
              {filtered.length}
            </span>
          </span>
        </div>
        <div className="table-wrap" style={{ flex: 1, overflow: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Bệnh Nhân</th>
                <th style={{ width: 140 }}>Số Điện Thoại</th>
                <th style={{ width: 100 }}>Tuổi / GT</th>
                <th style={{ width: 130 }}>Ngày Sinh</th>
                <th style={{ width: 130 }}>Lần Khám Cuối</th>
                <th style={{ width: 100 }}>Tổng Lần Khám</th>
                <th style={{ width: 160 }}>Dị Ứng</th>
                <th style={{ width: 80 }}>Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="patient-row-info">
                      <Avatar initials={p.avatarInitials} color={p.avatarColor} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                        <div className="patient-meta">ID: {p.id.toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Phone size={12} color="#9CA3AF" />
                      <span style={{ fontSize: 13 }}>{p.phone}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: 13 }}>{calcAge(p.dob)} tuổi</span>
                    <div style={{ fontSize: 11, color: '#888' }}>{genderLabel(p.gender)}</div>
                  </td>
                  <td><span style={{ fontSize: 13 }}>{formatDate(p.dob)}</span></td>
                  <td>
                    {p.lastVisit
                      ? <span style={{ fontSize: 13 }}>{formatDate(p.lastVisit)}</span>
                      : <span style={{ fontSize: 13, color: '#9CA3AF' }}>—</span>
                    }
                  </td>
                  <td>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{p.totalVisits}</span>
                    <span style={{ fontSize: 11, color: '#888' }}> lần</span>
                  </td>
                  <td>
                    {p.allergies && p.allergies.length > 0 ? (
                      <span className="status-badge" style={{ background: '#FFFBEB', color: '#F59E0B' }}>
                        ⚠ {p.allergies.join(', ')}
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: '#9CA3AF' }}>Không có</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm">Xem</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
