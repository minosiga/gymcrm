# Gym CRM Landing Page

A modern, Discord-inspired landing page for a Gym Customer Relationship Management (CRM) platform. This landing page introduces a full-stack gym management solution featuring a JavaFX desktop application, React web portal, Spring Boot REST APIs, and MySQL database.

## Project Overview

This landing page is part of a comprehensive Gym CRM system developed as a graduation project. The complete system includes:

- **Desktop Application**: JavaFX client for staff operations
- **Web Application**: React.js portal for members and admins
- **Backend**: Spring Boot RESTful APIs
- **Database**: MySQL 8 with normalized schema
- **Analytics**: Tableau dashboards for data visualization

## Landing Page Features

- 🎨 Modern design matching web application UI (purple theme, clean layouts)
- 📱 Fully responsive design with mobile navigation
- ✨ Smooth animations and transitions
- 🚀 Fast loading with Vite
- 🎯 Clear call-to-actions
- 📊 Application preview section with screenshot placeholders
- 🧭 Fixed navigation header with smooth scrolling
- 📊 Highlights key features: Client Management, Membership Plans, Payment Processing, Debt Tracking, External Sessions, Expense Tracking, Reports & Analytics, Role-Based Access, and RFID Attendance

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Adding Application Screenshots

To display actual screenshots in the Application Preview sections, copy your web and desktop application images:

**Option 1: Use PowerShell Script (Windows)**
```powershell
.\copy-images.ps1
```

This script will automatically copy both web and desktop images to the appropriate folders.

**Option 2: Manual Copy**

**Web Application Images:**
Copy images from `C:\Users\Informatics\Desktop\my things\Projects\Mino memoire\images\web\` to `public\images\web\`

Required web images:
- `dash1.jpg` - Dashboard screenshot
- `client.jpg` - Client management
- `debt tracking.jpg` - Debt tracking
- `sessions.jpg` - External sessions
- `expenses.jpg` - Expense management
- `reports.jpg` - Reports & analytics
- `users.jpg` - User management
- `settings.jpg` - Settings page
- `login.jpg` - Login page

**Desktop Application Images:**
Copy images from `C:\Users\Informatics\Desktop\my things\Projects\Mino memoire\images\desktop\` to `public\images\desktop\`

Required desktop images:
- `dashboard.jpg` - Dashboard
- `list of clients.jpg` - Client management
- `cosumption.jpg` - Consumption analytics
- `debt.jpg` - Debt management
- `users.jpg` - User management
- `offers.jpg` - Offers & plans
- `charts.jpg` - Charts & analytics
- `activity.jpg` - Activity log
- `inventory.jpg` - Inventory management
- `settings.jpg` - Settings
- `login.jpg` - Login page

Images will automatically load once they're in the correct folders.

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Fixed navigation header
│   │   ├── Hero.jsx                # Hero section with headline and CTAs
│   │   ├── Features.jsx            # Feature cards section
│   │   ├── ApplicationPreview.jsx  # Web application screenshot preview
│   │   ├── DesktopPreview.jsx      # Desktop application screenshot preview
│   │   ├── WhyChooseUs.jsx         # Benefits section
│   │   ├── CallToAction.jsx        # Final CTA section
│   │   └── ContactUs.jsx           # Contact form section
│   ├── App.jsx                     # Main app component
│   ├── App.css                     # App styles
│   ├── index.css                   # Global styles and CSS variables
│   └── main.jsx                    # Entry point
├── public/
│   └── images/
│       └── web/                    # Web application screenshots
├── index.html
├── package.json
├── vite.config.js
└── copy-images.ps1                 # Script to copy images from source
```

## Design Features

### Color Scheme
- **Primary Purple**: `#5865F2` (matching web application sidebar)
- **Backgrounds**: Clean whites and light grays (`#F7FAFC`, `#EDF2F7`)
- **Text Colors**: Dark grays for readability (`#1E1E1E`, `#4A5568`)
- **Consistent spacing**: Using CSS variables for uniform spacing throughout

### Sections

1. **Navigation Bar**: Fixed header with smooth scrolling, mobile-responsive menu
2. **Hero Section**: Large headline "Your Gym. One Powerful Platform", subtext highlighting full-stack solution, and two CTA buttons with animated gradient background
3. **Features Section**: 9 feature cards showcasing:
   - Client Management with CSV bulk upload
   - Membership Plans management
   - Payment Processing with Stripe integration
   - Debt Tracking with automated reminders
   - External Sessions scheduling
   - Expense Tracking and reporting
   - Reports & Analytics with Tableau dashboards
   - Role-Based Access Control with JWT authentication
   - RFID Attendance tracking
4. **Web Application Preview**: Screenshot gallery showing key features of the React web application (6 preview cards)
5. **Desktop Application Preview**: Screenshot gallery showing key features of the JavaFX desktop application (8 preview cards)
6. **Why Choose Us**: 3 benefit cards highlighting full-stack architecture, data-driven insights, and security
7. **Call to Action**: Final section with gradient background encouraging gym owners to transform their operations
8. **Contact Us**: Contact form section with email information and inquiry form

All sections include smooth fade-in animations, hover effects, and are fully responsive.

