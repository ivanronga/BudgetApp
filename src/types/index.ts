// Data types for the Home Renovation Budget Tracker

export interface BudgetItem {
  id: string;
  categoryId: string;
  name: string;
  quantity: number;
  unit?: string;
  predictedPrice: number; // price per unit
  actualPrice: number;    // price per unit
  isUnexpected: boolean;
  isPaid: boolean;
  phase: 1 | 2;
  createdAt: string;
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  items: BudgetItem[];
}

export interface BudgetSummary {
  originalEstimate: number;
  totalSpent: number;
  variance: number;
  budgetedVariance: number; // Variance excluding unexpected items
  unexpectedTotal: number;
  totalPaid: number;
}
