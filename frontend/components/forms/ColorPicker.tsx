'use client';

interface ColorPickerProps {
  selectedColor: string;
  onChange: (color: string) => void;
}

const COLORS = [
  { name: 'Blue', value: '#1976d2' },
  { name: 'Green', value: '#388e3c' },
  { name: 'Red', value: '#d32f2f' },
  { name: 'Orange', value: '#f57c00' },
  { name: 'Purple', value: '#7b1fa2' },
  { name: 'Teal', value: '#00796b' },
  { name: 'Pink', value: '#c2185b' },
  { name: 'Indigo', value: '#303f9f' },
];

export default function ColorPicker({ selectedColor, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Color
      </label>
      <div className="flex flex-wrap gap-2">
        {COLORS.map(color => (
          <button
            key={color.value}
            type="button"
            onClick={() => onChange(color.value)}
            className={`w-8 h-8 rounded-full border-2 transition-all ${
              selectedColor === color.value
                ? 'border-gray-800 scale-110'
                : 'border-gray-300 hover:scale-105'
            }`}
            style={{ backgroundColor: color.value }}
            title={color.name}
          >
            {selectedColor === color.value && (
              <span className="text-white text-xs">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

