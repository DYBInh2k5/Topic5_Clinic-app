import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ChevronRight, Pencil, CircleX, Check,
  Calendar, Timer, DoorOpen, User, CalendarCheck, Activity,
  FileText, TriangleAlert, Plus,
} from 'lucide-react';
import { appointments, doctors, patients } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import Avatar from '../components/Avatar';
import { formatDate, formatDateTime, calcAge, genderLabel, priorityConfig } from '../utils/statusHelpers';

export default function AppointmentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const appt    = appointments.find(a => a.id === id);
  const doctor  = appt ? doctors.find(d => d.id === appt.doctorId) : null;
  const patient = appt ? patients.find(p => p.id === appt.patientId) : null;

  if (!appt || !doctor || !patient) {
    return (
      <div className="page-content" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#888' }}>Không tìm thấy lịch hẹn</div>
        <button className="btn btn-secondary" onClick={() => navigate('/appointments')}>Quay lại</button>
      </div>
    );
  }

  const pCfg = priorityConfig[appt.priority];

  return (
    <div className="page-content">
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={15} /> Quay lại
        </button>
        <div className="breadcrumb">
          <span className="breadcrumb-item">Dashboard</span>
          <ChevronRight size={14} className="breadcrumb-sep" color="#D1D5DB" />
          <span className="breadcrumb-item" style={{ cursor: 'pointer' }} onClick={() => navigate('/appointments')}>Lịch hẹn</span>
          <ChevronRight size={14} className="breadcrumb-sep" color="#D1D5DB" />
          <span className="breadcrumb-item current">Chi tiết {appt.code}</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm"><Pencil size={14} /> Chỉnh sửa</button>
          <button className="btn btn-danger btn-sm"><CircleX size={14} /> Hủy lịch</button>
          <button className="btn btn-primary btn-sm"><Check size={14} /> Xác nhận đã khám</button>
        </div>
      </div>

      {/* Header card */}
      <div className="detail-header">
        <div className="detail-header-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>{appt.code}</span>
            <StatusBadge status={appt.status} />
          </div>
          <div className="detail-patient-name">{patient.name}</div>
          <div className="detail-meta-row">
            <div className="detail-meta-item"><Calendar size={14} />{formatDate(appt.date)}</div>
            <div className="detail-meta-item"><Timer size={14} />{appt.startTime} – {appt.endTime}</div>
            <div className="detail-meta-item"><DoorOpen size={14} />{appt.room}</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Avatar initials={patient.avatarInitials} color={patient.avatarColor} size="xl" />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
            {calcAge(patient.dob)} tuổi • {genderLabel(patient.gender)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Left col */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Patient info */}
          <div className="card">
            <div className="card-header">
              <span className="card-title"><User size={16} color="#4A9FD8" />Thông Tin Bệnh Nhân</span>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-field">
                  <span className="info-field-label">Họ và tên</span>
                  <span className="info-field-value">{patient.name}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Ngày sinh</span>
                  <span className="info-field-value">{formatDate(patient.dob)}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Số điện thoại</span>
                  <span className="info-field-value">{patient.phone}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Giới tính</span>
                  <span className="info-field-value">{genderLabel(patient.gender)}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Mã bệnh nhân</span>
                  <span className="info-field-value">{patient.id.toUpperCase()}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Lần khám trước</span>
                  <span className="info-field-value">{patient.lastVisit ? formatDate(patient.lastVisit) : '—'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment info */}
          <div className="card">
            <div className="card-header">
              <span className="card-title"><CalendarCheck size={16} color="#4A9FD8" />Thông Tin Lịch Hẹn</span>
            </div>
            <div className="card-body">
              <div className="info-grid">
                <div className="info-field">
                  <span className="info-field-label">Bác sĩ phụ trách</span>
                  <span className="info-field-value">{doctor.name}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Chuyên khoa</span>
                  <span className="info-field-value">{doctor.specialty}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Ngày khám</span>
                  <span className="info-field-value">{formatDate(appt.date)}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Khung giờ</span>
                  <span className="info-field-value">{appt.startTime} – {appt.endTime}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Lý do khám</span>
                  <span className="info-field-value">{appt.reason}</span>
                </div>
                <div className="info-field">
                  <span className="info-field-label">Mức độ ưu tiên</span>
                  <span className="status-badge" style={{ background: pCfg.bg, color: pCfg.color, width: 'fit-content' }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: pCfg.color, display: 'inline-block' }} />
                    {pCfg.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right col */}
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Timeline */}
          <div className="card">
            <div className="card-header">
              <span className="card-title"><Activity size={16} color="#4A9FD8" />Lịch Sử Hoạt Động</span>
            </div>
            <div className="card-body">
              <div className="timeline">
                {appt.history.map((h, idx) => (
                  <div key={h.id} className="timeline-item">
                    <div className="timeline-dot-col">
                      <div
                        className="timeline-dot"
                        style={{ background: idx === appt.history.length - 1 ? '#D1D5DB' : '#10B981' }}
                      />
                      {idx < appt.history.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-title">{h.action}</div>
                      <div className="timeline-sub">{h.description}</div>
                      <div className="timeline-time">{formatDateTime(h.timestamp)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="card">
            <div className="card-header">
              <span className="card-title"><FileText size={16} color="#4A9FD8" />Ghi Chú Lâm Sàng</span>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {appt.notes ? (
                <p style={{ fontSize: 13, color: '#666', lineHeight: 1.6 }}>{appt.notes}</p>
              ) : (
                <p style={{ fontSize: 13, color: '#9CA3AF', fontStyle: 'italic' }}>Chưa có ghi chú</p>
              )}
              {patient.allergies && patient.allergies.length > 0 && (
                <>
                  <div style={{ height: 1, background: '#F3F4F6' }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <TriangleAlert size={14} color="#F59E0B" />
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#F59E0B' }}>
                      Dị ứng: {patient.allergies.join(', ')}
                    </span>
                  </div>
                </>
              )}
              <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                <Plus size={14} /> Thêm ghi chú
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
