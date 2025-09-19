// Original source path: src/components/stage/Properties/CategorySelector/CategoryModal.tsx
'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { addCategory, updateCategory, deleteCategory } from '@/store/slices/toolPropertiesSlice';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { Trash2, Plus } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface CategoryForm {
  id: string;
  name: string;
  color: string;
  isNew?: boolean;
}

interface CategoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function CategoryModal({ open, onClose }: CategoryModalProps) {
  const dispatch = useDispatch();
  const categories = useSelector((state: RootState) => state.toolProperties.categories);
  const [editedCategories, setEditedCategories] = useState<CategoryForm[]>([]);

  useEffect(() => {
    // Kategorileri derin kopyalama yaparak alıyoruz
    setEditedCategories(categories.map(cat => ({ ...cat })));
  }, [categories, open]);

  const handleSave = () => {
    // Her kategori için ayrı işlem yapıyoruz
    editedCategories.forEach(category => {
      if (category.isNew) {
        // Yeni kategori için yeni ID oluştur
        const newCategory = {
          id: uuidv4(),
          name: category.name,
          color: category.color
        };
        dispatch(addCategory(newCategory));
      } else {
        // Mevcut kategoriyi güncelle
        dispatch(updateCategory({
          id: category.id,
          name: category.name,
          color: category.color
        }));
      }
    });
    onClose();
  };

  const handleAddCategory = () => {
    setEditedCategories([
      ...editedCategories,
      {
        id: uuidv4(), // Her yeni kategori için benzersiz ID
        name: '',
        color: '#000000',
        isNew: true
      }
    ]);
  };

  const handleDeleteCategory = (id: string) => {
    setEditedCategories(editedCategories.filter(cat => cat.id !== id));
    if (!id.includes('new-')) {
      dispatch(deleteCategory(id));
    }
  };

  const handleUpdateCategory = (id: string, updates: Partial<CategoryForm>) => {
    setEditedCategories(categories =>
      categories.map(cat =>
        cat.id === id ? { ...cat, ...updates } : cat
      )
    );
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Manage Categories"
    >
      <div className="space-y-4">
        {editedCategories.map((category) => (
          <div key={category.id} className="flex items-center gap-4">
            <Input
              value={category.name}
              onChange={(e) => handleUpdateCategory(category.id, { name: e.target.value })}
              placeholder="Category name"
              className="flex-1"
            />

            <ColorPicker
              id={category.id}
              value={category.color}
              onChange={(color) => handleUpdateCategory(category.id, { color })}
            />

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleDeleteCategory(category.id)}
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={handleAddCategory}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Button>

        <div className="flex justify-end gap-2 pt-4">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}