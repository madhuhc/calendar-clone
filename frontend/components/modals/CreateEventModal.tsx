'use client';

import { useCalendar } from '@/context/CalendarContext';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import ColorPicker from '../forms/ColorPicker';
import DateTimePicker from '../forms/DateTimePicker';

export default function CreateEventModal() {
  const { state, closeCreateModal, createEvent } = useCalendar();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: new Date(),
    endTime: new Date(Date.now() + 3600000), // 1 hour later
    isAllDay: false,
    color: '#1976d2',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (state.modalState.isCreateModalOpen) {
      // Reset form when modal opens
      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 3600000);
      setFormData({
        title: '',
        description: '',
        startTime: now,
        endTime: oneHourLater,
        isAllDay: false,
        color: '#1976d2',
      });
      setError('');
    }
  }, [state.modalState.isCreateModalOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setError('End time must be after start time');
      return;
    }

    setIsSubmitting(true);
    try {
      await createEvent(formData);
      closeCreateModal();
    } catch (err) {
      setError('Failed to create event. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!state.modalState.isCreateModalOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={closeCreateModal}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              Create Event
            </h2>
            <button
              onClick={closeCreateModal}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="Event title"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            {/* All-day toggle */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="allDay"
                checked={formData.isAllDay}
                onChange={e => setFormData({ ...formData, isAllDay: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="allDay" className="text-sm text-gray-700">
                All-day event
              </label>
            </div>

            {/* Date and Time */}
            <DateTimePicker
              label="Start"
              date={formData.startTime}
              onChange={date => setFormData({ ...formData, startTime: date })}
              disabled={formData.isAllDay}
            />

            <DateTimePicker
              label="End"
              date={formData.endTime}
              onChange={date => setFormData({ ...formData, endTime: date })}
              disabled={formData.isAllDay}
            />

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Add description"
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            {/* Color Picker */}
            <ColorPicker
              selectedColor={formData.color}
              onChange={color => setFormData({ ...formData, color })}
            />

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={closeCreateModal}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creating...' : 'Create Event'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

