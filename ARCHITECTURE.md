# Architecture & Development Guide

## Project Architecture

```
┌─────────────────────────────────────┐
│          PRESENTATION LAYER         │
│     (React Components)              │
│  ├─ Dashboard.tsx                   │
│  ├─ CategoryList/Detail.tsx         │
│  ├─ ItemList/ItemRow.tsx            │
│  └─ AddCategoryForm/AddItemForm.tsx │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│       BUSINESS LOGIC LAYER          │
│    (Services & Calculations)        │
│  ├─ storageService.ts               │
│  │  ├─ storageService (I/O)        │
│  │  ├─ budgetCalculations          │
│  │  └─ utils (formatting, etc.)    │
│  └─ mockData.ts                     │
└────────────┬────────────────────────┘
             │
┌────────────▼────────────────────────┐
│      DATA ACCESS LAYER              │
│   (Currently: Local Storage)        │
│   (Future: Supabase/REST API)       │
└─────────────────────────────────────┘
```

## Component Hierarchy

```
App (State Management)
├── Dashboard
│   └── Shows 4 metrics
│
└── Main Layout (Grid)
    ├── CategoryList (Left Sidebar)
    │   ├── AddCategoryForm
    │   └── Category Buttons
    │
    └── CategoryDetail (Right Panel)
        ├── AddItemForm (conditional)
        └── ItemList
            ├── Budgeted Items Section
            │   └── ItemRow[] (with edit/delete)
            ├── Unexpected Items Section
            │   └── ItemRow[] (with edit/delete)
            └── Category Summary Stats
```

## Data Flow

### Adding a Category
```
AddCategoryForm.tsx
  ↓ (form submit)
App.handleAddCategory()
  ↓ (creates ID, generates object)
storageService.saveCategories(categories)
  ↓ (writes to localStorage)
setCategories() → Re-render with new category
```

### Updating an Item
```
ItemRow.tsx (edit mode)
  ↓ (click save)
App.handleUpdateItem(categoryId, updatedItem)
  ↓ (finds category, updates item in array)
storageService.saveCategories(categories)
  ↓ (persists to localStorage)
setCategories() → ItemList re-renders with new data
```

### Dashboard Calculation
```
categories[] → budgetCalculations.calculateBudgetSummary()
  ↓ (loops through all categories and items)
BudgetSummary object
  ↓ (passed to Dashboard)
Dashboard renders metrics
```

## Key Files & Their Responsibilities

### `src/App.tsx`
- **Responsibility**: Central state management and orchestration
- **State**: categories[], selectedCategoryId, isInitialized
- **Methods**: 
  - `handleAddCategory()` - Create new category
  - `handleAddItem()` - Add item to category
  - `handleUpdateItem()` - Modify existing item
  - `handleDeleteItem()` - Remove item
  - `handleResetData()` - Load sample data
  - `handleClearData()` - Delete all data
- **Key Logic**: 
  - Initialize with localStorage on mount
  - Save to localStorage on category change
  - Calculate budget summary

### `src/services/storageService.ts`
Three main exports:

#### `storageService` - Data Persistence
```typescript
getCategories()      // Read from localStorage
saveCategories()     // Write to localStorage
clearData()          // Delete all data
initializeData()     // Set initial data if empty
```

#### `budgetCalculations` - Business Logic
```typescript
calculateCategoryTotals()    // Category-level math
calculateBudgetSummary()     // Dashboard metrics
getItemStatus()              // Color determination
```

#### `utils` - Helpers
```typescript
generateId()         // UUID generation
formatCurrency()     // $1,234.56 format
getVarianceColor()   // CSS class for color
getVarianceBgColor() // CSS class for background
```

### `src/components/` - React Components
Each component is focused and reusable:

| Component | Props | Responsibilities |
|-----------|-------|------------------|
| Dashboard | summary: BudgetSummary | Display 4 metrics, status bar |
| CategoryList | categories[], onUpdateItem, onDeleteItem | Show all categories, expand/collapse |
| CategoryDetail | category, handlers | Display category header and items |
| ItemList | items[], categoryId, callbacks | Separate budgeted/unexpected, show totals |
| ItemRow | item, categoryId, callbacks | Display item, edit, delete |
| AddCategoryForm | onAddCategory | Form for new category |
| AddItemForm | categoryId, categoryName, callbacks | Form for new item |

### `src/types/index.ts`
TypeScript interfaces:
```typescript
BudgetItem    // Individual expense item
Category      // Group of items
BudgetSummary // Dashboard metrics
```

### `src/data/mockData.ts`
Sample data for testing. Structure mirrors types:
```typescript
Category {
  id, name, description, createdAt
  items: BudgetItem[]
}
```

## State Management Pattern

### App.tsx maintains single source of truth:
```typescript
categories: Category[] // All data
selectedCategoryId: string | null // UI state
isInitialized: boolean // Lifecycle flag
```

### Updates follow immutable pattern:
```typescript
// ❌ Don't mutate directly
categories[0].name = "new name"

// ✅ Do create new objects
setCategories(
  categories.map(cat => 
    cat.id === targetId 
      ? { ...cat, name: "new name" }
      : cat
  )
)
```

## Adding New Features

### Example: Add "Budget Warnings"

1. **Add to Component** (Dashboard.tsx):
```typescript
{summary.variance > summary.originalEstimate * 0.15 && (
  <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4">
    ⚠️ You're over 15% of your budget!
  </div>
)}
```

2. **Or Add to Calculations** (storageService.ts):
```typescript
export const budgetCalculations = {
  // ... existing code ...
  
  shouldWarn: (variance: number, estimatedBudget: number): boolean => {
    return variance > estimatedBudget * 0.15;
  },
};
```

### Example: Export to CSV

1. **Add Helper Function**:
```typescript
// utils/export.ts
export const exportToCSV = (categories: Category[]): string => {
  const headers = ["Category", "Item", "Predicted", "Actual", "Variance"];
  const rows = categories.flatMap(cat =>
    cat.items.map(item => [
      cat.name, item.name, item.predictedPrice,
      item.actualPrice, item.actualPrice - item.predictedPrice
    ])
  );
  return [headers, ...rows].map(r => r.join(",")).join("\n");
};
```

2. **Add Button to App**:
```typescript
<button onClick={() => {
  const csv = exportToCSV(categories);
  // Trigger download...
}}>
  Export to CSV
</button>
```

## Migrating to Supabase

The architecture is designed for easy database migration:

### Current (Local Storage)
```typescript
export const storageService = {
  getCategories: (): Category[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
};
```

### After Migration (Supabase)
```typescript
import { supabase } from './supabase';

export const storageService = {
  getCategories: async (): Promise<Category[]> => {
    const { data } = await supabase
      .from('categories')
      .select('*, items(*)')
      .order('createdAt', { ascending: false });
    return data || [];
  },

  saveCategories: async (categories: Category[]): Promise<void> => {
    for (const category of categories) {
      await supabase.from('categories').upsert(category);
      // Handle items separately
      for (const item of category.items) {
        await supabase.from('items').upsert(item);
      }
    }
  },
};
```

Key benefit: **App.tsx doesn't need to change!** Just update the service layer.

## Performance Optimizations

### Current Implementation
✅ Efficient re-renders (only affected components update)
✅ TypeScript prevents bugs
✅ Vite provides fast builds
✅ Local storage is instant (no network delay)

### Future Optimizations
- 🔲 useMemo for expensive calculations
- 🔲 useCallback for handler stability
- 🔲 Code splitting for large apps
- 🔲 Virtual scrolling for 1000+ items
- 🔲 Tanstack Query for server state

## Testing Strategy

### Unit Tests (storageService)
```typescript
describe('budgetCalculations', () => {
  it('calculates variance correctly', () => {
    const summary = budgetCalculations.calculateBudgetSummary([...]);
    expect(summary.variance).toBe(500);
  });
});
```

### Component Tests (Dashboard)
```typescript
describe('Dashboard', () => {
  it('displays correct currency format', () => {
    render(<Dashboard summary={{...}} />);
    expect(screen.getByText('$5,200.00')).toBeInTheDocument();
  });
});
```

## Styling (Tailwind CSS)

### Key Classes Used
- `bg-gradient-to-br`: Gradients
- `shadow-lg`: Shadows
- `rounded-lg`: Borders
- `transition-colors`: Animations
- Responsive: `md:grid-cols-2 lg:grid-cols-3`

### Color Scheme
- **Budget**: Blue (primary actions)
- **Over**: Red (warning)
- **Under**: Green (success)
- **Unexpected**: Orange (notice)
- **Background**: Slate (neutrals)

### Adding Custom Styles
```typescript
// In component
className="my-custom-class"

// In index.css
@layer components {
  .my-custom-class {
    @apply px-4 py-2 bg-blue-500 rounded-lg;
  }
}
```

## Debugging Tips

### Check State in Browser
```javascript
// In browser console
localStorage.getItem('home_renovation_budget_data')
```

### Add Console Logs
```typescript
useEffect(() => {
  console.log('Categories updated:', categories);
}, [categories]);
```

### React DevTools
- Install React DevTools extension
- View component tree
- Inspect props and state
- Performance profiling

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Data not persisting | Clear cache, check localStorage is enabled |
| Category not showing | Verify category ID is correct |
| Calculations wrong | Check item prices are numbers |
| Styling broken | Rebuild Tailwind with `npm run dev` |
| Slow performance | Profile with React DevTools |

---

**Ready to develop?** Pick a feature and start coding!
