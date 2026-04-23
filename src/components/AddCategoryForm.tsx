import React, { useState } from 'react';
import type { Category } from '../types';

interface AddCategoryFormProps {
  onAddCategory: (category: Omit<Category, 'id' | 'items'>) => void;
}

export const AddCategoryForm: React.FC<AddCategoryFormProps> = ({ onAddCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onAddCategory({
        name: formData.name,
        description: formData.description,
        createdAt: new Date().toISOString(),
      });
      setFormData({ name: '', description: '' });
      setIsOpen(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2 border border-secondary/30 rounded-md text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-surface';

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-secondary border border-secondary/30 rounded-md hover:text-primary hover:border-primary/40 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        New Category
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="block font-mono text-xs tracking-widest text-secondary uppercase mb-1.5">
          Name *
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={e => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Kitchen, Flooring"
          className={inputClass}
          required
          autoFocus
        />
      </div>
      <div>
        <label className="block font-mono text-xs tracking-widest text-secondary uppercase mb-1.5">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
          placeholder="Optional"
          className={inputClass}
          rows={2}
        />
      </div>
      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={() => { setIsOpen(false); setFormData({ name: '', description: '' }); }}
          className="flex-1 py-2 text-sm font-medium text-secondary hover:text-primary transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2 text-sm font-semibold bg-tertiary text-primary rounded-md hover:brightness-110 transition-all"
        >
          Add Category
        </button>
      </div>
    </form>
  );
};
