# Recovery App - ACL Recovery Tracker

A comprehensive Next.js application for tracking ACL recovery progress with integrated physical therapy, nutrition, and daily task management.

## Features

### 🏃 PT Recovery Module
- Track daily physical therapy exercises
- Log pain levels before and after sessions
- Set and monitor recovery milestones
- Upload and view progress photos

### 🥗 Nutrition Module
- Log meals and track protein intake
- Monitor daily caloric intake
- Hydration tracking with visual progress
- Daily supplement logging

### 📊 Dashboard
- Quick summary cards for PT, nutrition, and tasks
- Real-time progress tracking
- Daily task checklist
- Phase indicator for recovery timeline

### ⚙️ Settings
- User profile management
- Reminder preferences
- Notification settings
- Recovery timeline configuration

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables (already set in `.env.local`)

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
app/
├── (auth)/              # Authentication routes
│   ├── login/          # Login page
│   └── layout.tsx      # Auth layout (no sidebar)
├── (app)/              # Authenticated routes
│   ├── dashboard/      # Main dashboard
│   ├── pt/            # Physical therapy module
│   ├── nutrition/     # Nutrition tracking
│   ├── settings/      # Settings and preferences
│   └── layout.tsx     # App layout (sidebar + header)
├── globals.css        # Global styles & design tokens
└── layout.tsx         # Root layout
```

## Design System

### Color Palette
- **Primary (Teal):** #0F766E - Healing & recovery
- **Accent (Amber):** #B45309 - Progress & energy
- **Success:** #059669 - Completed actions
- **Alert:** #EA580C - Important notifications
- **Danger:** #DC2626 - Warnings

### Typography
- Body font: System fonts (-apple-system, Segoe UI, Roboto)
- Font sizes: 0.75rem to 1.875rem scale
- Line height: 1.6

### Components
- Cards and sections with subtle borders
- Rounded corners: 0.375rem (buttons/inputs) to 0.5rem (cards)
- Consistent spacing: 0.5rem to 2rem increments
- Shadows: sm (0.05), md (0.07), lg (0.1) opacity

## Current Status

✅ **Completed:**
- Project structure and file organization
- Design system with CSS variables
- Root and app layouts with sidebar navigation
- Dashboard with mock data and real-time tracking
- PT module with exercises, pain tracking, and milestones
- Nutrition module with meals, hydration, and supplements
- Settings page with reminders and preferences
- Authentication layout with login form
- Dark mode support via CSS variables

⏳ **Next Steps:**
- Connect Supabase authentication
- Set up database schema and API routes
- Implement real data persistence
- Add user authentication flow
- Configure push notifications
- Deploy to production

## Notes

- All components use mock data for demonstration
- Authentication is currently bypassed (routes directly to dashboard)
- Supabase credentials in `.env.local` are placeholders
- Dark mode is automatically detected via system preference
- Mobile responsive design implemented

## License

Private project - Chase Pope 2026
