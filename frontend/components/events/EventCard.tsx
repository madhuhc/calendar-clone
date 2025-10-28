'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { dateUtils } from '@/utils/dateUtils';
import { memo } from 'react';

interface EventCardProps {
  event: Event;
  view: 'month' | 'week' | 'day';
}

const EventCard = memo(function EventCard({ event, view }: EventCardProps) {
  const { openDetailsModal } = useCalendar();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    openDetailsModal(event);
  };

  const getEventDisplay = () => {
    if (view === 'month') {
      return (
        <div
          className="event-card truncate cursor-pointer hover:opacity-80 transition-opacity"
          style={{ backgroundColor: event.color, color: 'white' }}
          onClick={handleClick}
        >
          {!event.isAllDay && (
            <span className="font-normal mr-1">
              {dateUtils.formatTime(event.startTime)}
            </span>
          )}
          {event.title}
        </div>
      );
    }

    // Week and Day views
    return (
      <div
        className="event-card absolute left-0 right-0 mx-1 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
        style={{
          backgroundColor: event.color,
          color: 'white',
          top: '2px',
          height: 'calc(100% - 4px)',
        }}
        onClick={handleClick}
      >
        <div className="font-semibold">{event.title}</div>
        {!event.isAllDay && (
          <div className="text-xs opacity-90">
            {dateUtils.formatTime(event.startTime)} - {dateUtils.formatTime(event.endTime)}
          </div>
        )}
      </div>
    );
  };

  return getEventDisplay();
});

export default EventCard;

