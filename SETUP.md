# School Management System - Quick Setup Guide

## 🚀 Quick Start

### Step 1: Extract the Archive
```bash
tar -xzf school-management-system-final.tar.gz
cd school-management-system
```

### Step 2: Install Dependencies
Choose one based on your package manager:

**Using pnpm (Recommended):**
```bash
pnpm install
```

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

### Step 3: Start Development Server
```bash
pnpm dev
```

The application will be available at: **http://localhost:5173**

## 📋 Default Login Credentials

### Test All User Roles:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@school.com | admin123 |
| **Teacher** | teacher@school.com | teacher123 |
| **Student** | student@school.com | student123 |
| **Parent** | parent@school.com | parent123 |
| **Accountant** | accountant@school.com | accountant123 |
| **Receptionist** | receptionist@school.com | receptionist123 |

**Tip:** All credentials are pre-filled on the login page. Just click on any role to auto-fill!

## 🎯 Key Features to Explore

### For Admin:
- Student Management: Add, edit, delete students
- Teacher Management: Add and manage teachers
- Class Management: Create classes and sections
- Subject Management: Add subjects and assign to teachers
- Attendance: Mark daily attendance
- Exam Management: Create exams and view results
- Fee Management: Track student fees
- Reports: View comprehensive statistics

### For Teachers:
- Mark attendance for your classes
- Create and assign homework
- Enter exam marks
- View class information
- Check notices and announcements

### For Students:
- View personal information
- Check attendance percentage
- View exam results
- Download homework assignments
- Check fee status

### For Parents:
- View child's attendance
- Check exam results and grades
- Monitor fee payment status
- Receive announcements and notices

### For Accountant:
- Manage fee invoices
- Track payments
- Generate fee reports
- View collection statistics

### For Receptionist:
- Manage student registrations
- Handle fee collection
- Send notices and announcements
- Manage transport

## 🏗️ Project Structure

```
school-management-system/
├── src/
│   ├── assets/           # CSS and images
│   ├── components/       # Reusable components (Navbar, Sidebar)
│   ├── views/            # Page components
│   ├── router/           # Vue Router configuration
│   ├── stores/           # State management
│   ├── App.vue           # Root component
│   └── main.js           # Application entry point
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies
└── README.md             # Full documentation
```

## 🛠️ Available Scripts

### Development
```bash
pnpm dev              # Start development server
```

### Production
```bash
pnpm build            # Build for production
pnpm preview          # Preview production build
```

### Linting
```bash
pnpm lint             # Run ESLint
```

## 🎨 Tech Stack

- **Vue.js 3** - Progressive JavaScript framework
- **Vite** - Lightning-fast build tool
- **Bootstrap 5** - CSS framework
- **Font Awesome 6** - Icon library
- **Vue Router 4** - Client-side routing
- **Axios** - HTTP client

## 📱 Responsive Design Features

- ✅ Mobile-first approach
- ✅ Collapsible sidebar (auto-collapses on mobile)
- ✅ Touch-friendly buttons and inputs
- ✅ Responsive tables
- ✅ Works on tablets, phones, and desktops

## 🔐 Authentication

The system uses:
- localStorage for session management
- Mock authentication (no backend required)
- Role-based access control
- Route protection with Vue Router guards

**Note:** This is a demo system with mock data. For production, integrate with a real backend API.

## 🗄️ Data Management

Currently, the application uses:
- **Mock data** stored in the data store
- **localStorage** for session persistence

To integrate with a real backend:
1. Replace mock data in `src/stores/dataStore.js`
2. Update API calls in components
3. Implement real authentication in `src/stores/authStore.js`
4. Add backend API endpoints

## ⚙️ Configuration

### Change Default Port
Edit `vite.config.js`:
```javascript
server: {
  port: 3000  // Change to your preferred port
}
```

### Customize Colors
Edit `src/assets/css/main.css` and update CSS variables:
```css
:root {
  --primary-color: #003366;      /* Dark Blue */
  --secondary-color: #0099CC;    /* Light Blue */
  --success-color: #28A745;      /* Green */
  --warning-color: #FFC107;      /* Yellow */
  --danger-color: #DC3545;       /* Red */
}
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is already in use:
```bash
# Kill the process or change port in vite.config.js
```

### Dependencies Not Installing
Try clearing cache and reinstalling:
```bash
pnpm install --force
# or
npm install --legacy-peer-deps
```

### App Not Loading
1. Check browser console for errors (F12)
2. Ensure dev server is running (`pnpm dev`)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart the development server

## 📚 Additional Resources

- [Vue.js 3 Documentation](https://vuejs.org)
- [Vite Documentation](https://vitejs.dev)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.0)
- [Vue Router Documentation](https://router.vuejs.org)

## 🎓 Learning Path

1. **Start with Dashboard** - Understand the overall layout
2. **Explore Each Module** - Test all features with different user roles
3. **Review Code** - Check how components and stores are structured
4. **Customize** - Modify colors, text, and layouts
5. **Integrate Backend** - Connect with real API

## 📝 Notes

- All student, teacher, and other data is mock data for demonstration
- Passwords are stored in plain text (demo only - use hashing in production)
- No actual emails are sent (only simulated)
- No database is required to run this application

## 🤝 Support

For issues, questions, or feature requests, refer to the main README.md file.

## ✨ Version

**Current Version:** 1.0.0  
**Last Updated:** May 2024  
**Framework:** Vue.js 3 + Vite + Bootstrap 5

---

**Happy Learning! 🎉**
