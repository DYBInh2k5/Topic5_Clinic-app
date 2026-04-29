import { useState } from 'react';
import { X, CalendarPlus, User, Phone, Calendar, Timer, Stethoscope, Check } from 'lucide-react';
import { doctors, patients, timeSlots } from '../data/mockData';
import type { Priority } from '../types';
import { priorityConfig } from '../utils/statusHelpers';

interface Props {
  onClose: () => void;
}

const TODAY = '2026-04-29';

export default function NewAppointmentModal({ onClose }: Props) {
  const [patientId, setPatientId] = useState('p1');
  const [doctorId, setDoctorId] = useState('d1');
  const [date, setDate] = useState(TODAY);
  const [slotId, setSlotId] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Priority>('normal');

  const selectedPatient = patients.find(p => p.id === patientId);
  const selectedDoctor  = doctors.find(d => d.id === doctorId);
  const availableSlots  = timeSlots.filter(s => s.doctorId === doctorId && s.date === date && s.status === 'available');

  function handleSubmit() {
    alert(`Đặt lịch thành công!\nBệnh nhân: ${selectedPatient?.name}\nBác sĩ: ${selectedDoctor?.name}`);
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CalendarPlus size={18} color="#4A9FD8" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Đặt Lịch Khám Mới</div>
              <div style={{ fontSize: 12, color: '#888' }}>Điền thông tin để tạo lịch hẹn</div>
            </div>
          </div>
          <button className="btn btn-secondary btn-icon btn-sm" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="modal-section-label">Thông tin bệnh nhân</div>

          <div className="form-row">
            <div className="input-group">
              <label className="input-label">Bệnh nhân *</label>
              <div className="input-field">
                <User size={15} color="#9CA3AF" />
                <select value={patientId} onChange={e => setPatientId(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13 }}>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Số điện thoại</label>
              <div className="input-field">
                <Phone size={15} color="#9CA3AF" />
                <input value={selectedPatient?.phone ?? ''} readOnly />
              </div>
            </div>
          </div>

          <div className="modal-divider" />
          <div className="modal-section-label">Thông tin lịch hẹn</div>

          <div className="form-row">
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label className="input-label">Bác sĩ *</label>
              <div className="input-field active">
                <Stethoscope size={15} color="#4A9FD8" />
                <select value={doctorId} onChange={e => setDoctorId(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: '#4A9FD8', fontWeight: 500 }}>
                  {doctors.filter(d => d.isActive).map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label className="input-label">Ngày khám *</label>
              <div className="input-field">
                <Calendar size={15} color="#9CA3AF" />
                <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Khung giờ *</label>
              <div className="input-field">
                <Timer size={15} color="#9CA3AF" />
                <select value={slotId} onChange={e => setSlotId(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13 }}>
                  <option value="">-- Chọn khung giờ --</option>
                  {availableSlots.map(s => (
                    <option key={s.id} value={s.id}>{s.startTime} – {s.endTime}</option>
                  ))}
                  {/* fallback demo slots */}
                  <option value="demo1">08:00 – 08:30</option>
                  <option value="demo2">09:00 – 09:30</option>
                  <option value="demo3">10:00 – 10:30</option>
                </select>
              </div>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Lý do khám *</label>
            <div className="input-field">
              <select value={reason} onChange={e => setReason(e.target.value)} style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13 }}>
                <option value="">-- Chọn lý do --</option>
                <option>Khám tổng quát</option>
                <option>Tim mạch</option>
                <option>Nội tiết</option>
                <option>Xương khớp</option>
                <option>Da liễu</option>
                <option>Nhi khoa</option>
                <option>Khác</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Ghi chú thêm</label>
            <textarea
              className="textarea-field"
              placeholder="Nhập ghi chú về bệnh nhân..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div className="modal-divider" />

          {/* Priority */}
          <div className="priority-row">
            <span style={{ fontSize: 12, fontWeight: 600 }}>Mức độ ưu tiên:</span>
            {(['normal', 'urgent', 'critical'] as Priority[]).map(p => {
              const cfg = priorityConfig[p];
              const isActive = priority === p;
              return (
                <button
                  key={p}
                  className="priority-chip"
                  onClick={() => setPriority(p)}
                  style={{
                    background: isActive ? cfg.bg : '#F7F8FA',
                    color: isActive ? cfg.color : '#666',
                    borderColor: isActive ? cfg.color : '#E5E7EB',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, display: 'inline-block' }} />
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Hủy bỏ</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <Check size={16} />
            Xác nhận đặt lịch
          </button>
        </div>
      </div>
    </div>
  );
}
