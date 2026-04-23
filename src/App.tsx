import { useState, useEffect } from 'react';
import logo from './assets/logo.svg';
import './App.css';
import {
  Dashboard,
  AddCategoryForm,
  CategoryDetail,
} from './components';
import { ConfirmDialog } from './components/ConfirmDialog';
import type { Category, BudgetItem } from './types';
import {
  budgetCalculations,
  utils,
} from './services/storageService';
import { apiService } from './services/apiService';

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [excludePhase2, setExcludePhase2] = useState(false);
  const [deleteCategoryId, setDeleteCategoryId] = useState<string | null>(null);

  useEffect(() => {
    apiService.getCategories()
      .then(data => {
        setCategories(data);
        if (data.length > 0) setSelectedCategoryId(data[0].id);
      })
      .catch(err => setError(String(err)))
      .finally(() => setIsLoading(false));
  }, []);

  const handleAddCategory = async (newCategory: Omit<Category, 'id' | 'items'>) => {
    const category: Category = {
      ...newCategory,
      id: utils.generateId(),
      items: [],
    };
    await apiService.addCategory(category);
    setCategories(prev => [...prev, category]);
    setSelectedCategoryId(category.id);
  };

  const handleAddItem = async (categoryId: string, newItem: Omit<BudgetItem, 'id'>) => {
    const item: BudgetItem = { ...newItem, id: utils.generateId() };
    await apiService.addItem(item);
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId ? { ...cat, items: [...cat.items, item] } : cat
      )
    );
  };

  const handleUpdateItem = async (categoryId: string, updatedItem: BudgetItem) => {
    await apiService.updateItem(updatedItem);
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.map(item => item.id === updatedItem.id ? updatedItem : item) }
          : cat
      )
    );
  };

  const handleDeleteItem = async (categoryId: string, itemId: string) => {
    await apiService.deleteItem(itemId);
    setCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.filter(item => item.id !== itemId) }
          : cat
      )
    );
  };

  const handleUpdateCategory = async (categoryId: string, name: string, description: string) => {
    await apiService.updateCategory({ id: categoryId, name, description });
    setCategories(prev =>
      prev.map(cat => cat.id === categoryId ? { ...cat, name, description } : cat)
    );
  };

  const handleDeleteCategory = (categoryId: string) => {
    setDeleteCategoryId(categoryId);
  };

  const confirmDeleteCategory = async () => {
    if (!deleteCategoryId) return;
    const categoryId = deleteCategoryId;
    setDeleteCategoryId(null);
    await apiService.deleteCategory(categoryId);
    setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    setSelectedCategoryId(prev => {
      if (prev !== categoryId) return prev;
      const remaining = categories.filter(c => c.id !== categoryId);
      return remaining[0]?.id ?? null;
    });
  };

  const effectiveCategories = excludePhase2
    ? categories.map(cat => ({ ...cat, items: cat.items.filter(item => item.phase !== 2) }))
    : categories;

  const budgetSummary = budgetCalculations.calculateBudgetSummary(effectiveCategories);
  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral flex items-center justify-center">
        <p className="font-mono text-sm text-secondary">Loading…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-neutral flex items-center justify-center">
        <div className="bg-surface rounded-lg p-8 max-w-md text-center">
          <p className="text-red-600 font-semibold mb-2">Could not connect to API</p>
          <p className="font-mono text-xs text-secondary break-all">{error}</p>
          <p className="text-sm text-secondary mt-4">
            Check that <code>VITE_API_URL</code> is set in <code>.env</code> and the PHP API is reachable.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral py-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <header className="mb-8 flex justify-between items-center">
          <img src={logo} alt="Budget Tracker" className="h-15 w-auto" />
          <p className="text-secondary text-sm font-mono">Home renovation expenses</p>
        </header>

        {/* Phase 2 toggle */}
        <div className="mb-6 flex items-center gap-3">
          <button
            onClick={() => setExcludePhase2(prev => !prev)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border transition-colors ${
              excludePhase2
                ? 'bg-blue-500 text-white border-blue-500'
                : 'text-secondary border-secondary/30 hover:text-primary hover:border-primary/40'
            }`}
          >
            <span className="inline-block w-2 h-2 bg-blue-400 rounded-full" />
            {excludePhase2 ? 'Include Phase2' : 'Exclude Phase2'}
          </button>
        </div>

        {/* Dashboard */}
        <Dashboard summary={budgetSummary} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg p-6 sticky top-8">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="text-base font-bold text-primary">Categories</h2>
                <span className="font-mono text-xs text-secondary">{categories.length} total</span>
              </div>

              <div className="space-y-1 max-h-96 overflow-y-auto mb-4">
                {categories.length === 0 ? (
                  <p className="text-secondary text-sm text-center py-6">
                    No categories yet.
                  </p>
                ) : (
                  categories.map(cat => {
                    const effectiveCat = excludePhase2
                      ? { ...cat, items: cat.items.filter(item => item.phase !== 2) }
                      : cat;
                    const totals = budgetCalculations.calculateCategoryTotals(effectiveCat);
                    const isSelected = selectedCategoryId === cat.id;
                    const dimClass = isSelected ? 'text-neutral/50' : 'text-secondary';
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategoryId(cat.id)}
                        className={`w-full text-left px-4 py-3 rounded-md transition-colors font-medium text-sm ${
                          isSelected ? 'bg-primary text-neutral' : 'text-primary bg-gray-100 hover:bg-neutral'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{cat.name}</span>
                          <span className={`font-mono text-xs ${dimClass}`}>{cat.items.length} items</span>
                        </div>
                        {cat.items.length > 0 && (
                          <div className={`grid grid-cols-3 gap-1 mt-2 font-mono text-xs ${dimClass}`}>
                            <div>
                              <div className="uppercase tracking-wider" style={{ fontSize: '0.6rem' }}>Budgeted</div>
                              <div className={`font-semibold mt-0.5 ${isSelected ? 'text-neutral/80' : 'text-primary'}`}>
                                {utils.formatCurrency(totals.budgeted)}
                              </div>
                            </div>
                            <div>
                              <div className="uppercase tracking-wider" style={{ fontSize: '0.6rem' }}>Spent</div>
                              <div className={`font-semibold mt-0.5 ${
                                isSelected
                                  ? totals.spent > totals.budgeted ? 'text-red-300' : 'text-neutral/80'
                                  : utils.getVarianceColor(totals.spent, totals.budgeted)
                              }`}>
                                {utils.formatCurrency(totals.spent)}
                              </div>
                            </div>
                            <div>
                              <div className="uppercase tracking-wider" style={{ fontSize: '0.6rem' }}>Unexpected</div>
                              <div className={`font-semibold mt-0.5 ${isSelected ? 'text-orange-300' : 'text-orange-500'}`}>
                                {utils.formatCurrency(totals.unexpectedSpent)}
                              </div>
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="border-t border-secondary/10 pt-4">
                <AddCategoryForm onAddCategory={handleAddCategory} />
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2">
            {selectedCategory ? (
              <CategoryDetail
                category={selectedCategory}
                onUpdateItem={handleUpdateItem}
                onDeleteItem={handleDeleteItem}
                onAddItem={handleAddItem}
                onDeleteCategory={handleDeleteCategory}
                onUpdateCategory={handleUpdateCategory}
              />
            ) : (
              <div className="bg-surface rounded-lg p-12 text-center">
                <p className="text-secondary">
                  {categories.length === 0
                    ? 'Create a category to get started.'
                    : 'Select a category to view items.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      {deleteCategoryId && (
        <ConfirmDialog
          message="Delete this category and all its items?"
          onConfirm={confirmDeleteCategory}
          onCancel={() => setDeleteCategoryId(null)}
        />
      )}
    </div>
  );
}

export default App;
