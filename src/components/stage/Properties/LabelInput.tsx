// Original source path: src/components/stage/Properties/LabelInput.tsx
'use client';

import { useState, useEffect } from 'react';

interface LabelInputProps {
  label: string;
  value: string;
  displayValue?: string;
  onChange: (value: string, displayValue?: string) => void;
}

export function LabelInput({
  label,
  value,
  displayValue,
  onChange
}: LabelInputProps) {
  const [localDisplayValue, setLocalDisplayValue] = useState(displayValue || '');

  useEffect(() => {
    setLocalDisplayValue(displayValue || '');
  }, [displayValue]);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text">{label}</label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value, localDisplayValue)}
        className="w-full p-2 border rounded-md border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
        placeholder="Label"
      />

      {displayValue !== undefined && (
        <input
          type="text"
          value={localDisplayValue}
          onChange={(e) => {
            setLocalDisplayValue(e.target.value);
            onChange(value, e.target.value);
          }}
          className="w-full p-2 border rounded-md border-primary/20 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Displayed Label"
        />
      )}
    </div>
  );
}