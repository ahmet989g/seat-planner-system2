// Original source path: src/components/ui/ColorPicker/index.tsx

interface ColorPickerProps {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ColorPicker({ id, label, value, onChange }: ColorPickerProps) {
  const inputId = id ? `colorInput-${id}` : `colorInput-${Math.random().toString(36).substr(2, 9)}`;
  return (
    <div className="flex items-center justify-between gap-4">
      {label && (
        <label className="text-sm font-medium text-text whitespace-nowrap">
          {label}
        </label>
      )}

      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded border border-primary/20"
          style={{ backgroundColor: value }}
        />
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            opacity: 0,
            width: 0,
            height: 0,
            padding: 0,
            margin: 0,
            border: 'none',
            position: 'absolute'
          }}
          id={inputId}
        />
        <label
          htmlFor={inputId}
          className="text-sm text-primary hover:text-primary/80 cursor-pointer"
        >
          Change
        </label>
      </div>
    </div>
  );
}