'use client';

import { eventApi } from '@/services/api';
import { CalendarContextType, CalendarState, Event, QuickCreateData, ViewType } from '@/types/calendar';
import { dateUtils } from '@/utils/dateUtils';
import React, { createContext, useCallback, useContext, useReducer } from 'react';

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

type Action =
  | { type: 'SET_CURRENT_DATE'; payload: Date }
  | { type: 'SET_SELECTED_DATE'; payload: Date }
  | { type: 'SET_VIEW_TYPE'; payload: ViewType }
  | { type: 'SET_EVENTS'; payload: Event[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'OPEN_CREATE_MODAL'; payload?: { date?: Date; time?: string } }
  | { type: 'CLOSE_CREATE_MODAL' }
  | { type: 'OPEN_DETAILS_MODAL'; payload: Event }
  | { type: 'CLOSE_DETAILS_MODAL' }
  | { type: 'OPEN_QUICK_CREATE'; payload: QuickCreateData }
  | { type: 'CLOSE_QUICK_CREATE' }
  | { type: 'ADD_EVENT'; payload: Event }
  | { type: 'UPDATE_EVENT'; payload: Event }
  | { type: 'REMOVE_EVENT'; payload: string };

const initialState: CalendarState = {
  currentDate: new Date(),
  selectedDate: new Date(),
  viewType: 'month',
  events: [],
  loading: false,
  error: null,
  modalState: {
    isCreateModalOpen: false,
    isDetailsModalOpen: false,
    selectedEvent: null,
    quickCreateData: null,
  },
};

function calendarReducer(state: CalendarState, action: Action): CalendarState {
  switch (action.type) {
    case 'SET_CURRENT_DATE':
      return { ...state, currentDate: action.payload };
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    case 'SET_VIEW_TYPE':
      return { ...state, viewType: action.payload };
    case 'SET_EVENTS':
      return { ...state, events: action.payload, loading: false };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'OPEN_CREATE_MODAL':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          isCreateModalOpen: true,
        },
      };
    case 'CLOSE_CREATE_MODAL':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          isCreateModalOpen: false,
        },
      };
    case 'OPEN_DETAILS_MODAL':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          isDetailsModalOpen: true,
          selectedEvent: action.payload,
        },
      };
    case 'CLOSE_DETAILS_MODAL':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          isDetailsModalOpen: false,
          selectedEvent: null,
        },
      };
    case 'OPEN_QUICK_CREATE':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          quickCreateData: action.payload,
        },
      };
    case 'CLOSE_QUICK_CREATE':
      return {
        ...state,
        modalState: {
          ...state.modalState,
          quickCreateData: null,
        },
      };
    case 'ADD_EVENT':
      return {
        ...state,
        events: [...state.events, action.payload],
      };
    case 'UPDATE_EVENT':
      return {
        ...state,
        events: state.events.map(e =>
          e.id === action.payload.id ? action.payload : e
        ),
      };
    case 'REMOVE_EVENT':
      return {
        ...state,
        events: state.events.filter(e => e.id !== action.payload),
      };
    default:
      return state;
  }
}

export function CalendarProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(calendarReducer, initialState);

  const setCurrentDate = useCallback((date: Date) => {
    dispatch({ type: 'SET_CURRENT_DATE', payload: date });
  }, []);

  const setSelectedDate = useCallback((date: Date) => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
  }, []);

  const setViewType = useCallback((view: ViewType) => {
    dispatch({ type: 'SET_VIEW_TYPE', payload: view });
  }, []);

  const loadEvents = useCallback(async (startDate: Date, endDate: Date) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const events = await eventApi.getEvents(
        dateUtils.toISOString(startDate),
        dateUtils.toISOString(endDate)
      );
      dispatch({ type: 'SET_EVENTS', payload: events });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load events' });
      console.error('Error loading events:', error);
    }
  }, []);

  const goToToday = useCallback(() => {
    const today = new Date();
    dispatch({ type: 'SET_CURRENT_DATE', payload: today });
    dispatch({ type: 'SET_SELECTED_DATE', payload: today });
  }, []);

  const navigateDate = useCallback((direction: 'prev' | 'next') => {
    const newDate = dateUtils.navigateDate(state.currentDate, direction, state.viewType);
    dispatch({ type: 'SET_CURRENT_DATE', payload: newDate });
  }, [state.currentDate, state.viewType]);

  // Modal actions
  const openCreateModal = useCallback((date?: Date, time?: string) => {
    dispatch({ type: 'OPEN_CREATE_MODAL', payload: { date, time } });
  }, []);

  const closeCreateModal = useCallback(() => {
    dispatch({ type: 'CLOSE_CREATE_MODAL' });
  }, []);

  const openDetailsModal = useCallback((event: Event) => {
    dispatch({ type: 'OPEN_DETAILS_MODAL', payload: event });
  }, []);

  const closeDetailsModal = useCallback(() => {
    dispatch({ type: 'CLOSE_DETAILS_MODAL' });
  }, []);

  const openQuickCreate = useCallback((date: Date, time?: string, position?: { x: number; y: number }) => {
    dispatch({ type: 'OPEN_QUICK_CREATE', payload: { date, time, position } });
  }, []);

  const closeQuickCreate = useCallback(() => {
    dispatch({ type: 'CLOSE_QUICK_CREATE' });
  }, []);

  // Event CRUD actions
  const createEvent = useCallback(async (eventData: Partial<Event>) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Convert dates to ISO strings for API
      const payload = {
        ...eventData,
        startTime: eventData.startTime ? dateUtils.toISOString(eventData.startTime) : undefined,
        endTime: eventData.endTime ? dateUtils.toISOString(eventData.endTime) : undefined,
      };

      const newEvent = await eventApi.createEvent(payload as any);
      dispatch({ type: 'ADD_EVENT', payload: newEvent });
      return newEvent;
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to create event' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const updateEvent = useCallback(async (id: string, updates: Partial<Event>) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      // Convert dates to ISO strings for API
      const payload = {
        ...updates,
        startTime: updates.startTime ? dateUtils.toISOString(updates.startTime) : undefined,
        endTime: updates.endTime ? dateUtils.toISOString(updates.endTime) : undefined,
      };

      const updatedEvent = await eventApi.updateEvent(id, payload as any);
      dispatch({ type: 'UPDATE_EVENT', payload: updatedEvent });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to update event' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const deleteEvent = useCallback(async (id: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await eventApi.deleteEvent(id);
      dispatch({ type: 'REMOVE_EVENT', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to delete event' });
      throw error;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const value: CalendarContextType = {
    state,
    setCurrentDate,
    setSelectedDate,
    setViewType,
    loadEvents,
    goToToday,
    navigateDate,
    openCreateModal,
    closeCreateModal,
    openDetailsModal,
    closeDetailsModal,
    openQuickCreate,
    closeQuickCreate,
    createEvent,
    updateEvent,
    deleteEvent,
  };

  return (
    <CalendarContext.Provider value={value}>
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}

