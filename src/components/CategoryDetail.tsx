import React, { useState } from 'react';
import type { Category, BudgetItem } from '../types';
import { AddItemForm } from './AddItemForm';
import { ItemList } from './ItemList';

interface CategoryDetailProps {
  category: Category;
  onUpdateItem: (categoryId: string, updatedItem: BudgetItem) => void;
  onDeleteItem: (categoryId: string, itemId: string) => void;
  onAddItem: (categoryId: string, item: Omit<BudgetItem, 'id'>) => void;
  onDeleteCategory: (categoryId: string) => void;
  onUpdateCategory: (categoryId: string, name: string, description: string) => void;
}

const inputClass =
  'w-full px-3 py-2 border border-secondary/30 rounded-md text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-neutral';

export const CategoryDetail: React.FC<CategoryDetailProps> = ({
  category,
  onUpdateItem,
  onDeleteItem,
  onAddItem,
  onDeleteCategory,
  onUpdateCategory,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(category.name);
  const [editDescription, setEditDescription] = useState(category.description ?? '');

  const handleEditOpen = () => {
    setEditName(category.name);
    setEditDescription(category.description ?? '');
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editName.trim()) {
      onUpdateCategory(category.id, editName.trim(), editDescription.trim());
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-4">
      {showAddForm ? (
        <AddItemForm
          categoryId={category.id}
          categoryName={category.name}
          onAddItem={item => {
            onAddItem(category.id, item);
            setShowAddForm(false);
          }}
          onCancel={() => setShowAddForm(false)}
        />
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-tertiary text-primary font-semibold px-5 py-3 rounded-md hover:brightness-110 transition-all text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add Item to {category.name}
        </button>
      )}

      <div className="bg-surface rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-secondary/10">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editName}
                onChange={e => setEditName(e.target.value)}
                className={inputClass}
                autoFocus
              />
              <textarea
                value={editDescription}
                onChange={e => setEditDescription(e.target.value)}
                placeholder="Description (optional)"
                className={inputClass}
                rows={2}
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-5 py-2 text-sm font-semibold bg-tertiary text-primary rounded-md hover:brightness-110 transition-all"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-between">
              <div>
                <h2
                  className="text-primary m-0"
                  style={{ fontSize: '1.1rem', fontWeight: 700 }}
                >
                  {category.name}
                </h2>
                {category.description && (
                  <p className="text-secondary text-sm mt-0.5">{category.description}</p>
                )}
              </div>
              <div className="flex gap-1">
                <button
                  onClick={handleEditOpen}
                  className="p-2 text-secondary hover:text-primary hover:bg-neutral rounded-md transition-colors"
                  title="Edit category"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => onDeleteCategory(category.id)}
                  className="p-2 text-secondary hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  title="Delete category"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
        <ItemList
          items={category.items}
          categoryId={category.id}
          onUpdateItem={onUpdateItem}
          onDeleteItem={onDeleteItem}
        />
      </div>
    </div>
  );
};
