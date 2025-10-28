'use client';

import { useCalendar } from '@/context/CalendarContext';
import { dateUtils } from '@/utils/dateUtils';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export default function Navigation() {
  const { state, setViewType, goToToday, navigateDate, openCreateModal } = useCalendar();

  const getDateLabel = () => {
    if (state.viewType === 'month') {
      return dateUtils.formatDate(state.currentDate, 'MMMM yyyy');
    } else if (state.viewType === 'week') {
      const { start, end } = dateUtils.getWeekViewRange(state.currentDate);
      return `${dateUtils.formatDate(start, 'MMM d')} - ${dateUtils.formatDate(end, 'MMM d, yyyy')}`;
    } else {
      return dateUtils.formatDate(state.currentDate, 'EEEE, MMMM d, yyyy');
    }
  };

  return (
    <nav className="navigation-bar flex items-center justify-between">
      <div className="flex items-center gap-6">
        <h1 className="text-[22px] font-normal text-[#202124] select-none">Calendar</h1>

        <button
          onClick={() => openCreateModal()}
          className="btn-primary"
        >
          <Plus className="w-5 h-5" />
          <span>Create</span>
        </button>

        <button
          onClick={goToToday}
          className="btn-secondary text-sm font-medium"
        >
          Today
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={() => navigateDate('prev')}
            className="btn-icon"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-[#5f6368]" />
          </button>
          <button
            onClick={() => navigateDate('next')}
            className="btn-icon"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-[#5f6368]" />
          </button>
        </div>

        <span className="date-display select-none">
          {getDateLabel()}
        </span>
      </div>

      <div className="flex items-center gap-1 bg-[#f1f3f4] rounded-lg p-1">
        <button
          onClick={() => setViewType('month')}
          className={`view-button ${state.viewType === 'month' ? 'active' : ''}`}
        >
          Month
        </button>
        <button
          onClick={() => setViewType('week')}
          className={`view-button ${state.viewType === 'week' ? 'active' : ''}`}
        >
          Week
        </button>
        <button
          onClick={() => setViewType('day')}
          className={`view-button ${state.viewType === 'day' ? 'active' : ''}`}
        >
          Day
        </button>
      </div>
    </nav>
  );
}

