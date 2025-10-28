'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { ReactNode, useState } from 'react';
import EventCard from '../events/EventCard';

interface DndProviderProps {
  children: ReactNode;
}

export default function DndProvider({ children }: DndProviderProps) {
  const { updateEvent } = useCalendar();
  const [activeEvent, setActiveEvent] = useState<Event | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    if (active.data.current?.type === 'event') {
      setActiveEvent(active.data.current.event);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveEvent(null);
      return;
    }

    const draggedEvent = active.data.current?.event as Event;
    const dropData = over.data.current;

    if (draggedEvent && dropData?.type === 'timeslot') {
      const newDate = new Date(dropData.date);

      // If hour is provided, update time (Week/Day view)
      if (dropData.hour !== undefined) {
        newDate.setHours(dropData.hour, 0, 0, 0);
      } else {
        // For month view, keep the original time
        const originalTime = draggedEvent.startTime;
        newDate.setHours(
          originalTime.getHours(),
          originalTime.getMinutes(),
          0,
          0
        );
      }

      // Calculate duration and set new end time
      const duration = draggedEvent.endTime.getTime() - draggedEvent.startTime.getTime();
      const newEndTime = new Date(newDate.getTime() + duration);

      try {
        await updateEvent(draggedEvent.id, {
          startTime: newDate,
          endTime: newEndTime,
        });
      } catch (error) {
        console.error('Failed to update event:', error);
        // Optionally show error toast
      }
    }

    setActiveEvent(null);
  };

  const handleDragCancel = () => {
    setActiveEvent(null);
  };

  return (
    <DndContext
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      {children}
      <DragOverlay>
        {activeEvent ? (
          <div className="opacity-90 rotate-3 scale-105 transition-transform">
            <EventCard event={activeEvent} view="week" />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

