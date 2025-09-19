// Original source path: src/components/stage/Properties/CategorySelector/index.tsx
'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button } from '@/components/ui/Button';
import { CategoryModal } from './CategoryModal';
import { MultiSelect } from '@/components/ui/MultiSelect';

interface CategorySelectorProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
}

export function CategorySelector({ selectedCategories, onChange }: CategorySelectorProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const categories = useSelector((state: RootState) => state.toolProperties.categories);

  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: cat.name,
    color: cat.color
  }));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-sm font-medium text-text">Category</h4>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsModalOpen(true)}
        >
          Manage
        </Button>
      </div>

      <MultiSelect
        options={categoryOptions}
        value={selectedCategories}
        onChange={onChange}
        placeholder="Select categories..."
      />

      <CategoryModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}