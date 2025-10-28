'use client';

import { format } from 'date-fns';

interface DateTimePickerProps {
  label: string;
  date: Date;
  onChange: (date: Date) => void;
  disabled?: boolean;
}

export default function DateTimePicker({
  label,
  date,
  onChange,
  disabled = false,
}: DateTimePickerProps) {
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value);
    const updated = new Date(date);
    updated.setFullYear(newDate.getFullYear(), newDate.getMonth(), newDate.getDate());
    onChange(updated);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [hours, minutes] = e.target.value.split(':').map(Number);
    const updated = new Date(date);
    updated.setHours(hours, minutes);
    onChange(updated);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          type="date"
          value={format(date, 'yyyy-MM-dd')}
          onChange={handleDateChange}
          disabled={disabled}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />
        <input
          type="time"
          value={format(date, 'HH:mm')}
          onChange={handleTimeChange}
          disabled={disabled}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />
      </div>
    </div>
  );
}

