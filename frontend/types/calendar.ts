export interface Event {
  id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  isAllDay: boolean;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ViewType = 'month' | 'week' | 'day';

export interface ModalState {
  isCreateModalOpen: boolean;
  isDetailsModalOpen: boolean;
  selectedEvent: Event | null;
  quickCreateData: QuickCreateData | null;
}

export interface QuickCreateData {
  date: Date;
  time?: string;
  position?: { x: number; y: number };
}

export interface EventFormData {
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  isAllDay: boolean;
  color: string;
}

export interface CalendarState {
  currentDate: Date;
  selectedDate: Date;
  viewType: ViewType;
  events: Event[];
  loading: boolean;
  error: string | null;
  modalState: ModalState;
}

export interface CalendarContextType {
  state: CalendarState;
  setCurrentDate: (date: Date) => void;
  setSelectedDate: (date: Date) => void;
  setViewType: (view: ViewType) => void;
  loadEvents: (startDate: Date, endDate: Date) => Promise<void>;
  goToToday: () => void;
  navigateDate: (direction: 'prev' | 'next') => void;

  // Modal actions
  openCreateModal: (date?: Date, time?: string) => void;
  closeCreateModal: () => void;
  openDetailsModal: (event: Event) => void;
  closeDetailsModal: () => void;
  openQuickCreate: (date: Date, time?: string, position?: { x: number; y: number }) => void;
  closeQuickCreate: () => void;

  // Event CRUD actions
  createEvent: (eventData: Partial<Event>) => Promise<Event>;
  updateEvent: (id: string, updates: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

