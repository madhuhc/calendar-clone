'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { dateUtils } from '@/utils/dateUtils';
import { useMemo } from 'react';
import DraggableEvent from '../events/DraggableEvent';
import DroppableTimeSlot from '../events/DroppableTimeSlot';

export default function MonthView() {
  const { state, openQuickCreate } = useCalendar();
  const days = useMemo(() => dateUtils.getMonthViewDays(state.currentDate), [state.currentDate]);
  const weekDays = useMemo(() => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], []);

  // Filter events for a specific day
  const getEventsForDay = (day: Date): Event[] => {
    return state.events.filter(event =>
      dateUtils.isSameDay(event.startTime, day) ||
      (event.startTime <= day && event.endTime >= day)
    );
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white p-4">
      {/* Day Headers */}
      <div className="grid grid-cols-7 bg-[#f8f9fa] sticky top-0 z-10 mb-2 rounded-t-lg overflow-hidden">
        {weekDays.map(day => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="month-grid flex-1">
        {days.map((day, index) => {
          const isCurrentMonth = dateUtils.isCurrentMonth(day, state.currentDate);
          const isToday = dateUtils.isToday(day);
          const dayEvents = getEventsForDay(day);

          return (
            <DroppableTimeSlot
              key={index}
              id={`month-${day.toISOString()}`}
              date={day}
              className={`calendar-cell ${
                !isCurrentMonth ? 'bg-[#fafafa]' : 'bg-white'
              } ${isToday ? 'bg-[#e8f0fe]/30' : ''}`}
              onClick={(e) => {
                // Only trigger if clicking on empty space
                const target = e.target as HTMLElement;
                if (target.classList.contains('calendar-cell') || target.closest('.calendar-cell') === e.currentTarget) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  openQuickCreate(day, undefined, { x: rect.left + rect.width / 2, y: rect.top + 50 });
                }
              }}
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className={`text-sm font-medium ${
                    !isCurrentMonth ? 'text-[#9aa0a6]' : 'text-[#3c4043]'
                  } ${
                    isToday
                      ? 'bg-[#1a73e8] text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-medium shadow-sm'
                      : ''
                  }`}
                >
                  {dateUtils.formatDate(day, 'd')}
                </span>
              </div>

              {/* Events */}
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map(event => (
                  <DraggableEvent key={event.id} event={event} view="month" />
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-[11px] text-[#5f6368] font-medium mt-1 pl-2">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </DroppableTimeSlot>
          );
        })}
      </div>
    </div>
  );
}
