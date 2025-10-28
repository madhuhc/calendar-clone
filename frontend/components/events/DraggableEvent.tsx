'use client';

import { Event } from '@/types/calendar';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import EventCard from './EventCard';

interface DraggableEventProps {
  event: Event;
  view: 'month' | 'week' | 'day';
}

export default function DraggableEvent({ event, view }: DraggableEventProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: event.id,
    data: {
      event,
      type: 'event',
    },
  });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grabbing' : 'grab',
        zIndex: isDragging ? 50 : 'auto',
      }
    : {
        cursor: 'grab',
      };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <EventCard event={event} view={view} />
    </div>
  );
}

