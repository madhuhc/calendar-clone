'use client';

import { useDroppable } from '@dnd-kit/core';
import { ReactNode } from 'react';

interface DroppableTimeSlotProps {
  id: string;
  date: Date;
  hour?: number;
  children: ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export default function DroppableTimeSlot({
  id,
  date,
  hour,
  children,
  className = '',
  onClick,
}: DroppableTimeSlotProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: {
      date,
      hour,
      type: 'timeslot',
    },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${className} ${
        isOver ? 'bg-blue-50 border-2 border-blue-300 border-dashed' : ''
      } transition-colors`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

