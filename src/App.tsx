import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import AppointmentDetail from './pages/AppointmentDetail';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import TimeSlots from './pages/TimeSlots';
import Reports from './pages/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/"                      element={<Dashboard />} />
            <Route path="/appointments"          element={<Appointments />} />
            <Route path="/appointments/:id"      element={<AppointmentDetail />} />
            <Route path="/patients"              element={<Patients />} />
            <Route path="/doctors"               element={<Doctors />} />
            <Route path="/time-slots"            element={<TimeSlots />} />
            <Route path="/reports"               element={<Reports />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
