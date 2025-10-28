export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface EventData {
  id: string;
  title: string;
  description?: string | null;
  startTime: Date;
  endTime: Date;
  isAllDay: boolean;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEventInput {
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  isAllDay?: boolean;
  color?: string;
}

export interface UpdateEventInput {
  title?: string;
  description?: string;
  startTime?: Date;
  endTime?: Date;
  isAllDay?: boolean;
  color?: string;
}

export interface EventQueryParams {
  startDate?: string;
  endDate?: string;
}

