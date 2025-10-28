'use client';

import { useCalendar } from '@/context/CalendarContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { dateUtils } from '@/utils/dateUtils';
import { useEffect } from 'react';
import QuickCreatePopup from '../events/QuickCreatePopup';
import CreateEventModal from '../modals/CreateEventModal';
import EventDetailsModal from '../modals/EventDetailsModal';
import DayView from '../views/DayView';
import MonthView from '../views/MonthView';
import WeekView from '../views/WeekView';
import Navigation from './Navigation';

export default function AppLayout() {
  const { state, loadEvents } = useCalendar();

  // Enable keyboard shortcuts
  useKeyboardShortcuts();

  // Load events when view or date changes
  useEffect(() => {
    let range;
    if (state.viewType === 'month') {
      range = dateUtils.getMonthViewRange(state.currentDate);
    } else if (state.viewType === 'week') {
      range = dateUtils.getWeekViewRange(state.currentDate);
    } else {
      range = dateUtils.getDayViewRange(state.currentDate);
    }

    loadEvents(range.start, range.end);
  }, [state.currentDate, state.viewType, loadEvents]);

  return (
    <div className="h-screen flex flex-col bg-white">
      <Navigation />

      <div className="flex-1 flex overflow-hidden bg-[#f8f9fa]">
        {/* Main Calendar View */}
        <main className="flex-1 flex flex-col overflow-auto custom-scrollbar">
          {state.loading && (
            <div className="flex items-center justify-center p-12">
              <div className="flex flex-col items-center gap-4">
                <div className="w-8 h-8 border-4 border-[#1a73e8] border-t-transparent rounded-full animate-spin"></div>
                <div className="text-[#5f6368] text-sm">Loading events...</div>
              </div>
            </div>
          )}

          {state.error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 m-4 rounded shadow-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{state.error}</span>
              </div>
            </div>
          )}

          {!state.loading && !state.error && (
            <>
              {state.viewType === 'month' && <MonthView />}
              {state.viewType === 'week' && <WeekView />}
              {state.viewType === 'day' && <DayView />}
            </>
          )}
        </main>
      </div>

      {/* Modals */}
      <CreateEventModal />
      <EventDetailsModal />
      <QuickCreatePopup />
    </div>
  );
}

