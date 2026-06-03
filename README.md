# School Management System - Vue.js

A comprehensive School Management System built with Vue.js 3, Bootstrap 5, and modern web technologies. This system provides complete management solutions for schools including student management, teacher management, attendance, exams, fees, and more.

## Features

### 1. **Authentication & Authorization**
- Multi-role login system (Admin, Teacher, Student, Parent, Accountant, Receptionist)
- Role-based access control
- Secure session management
- Change password functionality

### 2. **Student Management**
- Add, edit, and delete students
- Student profile management
- Class assignment
- Student status tracking
- Search and filter capabilities

### 3. **Teacher Management**
- Add, edit, and delete teacher records
- Subject assignment
- Experience tracking
- Qualification management

### 4. **Class & Section Management**
- Create and manage classes
- Section management
- Class teacher assignment
- Student strength tracking

### 5. **Subject Management**
- Add and manage subjects
- Assign subjects to classes
- Assign teachers to subjects
- Subject type management (Main/Optional)

### 6. **Attendance Management**
- Daily attendance marking
- Monthly attendance reports
- Attendance percentage calculation
- Status tracking (Present/Absent/Late/Leave)

### 7. **Exam & Results**
- Create exams with dates and schedules
- Mark sheet entry system
- Grade calculation
- Result card generation
- Pass/fail status tracking

### 8. **Fee Management**
- Fee type creation
- Invoice generation
- Payment tracking
- Receipt generation
- Due fee reports
- Collection statistics

### 9. **Notice Board**
- Create and post announcements
- Target specific audiences
- Importance marking
- Notice archiving

### 10. **Homework Management**
- Assign homework to students
- Due date tracking
- Subject-wise assignment
- Submission tracking

### 11. **Library Management**
- Book inventory management
- Issue/return tracking
- Availability status
- ISBN management

### 12. **Transport Management**
- Vehicle tracking
- Route management
- Driver information
- Transport fee management

### 13. **Reports & Analytics**
- Dashboard with key metrics
- Fee collection reports
- Attendance reports
- Student statistics
- Teacher information

## Demo Credentials

Use these credentials to test different user roles:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | admin123 |
| Teacher | teacher@school.com | teacher123 |
| Student | student@school.com | student123 |
| Parent | parent@school.com | parent123 |
| Accountant | accountant@school.com | accountant123 |
| Receptionist | receptionist@school.com | receptionist123 |

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Setup Instructions

1. **Extract the project:**
   ```bash
   unzip school-management-system.zip
   cd school-management-system
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server:**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Build for production:**
   ```bash
   pnpm build
   # or
   npm run build
   ```

5. **Preview production build:**
   ```bash
   pnpm preview
   # or
   npm run preview
   ```

## Project Structure

```
school-management-system/
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   └── main.css          # Main styling
│   │   └── images/               # Images and icons
│   ├── components/
│   │   ├── Navbar.vue            # Top navigation bar
│   │   └── Sidebar.vue           # Left sidebar navigation
│   ├── views/
│   │   ├── Login.vue             # Login page
│   │   ├── Dashboard.vue         # Main dashboard
│   │   ├── Student/              # Student management
│   │   ├── Teacher/              # Teacher management
│   │   ├── Class/                # Class management
│   │   ├── Subject/              # Subject management
│   │   ├── Attendance/           # Attendance management
│   │   ├── Exam/                 # Exam management
│   │   ├── Fee/                  # Fee management
│   │   ├── Notice/               # Notice board
│   │   ├── Homework/             # Homework management
│   │   ├── Library/              # Library management
│   │   ├── Transport/            # Transport management
│   │   ├── Report/               # Reports
│   │   └── ChangePassword.vue    # Password change
│   ├── router/
│   │   └── index.js              # Route definitions
│   ├── stores/
│   │   ├── authStore.js          # Authentication state
│   │   └── dataStore.js          # Application data
│   ├── App.vue                   # Root component
│   └── main.js                   # Entry point
├── index.html                    # HTML template
├── vite.config.js                # Vite configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

## Technology Stack

- **Frontend Framework:** Vue.js 3 with Composition API
- **Build Tool:** Vite
- **Styling:** Bootstrap 5 + Custom CSS
- **Icons:** Font Awesome 6
- **HTTP Client:** Axios
- **Routing:** Vue Router 4
- **State Management:** Vue 3 Reactive API

## Key Features

### Responsive Design
- Mobile-first approach
- Collapsible sidebar for mobile devices
- Touch-friendly interface
- Responsive tables and forms

### User-Friendly Interface
- Clean and modern design
- Intuitive navigation
- Professional color scheme
- Easy-to-use forms

### Role-Based Access Control
- Different dashboards for different roles
- Restricted menu items based on user role
- Route protection and navigation guards
- Personalized views for each role

### Data Management
- Mock data storage for demonstration
- Easy to integrate with real backend API
- CRUD operations for all modules
- Search and filter functionality

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Color Scheme

- **Primary:** #003366 (Dark Blue)
- **Secondary:** #0099CC (Light Blue)
- **Success:** #28A745 (Green)
- **Warning:** #FFC107 (Yellow)
- **Danger:** #DC3545 (Red)

## Future Enhancements

- Backend API integration
- Real database implementation
- Email notifications
- SMS alerts
- Mobile app
- Advanced reporting
- Biometric attendance
- Online exam system
- Parent portal
- Alumni management

## Support

For issues, questions, or suggestions, please contact the development team.

## License

This project is provided as-is for educational and commercial use.

## Version

**Version:** 1.0.0  
**Last Updated:** 2024

---

**Built with ❤️ using Vue.js and Bootstrap**
