'use client';

import { useCalendar } from '@/context/CalendarContext';
import { Event } from '@/types/calendar';
import { format } from 'date-fns';
import { Edit, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import ColorPicker from '../forms/ColorPicker';
import DateTimePicker from '../forms/DateTimePicker';

export default function EventDetailsModal() {
  const { state, closeDetailsModal, updateEvent, deleteEvent } = useCalendar();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [formData, setFormData] = useState<Event | null>(state.modalState.selectedEvent);
  const [error, setError] = useState('');

  const event = state.modalState.selectedEvent;

  if (!state.modalState.isDetailsModalOpen || !event) return null;

  const handleEdit = () => {
    setIsEditing(true);
    setFormData(event);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setFormData(event);
    setError('');
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData?.title.trim()) {
      setError('Title is required');
      return;
    }

    if (formData.endTime <= formData.startTime) {
      setError('End time must be after start time');
      return;
    }

    try {
      await updateEvent(event.id, formData);
      setIsEditing(false);
      closeDetailsModal();
    } catch (err) {
      setError('Failed to update event');
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteEvent(event.id);
      closeDetailsModal();
    } catch (err) {
      setError('Failed to delete event');
      setIsDeleting(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop"
        onClick={closeDetailsModal}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              {isEditing ? 'Edit Event' : 'Event Details'}
            </h2>
            <button
              onClick={closeDetailsModal}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {isEditing ? (
            /* Edit Form */
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData?.title || ''}
                  onChange={e => setFormData({ ...formData!, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="allDayEdit"
                  checked={formData?.isAllDay || false}
                  onChange={e => setFormData({ ...formData!, isAllDay: e.target.checked })}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="allDayEdit" className="text-sm text-gray-700">
                  All-day event
                </label>
              </div>

              <DateTimePicker
                label="Start"
                date={formData?.startTime || new Date()}
                onChange={date => setFormData({ ...formData!, startTime: date })}
                disabled={formData?.isAllDay}
              />

              <DateTimePicker
                label="End"
                date={formData?.endTime || new Date()}
                onChange={date => setFormData({ ...formData!, endTime: date })}
                disabled={formData?.isAllDay}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData?.description || ''}
                  onChange={e => setFormData({ ...formData!, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <ColorPicker
                selectedColor={formData?.color || '#1976d2'}
                onChange={color => setFormData({ ...formData!, color })}
              />

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            /* View Mode */
            <div className="space-y-6">
              <div
                className="w-full h-2 rounded"
                style={{ backgroundColor: event.color }}
              />

              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {event.title}
                </h3>
                {event.description && (
                  <p className="text-gray-600">{event.description}</p>
                )}
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-500">Start:</span>
                  <span className="ml-2 text-gray-800">
                    {format(event.startTime, 'PPP')}
                    {!event.isAllDay && ` at ${format(event.startTime, 'p')}`}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">End:</span>
                  <span className="ml-2 text-gray-800">
                    {format(event.endTime, 'PPP')}
                    {!event.isAllDay && ` at ${format(event.endTime, 'p')}`}
                  </span>
                </div>
                {event.isAllDay && (
                  <div className="text-gray-500 italic">
                    All-day event
                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              {/* Delete Confirmation */}
              {showDeleteConfirm && (
                <div className="bg-red-50 border border-red-200 p-4 rounded">
                  <p className="text-red-700 mb-3">
                    Are you sure you want to delete this event?
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleEdit}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

