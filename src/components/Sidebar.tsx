import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, Users, Stethoscope, Timer, BarChart2, Cross,
} from 'lucide-react';

const navItems = [
  { to: '/',            icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/appointments', icon: Calendar,        label: 'Appointments' },
  { to: '/patients',    icon: Users,            label: 'Patients' },
  { to: '/doctors',     icon: Stethoscope,      label: 'Doctors' },
  { to: '/time-slots',  icon: Timer,            label: 'Time Slots' },
  { to: '/reports',     icon: BarChart2,        label: 'Reports' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Cross size={16} color="#fff" strokeWidth={3} />
        </div>
        <span className="sidebar-logo-text">ClinicCare</span>
      </div>

      <div className="sidebar-divider" />

      {/* Nav */}
      <nav className="sidebar-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="sidebar-user">
        <div className="sidebar-user-avatar">NL</div>
        <div>
          <div className="sidebar-user-name">Nguyễn Thị Lan</div>
          <div className="sidebar-user-role">Receptionist</div>
        </div>
      </div>
    </aside>
  );
}
