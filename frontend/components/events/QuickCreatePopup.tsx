'use client';

import { useCalendar } from '@/context/CalendarContext';
import { useState } from 'react';

export default function QuickCreatePopup() {
  const { state, closeQuickCreate, createEvent, openCreateModal } = useCalendar();
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const quickCreateData = state.modalState.quickCreateData;

  if (!quickCreateData) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      const startTime = new Date(quickCreateData.date);
      if (quickCreateData.time) {
        const [hours, minutes] = quickCreateData.time.split(':').map(Number);
        startTime.setHours(hours, minutes);
      }

      const endTime = new Date(startTime.getTime() + 3600000); // 1 hour later

      await createEvent({
        title: title.trim(),
        startTime,
        endTime,
        isAllDay: false,
        color: '#1976d2',
      });

      closeQuickCreate();
      setTitle('');
    } catch (err) {
      console.error('Failed to create event:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMoreDetails = () => {
    closeQuickCreate();
    openCreateModal(quickCreateData.date, quickCreateData.time);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-30"
        onClick={closeQuickCreate}
      />

      {/* Popup */}
      <div
        className="fixed bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-40 w-80"
        style={{
          top: quickCreateData.position?.y || '50%',
          left: quickCreateData.position?.x || '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Event title"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleMoreDetails}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              More details
            </button>
            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

