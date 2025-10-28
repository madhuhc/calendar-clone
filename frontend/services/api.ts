import { Event } from '@/types/calendar';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const eventApi = {
  // Fetch all events with optional date range
  getEvents: async (startDate?: string, endDate?: string): Promise<Event[]> => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const response = await apiClient.get(`/api/events?${params.toString()}`);

    if (response.data.success) {
      // Convert date strings to Date objects
      return response.data.data.map((event: any) => ({
        ...event,
        startTime: new Date(event.startTime),
        endTime: new Date(event.endTime),
        createdAt: new Date(event.createdAt),
        updatedAt: new Date(event.updatedAt),
      }));
    }

    throw new Error(response.data.error || 'Failed to fetch events');
  },

  // Get single event by ID
  getEventById: async (id: string): Promise<Event> => {
    const response = await apiClient.get(`/api/events/${id}`);

    if (response.data.success) {
      const event = response.data.data;
      return {
        ...event,
        startTime: new Date(event.startTime),
        endTime: new Date(event.endTime),
        createdAt: new Date(event.createdAt),
        updatedAt: new Date(event.updatedAt),
      };
    }

    throw new Error(response.data.error || 'Failed to fetch event');
  },

  // Create new event
  createEvent: async (eventData: Partial<Event>): Promise<Event> => {
    const response = await apiClient.post('/api/events', eventData);

    if (response.data.success) {
      const event = response.data.data;
      return {
        ...event,
        startTime: new Date(event.startTime),
        endTime: new Date(event.endTime),
        createdAt: new Date(event.createdAt),
        updatedAt: new Date(event.updatedAt),
      };
    }

    throw new Error(response.data.error || 'Failed to create event');
  },

  // Update existing event
  updateEvent: async (id: string, updates: Partial<Event>): Promise<Event> => {
    const response = await apiClient.put(`/api/events/${id}`, updates);

    if (response.data.success) {
      const event = response.data.data;
      return {
        ...event,
        startTime: new Date(event.startTime),
        endTime: new Date(event.endTime),
        createdAt: new Date(event.createdAt),
        updatedAt: new Date(event.updatedAt),
      };
    }

    throw new Error(response.data.error || 'Failed to update event');
  },

  // Delete event
  deleteEvent: async (id: string): Promise<void> => {
    const response = await apiClient.delete(`/api/events/${id}`);

    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete event');
    }
  },
};

