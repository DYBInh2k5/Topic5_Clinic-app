import { statusConfig } from '../utils/statusHelpers';
import type { AppointmentStatus } from '../types';

interface Props {
  status: AppointmentStatus;
}

export default function StatusBadge({ status }: Props) {
  const cfg = statusConfig[status];
  return (
    <span
      className="status-badge"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      <span className="status-dot" style={{ background: cfg.dot }} />
      {cfg.label}
    </span>
  );
}
