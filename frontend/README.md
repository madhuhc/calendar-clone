# Calendar Clone - Frontend

## Next.js 16 + React Calendar Application

This is the frontend for the Google Calendar clone, built with Next.js 16, React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx  # Main app layout
│   │   └── Navigation.tsx # Top navigation bar
│   ├── views/
│   │   ├── MonthView.tsx  # Month calendar view
│   │   ├── WeekView.tsx   # Week calendar view
│   │   └── DayView.tsx    # Day calendar view
│   └── events/
│       └── EventCard.tsx  # Event display component
├── context/
│   └── CalendarContext.tsx # Global state management
├── services/
│   └── api.ts             # Backend API client
├── types/
│   └── calendar.ts        # TypeScript definitions
└── utils/
    └── dateUtils.ts       # Date manipulation utilities
```

## 🎨 Features

- **Three View Types**: Month, Week, and Day views
- **Event Display**: Color-coded events with titles and times
- **Navigation**: Previous/Next/Today buttons
- **Current Time**: Red line indicator in Week/Day views
- **Today Highlighting**: Blue highlight on current date
- **Responsive**: Grid-based layout
- **API Integration**: Connected to backend on port 5001

## 🛠️ Technologies

- **Next.js 16.0** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5.x** - Type safety
- **Tailwind CSS 3.x** - Styling
- **axios** - HTTP client
- **date-fns** - Date manipulation
- **lucide-react** - Icons

## 🔧 Configuration

### Environment Variables

Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### Tailwind Config

Custom colors defined in `tailwind.config.ts`:
- `primary`: #1976d2 (Google Calendar blue)
- `calendar-border`: #e0e0e0
- `calendar-text`: #202124
- `calendar-current-time`: #ea4335 (red)

## 📡 API Integration

The frontend connects to the backend API:
- **Base URL**: http://localhost:5001
- **Endpoints**:
  - GET /api/events - Fetch events
  - POST /api/events - Create event
  - PUT /api/events/:id - Update event
  - DELETE /api/events/:id - Delete event

## 🎯 State Management

Uses React Context API for global state:
- Current date
- Selected date
- View type (month/week/day)
- Events list
- Loading/error states

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🧪 Testing

### Visual Verification
1. Start backend: `cd ../backend && npm run dev`
2. Start frontend: `npm run dev`
3. Open http://localhost:3000
4. Verify:
   - Month view loads by default
   - Today's date is highlighted
   - Events display from backend
   - Navigation buttons work
   - View toggle works (Month/Week/Day)

## 🎨 Styling

Custom CSS classes in `globals.css`:
- `.calendar-grid` - Base calendar grid
- `.month-grid` - 7-column month layout
- `.week-grid` - 8-column week layout
- `.calendar-cell` - Individual day cell
- `.time-slot` - Hour time slot
- `.event-card` - Event display
- `.btn-*` - Button styles

## 🔍 Key Components

### Navigation
- Top bar with date display
- View toggle buttons
- Previous/Next/Today controls

### MonthView
- 7x6 grid (42 days)
- Day headers
- Event cards (up to 3 per day)
- "+X more" overflow indicator

### WeekView
- 7 days across
- 24-hour time slots
- Current time indicator
- Events at correct times

### DayView
- Single day focus
- All-day events section
- Hour-by-hour timeline
- Detailed event info

### EventCard
- Adapts to view type
- Shows time (non all-day)
- Color-coded
- Hover effect

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 📚 Documentation

See parent directory for:
- `../RUN_APPLICATION.md` - How to run
- `../PHASE_2_COMPLETE.md` - Implementation details
- `../PROJECT_STATUS.md` - Overall status

## 🐛 Troubleshooting

**Events not loading?**
- Check backend is running on port 5001
- Verify `.env.local` has correct API URL
- Check browser console for CORS errors

**Build errors?**
- Delete `.next` folder
- Run `npm install` again
- Check TypeScript errors with `npm run build`

**Styling issues?**
- Clear browser cache
- Restart dev server
- Check Tailwind config

## 🚀 Next Phase

Phase 3 will add:
- Event creation modal
- Event editing
- Event deletion
- Quick event creation
- Form validation
- Notifications

## 📄 License

ISC

## 👥 Authors

Built as part of Google Calendar Clone project
