'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { dateUtils } from '@/utils/dateUtils';
import { useEffect, useMemo, useState } from 'react';
import DraggableEvent from '../events/DraggableEvent';
import DroppableTimeSlot from '../events/DroppableTimeSlot';

export default function WeekView() {
  const { state, openQuickCreate } = useCalendar();
  const days = useMemo(() => dateUtils.getWeekViewDays(state.currentDate), [state.currentDate]);
  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Filter events for a specific day and hour
  const getEventsForDayAndHour = (day: Date, hour: number): Event[] => {
    return state.events.filter(event => {
      const isSameDay = dateUtils.isSameDay(event.startTime, day);
      const eventStartHour = dateUtils.getHour(event.startTime);
      const eventEndHour = dateUtils.getHour(event.endTime);

      return isSameDay && (
        (eventStartHour <= hour && eventEndHour > hour) ||
        eventStartHour === hour
      );
    });
  };

  // Calculate position for current time indicator
  const getCurrentTimePosition = () => {
    const hour = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    return (hour * 48) + (minutes * 48 / 60); // 48px per hour
  };

  const isCurrentDay = (day: Date) => {
    return dateUtils.isSameDay(day, currentTime);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Header with dates */}
      <div className="sticky top-0 bg-white z-10 border-b border-[#e0e0e0] shadow-sm">
        <div className="flex">
          {/* Empty corner cell for time column */}
          <div className="w-20 flex-shrink-0 border-r border-[#e0e0e0] bg-[#f8f9fa]" />

          {/* Day headers */}
          <div className="flex-1 grid grid-cols-7">
            {days.map(day => {
              const isToday = dateUtils.isToday(day);
              return (
                <div
                  key={day.toISOString()}
                  className="flex flex-col items-center justify-center p-3 border-r border-[#e0e0e0] last:border-r-0"
                >
                  <div className="text-[11px] text-[#70757a] uppercase tracking-wide font-medium mb-1">
                    {dateUtils.formatDate(day, 'EEE')}
                  </div>
                  <div
                    className={`text-xl font-normal ${
                      isToday ? 'current-day' : 'text-[#3c4043]'
                    }`}
                  >
                    {dateUtils.formatDate(day, 'd')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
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

              {/* Day columns */}
              <div className="flex-1 grid grid-cols-7">
                {days.map(day => (
                  <DroppableTimeSlot
                    key={`${day.toISOString()}-${hour}`}
                    id={`week-${day.toISOString()}-${hour}`}
                    date={day}
                    hour={hour}
                    className="time-slot border-r border-b border-[#e0e0e0] relative last:border-r-0"
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      if (target.classList.contains('time-slot') || target === e.currentTarget) {
                        const rect = e.currentTarget.getBoundingClientRect();
                        openQuickCreate(day, `${hour}:00`, { x: rect.left + rect.width / 2, y: rect.top + 10 });
                      }
                    }}
                  >
                    {/* Events */}
                    {getEventsForDayAndHour(day, hour).map(event => (
                      <DraggableEvent key={event.id} event={event} view="week" />
                    ))}
                  </DroppableTimeSlot>
                ))}
              </div>
            </div>
          ))}

          {/* Current time indicator */}
          {days.some(isCurrentDay) && (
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
