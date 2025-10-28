'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { dateUtils } from '@/utils/dateUtils';
import { useEffect, useMemo, useState } from 'react';
import DraggableEvent from '../events/DraggableEvent';
import DroppableTimeSlot from '../events/DroppableTimeSlot';

export default function DayView() {
  const { state, openQuickCreate } = useCalendar();
  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Filter events for specific hour
  const getEventsForHour = (hour: number): Event[] => {
    return state.events.filter(event => {
      const isSameDay = dateUtils.isSameDay(event.startTime, state.currentDate);
      const eventStartHour = dateUtils.getHour(event.startTime);
      const eventEndHour = dateUtils.getHour(event.endTime);

      return isSameDay && (
        (eventStartHour <= hour && eventEndHour > hour) ||
        eventStartHour === hour
      );
    });
  };

  // All-day events
  const allDayEvents = state.events.filter(event =>
    event.isAllDay && dateUtils.isSameDay(event.startTime, state.currentDate)
  );

  const getCurrentTimePosition = () => {
    const hour = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    return (hour * 48) + (minutes * 48 / 60);
  };

  const isToday = dateUtils.isToday(state.currentDate);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white z-10 border-b border-[#e0e0e0] shadow-sm">
        <div className="p-5">
          <div className="text-[11px] text-[#70757a] uppercase tracking-wide font-medium mb-1">
            {dateUtils.formatDate(state.currentDate, 'EEEE')}
          </div>
          <div
            className={`text-4xl font-light ${
              isToday ? 'text-[#1a73e8]' : 'text-[#3c4043]'
            }`}
          >
            {dateUtils.formatDate(state.currentDate, 'd')}
          </div>
        </div>

        {/* All-day events section */}
        {allDayEvents.length > 0 && (
          <div className="px-5 pb-4 border-t border-[#e0e0e0] bg-[#f8f9fa]">
            <div className="text-xs text-[#5f6368] font-medium mb-2 mt-3">All-day events</div>
            <div className="space-y-1">
              {allDayEvents.map(event => (
                <DraggableEvent key={event.id} event={event} view="day" />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Time grid */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <div className="relative min-h-full">
          {hours.map(hour => (
            <div key={hour} className="flex h-12">
              {/* Time label */}
              <div className="w-20 flex-shrink-0 border-r border-b border-[#e0e0e0] pr-3 pt-1 text-xs text-[#70757a] text-right bg-white">
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </div>

              {/* Day column */}
              <DroppableTimeSlot
                id={`day-${state.currentDate.toISOString()}-${hour}`}
                date={state.currentDate}
                hour={hour}
                className="time-slot flex-1 border-b border-[#e0e0e0] relative"
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.classList.contains('time-slot') || target === e.currentTarget) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    openQuickCreate(state.currentDate, `${hour}:00`, { x: rect.left + rect.width / 2, y: rect.top + 10 });
                  }
                }}
              >
                {/* Events */}
                {getEventsForHour(hour).map(event => (
                  <DraggableEvent key={event.id} event={event} view="day" />
                ))}
              </DroppableTimeSlot>
            </div>
          ))}

          {/* Current time indicator */}
          {isToday && (
            <div
              className="absolute h-0.5 bg-red-500 z-20 pointer-events-none"
              style={{
                top: `${getCurrentTimePosition()}px`,
                left: '80px',
                right: 0
              }}
            >
              <div className="w-3 h-3 bg-red-500 rounded-full -mt-1.5 -ml-1.5" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
