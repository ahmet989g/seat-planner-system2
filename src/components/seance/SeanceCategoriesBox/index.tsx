// src/components/seance/SeanceCategoriesBox/index.tsx

import { CategoryPrice, Seance } from '@/store/slices/seanceSlice';
import React from 'react'

interface SeanceCategoriesType {
  seance: Seance;
  categories: {
    id: string;
    name: string;
    color: string;
  }[];
}

function SeanceCategoriesBox({ seance, categories }: SeanceCategoriesType) {
  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 mb-6 bg-white rounded-lg shadow-lg p-4 z-10">
      <div className="flex gap-6">
        {seance.categoryPrices.map(({ categoryId, price }) => {
          const category = categories.find(c => c.id === categoryId);
          if (!category) return null;

          return (
            <div key={categoryId} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-sm">
                {category.name} - {new Intl.NumberFormat('tr-TR', {
                  style: 'currency',
                  currency: 'TRY'
                }).format(price)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default SeanceCategoriesBox;