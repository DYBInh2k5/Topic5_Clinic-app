# 🏥 Clinic App – Ứng Dụng Quản Lý Phòng Khám

Ứng dụng quản lý phòng khám hiện đại được xây dựng với **React + TypeScript + Vite**.

![Dashboard Preview](https://via.placeholder.com/800x400/4A9FD8/FFFFFF?text=Clinic+Dashboard)

## ✨ Tính Năng

### 📊 Dashboard
- Hiển thị lịch khám hôm nay với đầy đủ thông tin
- Thống kê tổng quan: tổng lịch, đang chờ, đã khám, đã hủy
- Danh sách bác sĩ trực hôm nay
- Tổng quan khung giờ với màu sắc phân biệt trạng thái

### 📅 Quản Lý Lịch Hẹn
- Danh sách tất cả lịch hẹn với filter theo trạng thái
- Tìm kiếm theo tên bệnh nhân, bác sĩ, mã lịch hẹn
- Chi tiết lịch hẹn với timeline hoạt động
- Modal đặt lịch mới với chọn mức độ ưu tiên
- Ghi chú lâm sàng và cảnh báo dị ứng

### 👨‍⚕️ Quản Lý Bác Sĩ
- Hiển thị dạng card grid với avatar màu
- Thống kê số ca hôm nay, tháng này, đánh giá
- Trạng thái hoạt động (active/nghỉ phép)
- Thông tin chuyên khoa và phòng khám

### 🧑‍🤝‍🧑 Quản Lý Bệnh Nhân
- Danh sách bệnh nhân với thông tin đầy đủ
- Tìm kiếm theo tên, số điện thoại
- Hiển thị tuổi, giới tính, lần khám cuối
- Cảnh báo dị ứng thuốc

### ⏰ Quản Lý Khung Giờ
- Calendar grid theo tuần (7 ngày)
- Điều hướng tuần trước/sau
- Màu sắc phân biệt trạng thái slot
- Filter theo bác sĩ
- Hiển thị tên bệnh nhân trong slot đã đặt

### 📈 Báo Cáo & Thống Kê
- Biểu đồ lịch hẹn theo ngày trong tuần
- Thống kê tháng: tổng lịch, đã khám, đã hủy, bệnh nhân mới
- Hiệu suất bác sĩ với progress bar
- Phân bổ trạng thái lịch hẹn

## 🎨 Trạng Thái & Màu Sắc

| Trạng thái | Màu | Ý nghĩa |
|------------|-----|---------|
| 🔵 Đặt lịch | Blue (#3B82F6) | Lịch đã được đặt, chưa đến giờ |
| 🟡 Đang chờ | Yellow (#F59E0B) | Bệnh nhân đã check-in, đang chờ khám |
| 🟢 Đã khám xong | Green (#10B981) | Bác sĩ đã khám xong |
| 🔴 Đã hủy | Red (#EF4444) | Lịch hẹn bị hủy |
| ⚪ Trống | Gray (#9CA3AF) | Slot còn trống |

## 🚀 Cài Đặt & Chạy

### Yêu cầu
- Node.js >= 18
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm run dev
```

App sẽ chạy tại: **http://localhost:5173**

### Build production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 📁 Cấu Trúc Project

```
src/
├── types/
│   └── index.ts              # TypeScript types & interfaces
├── data/
│   └── mockData.ts           # Mock data (doctors, patients, appointments, slots)
├── utils/
│   └── statusHelpers.ts      # Status configs, format helpers
├── components/
│   ├── Sidebar.tsx           # Navigation sidebar
│   ├── StatusBadge.tsx       # Status badge component
│   └── Avatar.tsx            # Avatar component
└── pages/
    ├── Dashboard.tsx         # Dashboard page
    ├── Appointments.tsx      # Appointments list
    ├── AppointmentDetail.tsx # Appointment detail
    ├── NewAppointmentModal.tsx # New appointment modal
    ├── Doctors.tsx           # Doctors management
    ├── TimeSlots.tsx         # Time slots calendar
    ├── Patients.tsx          # Patients list
    └── Reports.tsx           # Reports & analytics
```

## 🛠️ Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Styling:** Custom CSS (no framework)
- **Date Utils:** date-fns

## 📊 Data Structure

### Doctor
```typescript
{
  id: string;
  name: string;
  specialty: string;
  room: string;
  isActive: boolean;
  todayAppointments: number;
  monthAppointments: number;
  rating: number;
}
```

### Patient
```typescript
{
  id: string;
  name: string;
  phone: string;
  dob: string;
  gender: 'male' | 'female' | 'other';
  allergies?: string[];
  notes?: string;
}
```

### Appointment
```typescript
{
  id: string;
  code: string;
  patientId: string;
  doctorId: string;
  slotId: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  status: 'booked' | 'waiting' | 'done' | 'cancelled';
  priority: 'normal' | 'urgent' | 'critical';
  notes?: string;
  history: AppointmentHistory[];
}
```

### TimeSlot
```typescript
{
  id: string;
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  status: 'available' | 'booked' | 'waiting' | 'done' | 'cancelled' | 'off';
  appointmentId?: string;
}
```

## 🎯 Roadmap

- [ ] Backend API integration
- [ ] Authentication & Authorization
- [ ] Real-time updates với WebSocket
- [ ] Export báo cáo Excel/PDF
- [ ] SMS/Email notifications
- [ ] Mobile responsive
- [ ] Dark mode
- [ ] Multi-language support

## 👥 Vai Trò Người Dùng

- **Receptionist (Tiếp nhận viên):** Quản lý lịch hẹn, bệnh nhân
- **Doctor (Bác sĩ):** Xem lịch của mình, cập nhật trạng thái khám
- **Patient (Bệnh nhân):** Xem lịch hẹn của mình (future)

## 📝 License

MIT

## 👨‍💻 Author

**DYBInh2k5**
- GitHub: [@DYBInh2k5](https://github.com/DYBInh2k5)

---

Made with ❤️ for better healthcare management
