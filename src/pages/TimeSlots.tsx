import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar } from 'lucide-react';
import { doctors, timeSlots, appointments, patients } from '../data/mockData';
import { slotStatusConfig } from '../utils/statusHelpers';

// Week days relative to a base date
const BASE_DATE = new Date('2026-04-28'); // Monday

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toISO(date: Date): string {
  return date.toISOString().split('T')[0];
}

function formatShort(date: Date): string {
  return `${String(date.getDate()).padStart(2,'0')}/${String(date.getMonth()+1).padStart(2,'0')}`;
}

const DAY_LABELS = ['T2','T3','T4','T5','T6','T7','CN'];
const TIME_ROWS  = ['08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30'];
const TODAY_ISO  = '2026-04-29';

export default function TimeSlots() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [doctorId, setDoctorId] = useState('d1');

  const weekStart = addDays(BASE_DATE, weekOffset * 7);
  const weekDays  = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const weekLabel = `${formatShort(weekDays[0])} – ${formatShort(weekDays[6])}/${weekDays[6].getFullYear()}`;

  function getSlot(date: string, time: string) {
    return timeSlots.find(s => s.doctorId === doctorId && s.date === date && s.startTime === time);
  }

  function getPatientName(slotId: string): string {
    const appt = appointments.find(a => a.slotId === slotId);
    if (!appt) return '';
    const p = patients.find(p => p.id === appt.patientId);
    return p?.name ?? '';
  }

  const isWeekend = (idx: number) => idx >= 5;

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <div className="page-title">Quản Lý Khung Giờ</div>
          <div className="page-subtitle">Thiết lập slot thời gian cho từng bác sĩ</div>
        </div>
        <div className="page-actions">
          {/* Doctor filter */}
          <div className="input-field" style={{ width: 220 }}>
            <select
              value={doctorId}
              onChange={e => setDoctorId(e.target.value)}
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 13 }}
            >
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary">
            <Plus size={16} /> Thêm Khung Giờ
          </button>
        </div>
      </div>

      {/* Week nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button className="btn btn-secondary btn-icon btn-sm" onClick={() => setWeekOffset(o => o - 1)}>
          <ChevronLeft size={16} />
        </button>
        <span style={{ fontWeight: 600, fontSize: 14, minWidth: 160, textAlign: 'center' }}>{weekLabel}</span>
        <button className="btn btn-secondary btn-icon btn-sm" onClick={() => setWeekOffset(o => o + 1)}>
          <ChevronRight size={16} />
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => setWeekOffset(0)}>
          <Calendar size={14} /> Hôm nay
        </button>
      </div>

      {/* Grid */}
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="slot-grid-wrap">
          <table className="slot-table">
            <thead>
              <tr>
                <th style={{ width: 100, background: '#FAFAFA', borderBottom: '1px solid #E5E7EB', padding: '0 16px', textAlign: 'left' }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#666' }}>Giờ</span>
                </th>
                {weekDays.map((day, idx) => {
                  const iso = toISO(day);
                  const isToday = iso === TODAY_ISO;
                  return (
                    <th
                      key={idx}
                      style={{
                        borderLeft: '1px solid #F3F4F6',
                        borderBottom: '1px solid #E5E7EB',
                        background: isToday ? '#EFF6FF' : isWeekend(idx) ? '#FAFAFA' : '#fff',
                      }}
                    >
                      <div className={`slot-header-cell${isToday ? ' slot-header-today' : ''}`}>
                        <span className="slot-header-day" style={{ color: isWeekend(idx) && !isToday ? '#9CA3AF' : undefined }}>
                          {DAY_LABELS[idx]}
                        </span>
                        <span className="slot-header-date" style={{ color: isWeekend(idx) && !isToday ? '#9CA3AF' : undefined }}>
                          {formatShort(day)}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {TIME_ROWS.map(time => (
                <tr key={time}>
                  <td style={{ fontSize: 12, fontWeight: 600, color: '#9CA3AF' }}>{time}</td>
                  {weekDays.map((day, idx) => {
                    const iso = toISO(day);
                    const slot = getSlot(iso, time);
                    const isToday = iso === TODAY_ISO;
                    const off = isWeekend(idx);

                    if (off && !slot) {
                      return (
                        <td key={idx} style={{ background: isToday ? '#F5F9FF' : '#FAFAFA', borderLeft: '1px solid #F3F4F6' }}>
                          <div className="slot-off" />
                        </td>
                      );
                    }

                    if (!slot) {
                      return (
                        <td key={idx} style={{ background: isToday ? '#F5F9FF' : undefined, borderLeft: '1px solid #F3F4F6' }}>
                          <div className="slot-empty">
                            <Plus size={12} color="#D1D5DB" />
                          </div>
                        </td>
                      );
                    }

                    const cfg = slotStatusConfig[slot.status];
                    const patientName = slot.appointmentId ? getPatientName(slot.id) : '';

                    return (
                      <td key={idx} style={{ background: isToday ? '#F5F9FF' : undefined, borderLeft: '1px solid #F3F4F6' }}>
                        <div
                          className="slot-cell"
                          style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}
                        >
                          <span className="slot-cell-time" style={{ color: cfg.color }}>
                            {slot.startTime}–{slot.endTime}
                          </span>
                          {patientName && (
                            <span className="slot-cell-patient" style={{ color: cfg.color }}>
                              {patientName}
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div style={{ padding: '10px 16px', borderTop: '1px solid #F3F4F6', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {(['done','waiting','booked','cancelled','available'] as const).map(s => {
            const cfg = slotStatusConfig[s];
            return (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: cfg.bg, border: `1px solid ${cfg.border}` }} />
                <span style={{ fontSize: 11, color: '#666' }}>{cfg.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
