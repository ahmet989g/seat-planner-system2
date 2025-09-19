// Original source path: src/components/stage/Properties/NoSelection.tsx
'use client';

export function NoSelection() {
  return (
    <div className="flex flex-col items-center justify-center h-40 text-gray-500">
      <svg
        className="w-12 h-12 mb-4 opacity-50"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
      <p className="text-sm">Select an item or tool to view properties</p>
    </div>
  );
}