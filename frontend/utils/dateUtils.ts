import {
    addDays,
    addMonths,
    addWeeks,
    eachDayOfInterval,
    endOfDay,
    endOfMonth,
    endOfWeek,
    format,
    getDay,
    isSameDay,
    isSameMonth,
    isToday,
    startOfDay,
    startOfMonth,
    startOfWeek,
    subDays,
    subMonths,
    subWeeks,
} from 'date-fns';

export const dateUtils = {
  // Format date for display
  formatDate: (date: Date, formatStr: string = 'MMM dd, yyyy'): string => {
    return format(date, formatStr);
  },

  // Format time
  formatTime: (date: Date): string => {
    return format(date, 'h:mm a');
  },

  // Get month view date range (includes prev/next month overflow)
  getMonthViewRange: (date: Date) => {
    const start = startOfWeek(startOfMonth(date));
    const end = endOfWeek(endOfMonth(date));
    return { start, end };
  },

  // Get week view date range
  getWeekViewRange: (date: Date) => {
    const start = startOfWeek(date);
    const end = endOfWeek(date);
    return { start, end };
  },

  // Get day view date range
  getDayViewRange: (date: Date) => {
    const start = startOfDay(date);
    const end = endOfDay(date);
    return { start, end };
  },

  // Get all days in month view (42 days - 6 weeks)
  getMonthViewDays: (date: Date): Date[] => {
    const { start, end } = dateUtils.getMonthViewRange(date);
    return eachDayOfInterval({ start, end });
  },

  // Get all days in week view (7 days)
  getWeekViewDays: (date: Date): Date[] => {
    const { start, end } = dateUtils.getWeekViewRange(date);
    return eachDayOfInterval({ start, end });
  },

  // Navigate date
  navigateDate: (date: Date, direction: 'prev' | 'next', viewType: 'month' | 'week' | 'day'): Date => {
    if (viewType === 'month') {
      return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1);
    } else if (viewType === 'week') {
      return direction === 'next' ? addWeeks(date, 1) : subWeeks(date, 1);
    } else {
      return direction === 'next' ? addDays(date, 1) : subDays(date, 1);
    }
  },

  // Check if date is today
  isToday: (date: Date): boolean => {
    return isToday(date);
  },

  // Check if dates are same day
  isSameDay: (date1: Date, date2: Date): boolean => {
    return isSameDay(date1, date2);
  },

  // Check if date is in current month
  isCurrentMonth: (date: Date, currentDate: Date): boolean => {
    return isSameMonth(date, currentDate);
  },

  // Get hour of day (0-23)
  getHour: (date: Date): number => {
    return date.getHours();
  },

  // Get day of week (0 = Sunday, 6 = Saturday)
  getDayOfWeek: (date: Date): number => {
    return getDay(date);
  },

  // Format for API (ISO string)
  toISOString: (date: Date): string => {
    return date.toISOString();
  },
};

