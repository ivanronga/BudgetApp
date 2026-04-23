import type { Category, BudgetItem } from '../types';

const BASE = import.meta.env.VITE_API_URL as string;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export const apiService = {
  getCategories(): Promise<Category[]> {
    return request<Category[]>('/categories.php');
  },

  addCategory(category: Category): Promise<void> {
    return request<void>('/categories.php', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  },

  deleteCategory(id: string): Promise<void> {
    return request<void>(`/categories.php?id=${id}`, { method: 'DELETE' });
  },

  updateCategory(category: { id: string; name: string; description?: string }): Promise<void> {
    return request<void>('/categories.php?action=update', {
      method: 'POST',
      body: JSON.stringify(category),
    });
  },

  addItem(item: BudgetItem): Promise<void> {
    return request<void>('/items.php', {
      method: 'POST',
      body: JSON.stringify(item),
    });
  },

  updateItem(item: BudgetItem): Promise<void> {
    return request<void>('/items.php?action=update', {
      method: 'POST',
      body: JSON.stringify(item),
    });
  },

  deleteItem(id: string): Promise<void> {
    return request<void>(`/items.php?id=${id}`, { method: 'DELETE' });
  },
};
