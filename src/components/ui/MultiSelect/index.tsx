// Original source path: src/components/ui/MultiSelect/index.tsx
import { useState, useRef, useEffect } from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Option {
  value: string;
  label: string;
  color?: string;
}

interface MultiSelectProps {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select options...'
}: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedOptions = options.filter(option =>
    value.includes(option.value)
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div
        className={cn(
          "flex min-h-[38px] w-full items-center justify-between rounded-md border border-input bg-white px-3 py-2 text-sm",
          "focus:outline-none focus:ring-2 focus:ring-primary/30 cursor-pointer"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap gap-1">
          {selectedOptions.length > 0 ? (
            selectedOptions.map(option => (
              <span
                key={option.value}
                className="inline-flex items-center gap-1 rounded-sm bg-primary/10 px-1.5 py-0.5 text-xs"
              >
                {option.color && (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                )}
                {option.label}
                <X
                  className="h-3 w-3 cursor-pointer hover:text-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange(value.filter(v => v !== option.value));
                  }}
                />
              </span>
            ))
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
        </div>
        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full rounded-md border border-gray-200 bg-white shadow-lg">
          <div className="flex items-center border-b border-gray-200 px-3 py-2">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              className="flex-1 border-0 bg-transparent px-2 text-sm placeholder:text-gray-500 focus:outline-none"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <ul className="max-h-[200px] overflow-auto p-1">
            {filteredOptions.map(option => (
              <li
                key={option.value}
                className={cn(
                  "flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm",
                  "cursor-pointer hover:bg-gray-100",
                  value.includes(option.value) && "bg-primary/10"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(
                    value.includes(option.value)
                      ? value.filter(v => v !== option.value)
                      : [...value, option.value]
                  );
                }}
              >
                <div className="flex h-4 w-4 items-center justify-center">
                  {value.includes(option.value) && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </div>
                {option.color && (
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                )}
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}