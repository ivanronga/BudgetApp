import type { Category, BudgetSummary, BudgetItem } from '../types';

const STORAGE_KEY = 'home_renovation_budget_data';

// LocalStorage operations
export const storageService = {
  getCategories: (): Category[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveCategories: (categories: Category[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  clearData: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },

  initializeData: (initialData: Category[]): void => {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) {
      storageService.saveCategories(initialData);
    }
  },
};

// Budget calculations
export const budgetCalculations = {
  calculateCategoryTotals: (category: Category) => {
    const budgeted = category.items
      .filter(item => !item.isUnexpected)
      .reduce((sum, item) => sum + item.predictedPrice * (item.quantity ?? 1), 0);

    const spent = category.items
      .filter(item => !item.isUnexpected)
      .reduce((sum, item) => sum + item.actualPrice * (item.quantity ?? 1), 0);

    const unexpectedSpent = category.items
      .filter(item => item.isUnexpected)
      .reduce((sum, item) => sum + item.actualPrice * (item.quantity ?? 1), 0);

    return {
      budgeted,
      spent,
      unexpectedSpent,
      categoryVariance: spent - budgeted,
    };
  },

  calculateBudgetSummary: (categories: Category[]): BudgetSummary => {
    let originalEstimate = 0;
    let totalSpent = 0;
    let unexpectedTotal = 0;
    let totalPaid = 0;

    categories.forEach(category => {
      const { budgeted, spent, unexpectedSpent } =
        budgetCalculations.calculateCategoryTotals(category);
      originalEstimate += budgeted;
      totalSpent += spent + unexpectedSpent;
      unexpectedTotal += unexpectedSpent;
      totalPaid += category.items
        .filter(item => item.isPaid)
        .reduce((sum, item) => sum + item.actualPrice * (item.quantity ?? 1), 0);
    });

    const budgetedVariance = totalSpent - originalEstimate;

    return {
      originalEstimate,
      totalSpent,
      variance: totalSpent - originalEstimate,
      budgetedVariance,
      unexpectedTotal,
      totalPaid,
    };
  },

  getItemStatus: (item: BudgetItem): 'over' | 'under' | 'on-budget' => {
    if (item.actualPrice > item.predictedPrice) return 'over';
    if (item.actualPrice < item.predictedPrice) return 'under';
    return 'on-budget';
  },
};

// Utility functions
export const utils = {
  generateId: (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  },

  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat('en-IE', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  },

  getVarianceColor: (
    actual: number,
    predicted: number
  ): 'text-green-600' | 'text-red-600' | 'text-gray-600' => {
    if (actual > predicted) return 'text-red-600';
    if (actual < predicted) return 'text-green-600';
    return 'text-gray-600';
  },

  getVarianceBgColor: (
    actual: number,
    predicted: number
  ): 'bg-red-50' | 'bg-green-50' | 'bg-gray-50' => {
    if (actual > predicted) return 'bg-red-50';
    if (actual < predicted) return 'bg-green-50';
    return 'bg-gray-50';
  },
};
