import { BarChart2, TrendingUp, Users, CalendarCheck } from 'lucide-react';

const weeklyData = [
  { day: 'T2', total: 18, done: 14, cancelled: 2 },
  { day: 'T3', total: 22, done: 18, cancelled: 1 },
  { day: 'T4', total: 24, done: 12, cancelled: 4 },
  { day: 'T5', total: 20, done: 16, cancelled: 2 },
  { day: 'T6', total: 26, done: 20, cancelled: 3 },
  { day: 'T7', total: 10, done: 8,  cancelled: 1 },
  { day: 'CN', total: 6,  done: 5,  cancelled: 0 },
];

const maxTotal = Math.max(...weeklyData.map(d => d.total));

const monthlyStats = [
  { label: 'Tổng lịch hẹn', value: 312, icon: CalendarCheck, color: '#3B82F6', bg: '#EFF6FF' },
  { label: 'Đã khám xong',  value: 267, icon: TrendingUp,    color: '#10B981', bg: '#ECFDF5' },
  { label: 'Đã hủy',        value: 28,  icon: BarChart2,     color: '#EF4444', bg: '#FEF2F2' },
  { label: 'Bệnh nhân mới', value: 45,  icon: Users,         color: '#7C3AED', bg: '#F3E8FF' },
];

const doctorStats = [
  { name: 'BS. Trần Văn Minh',    specialty: 'Nội khoa',   total: 124, done: 110, rating: 4.9 },
  { name: 'BS. Lê Thị Phương',    specialty: 'Tim mạch',   total: 98,  done: 85,  rating: 4.7 },
  { name: 'BS. Nguyễn Hoàng Nam', specialty: 'Xương khớp', total: 76,  done: 68,  rating: 4.8 },
  { name: 'BS. Đỗ Văn Hải',       specialty: 'Nhi khoa',   total: 54,  done: 48,  rating: 4.6 },
];

export default function Reports() {
  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <div className="page-title">Báo Cáo & Thống Kê</div>
          <div className="page-subtitle">Tháng 4/2026 – Phòng khám ClinicCare</div>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary">Xuất Excel</button>
          <button className="btn btn-primary">
            <BarChart2 size={16} /> Tạo báo cáo
          </button>
        </div>
      </div>

      {/* Monthly stats */}
      <div className="stats-row">
        {monthlyStats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: s.bg }}>
              <s.icon size={22} color={s.color} />
            </div>
            <div>
              <div className="stat-num">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Weekly chart */}
        <div className="card" style={{ flex: 1 }}>
          <div className="card-header">
            <span className="card-title">Lịch Hẹn Theo Ngày (Tuần này)</span>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 160, padding: '0 8px' }}>
              {weeklyData.map(d => (
                <div key={d.day} className="chart-bar-col">
                  <span className="chart-bar-val">{d.total}</span>
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 2, flex: 1, justifyContent: 'flex-end' }}>
                    <div
                      className="chart-bar"
                      style={{
                        height: `${(d.done / maxTotal) * 120}px`,
                        background: '#10B981',
                      }}
                      title={`Đã khám: ${d.done}`}
                    />
                    <div
                      className="chart-bar"
                      style={{
                        height: `${(d.cancelled / maxTotal) * 120}px`,
                        background: '#EF4444',
                      }}
                      title={`Đã hủy: ${d.cancelled}`}
                    />
                  </div>
                  <span className="chart-bar-label">{d.day}</span>
                </div>
              ))}
            </div>
            {/* Legend */}
            <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
              {[
                { color: '#10B981', label: 'Đã khám xong' },
                { color: '#EF4444', label: 'Đã hủy' },
              ].map(l => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
                  <span style={{ fontSize: 12, color: '#666' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Doctor performance */}
        <div className="card" style={{ width: 380 }}>
          <div className="card-header">
            <span className="card-title">Hiệu Suất Bác Sĩ (Tháng 4)</span>
          </div>
          <div style={{ padding: '8px 0' }}>
            {doctorStats.map((d, idx) => (
              <div key={idx} style={{ padding: '12px 20px', borderBottom: idx < doctorStats.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{d.name}</div>
                    <div style={{ fontSize: 11, color: '#888' }}>{d.specialty}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{d.done}/{d.total}</div>
                    <div style={{ fontSize: 11, color: '#888' }}>⭐ {d.rating}</div>
                  </div>
                </div>
                {/* Progress bar */}
                <div style={{ height: 6, background: '#F3F4F6', borderRadius: 3, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(d.done / d.total) * 100}%`,
                      background: '#4A9FD8',
                      borderRadius: 3,
                      transition: 'width 0.3s',
                    }}
                  />
                </div>
                <div style={{ fontSize: 10, color: '#888', marginTop: 4 }}>
                  {Math.round((d.done / d.total) * 100)}% hoàn thành
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status breakdown */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Phân Bổ Trạng Thái Lịch Hẹn</span>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {[
              { label: 'Đặt lịch',    value: 17, pct: 5,  color: '#3B82F6', bg: '#EFF6FF' },
              { label: 'Đang chờ',    value: 28, pct: 9,  color: '#F59E0B', bg: '#FFFBEB' },
              { label: 'Đã khám xong', value: 267, pct: 86, color: '#10B981', bg: '#ECFDF5' },
              { label: 'Đã hủy',      value: 28, pct: 9,  color: '#EF4444', bg: '#FEF2F2' },
            ].map(s => (
              <div key={s.label} style={{ background: s.bg, borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: s.color, marginTop: 2 }}>{s.label}</div>
                <div style={{ height: 4, background: s.color + '33', borderRadius: 2, marginTop: 8 }}>
                  <div style={{ height: '100%', width: `${s.pct}%`, background: s.color, borderRadius: 2 }} />
                </div>
                <div style={{ fontSize: 10, color: s.color, marginTop: 4 }}>{s.pct}% tổng số</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
