# Home Renovation Budget Tracker

A modern web application for managing home renovation budgets using React, Vite, and Tailwind CSS. Track categories, items, predicted vs actual prices, and identify budget overruns with ease.

## Features

✨ **Dashboard Metrics**
- **Original Estimate**: Sum of all initial predicted prices
- **Total Spent**: Sum of all actual prices
- **Variance**: Total difference between predicted and actual spending
- **Unexpected Costs**: Costs marked as outside original budget
- **Budget Status Bar**: Visual indicator of spending vs budget

📑 **Category Management**
- Create unlimited categories (e.g., Kitchen, Flooring, Plumbing)
- Edit and delete categories
- Expandable accordion-style interface
- Category-level summaries

📊 **Item Tracking**
- Add items with predicted and actual prices
- Mark items as "unexpected" (outside original budget)
- Edit and delete items inline
- Color-coded status indicators:
  - 🔴 Red: Over budget
  - 🟢 Green: Under budget
  - ⚪ Gray: On budget
- Individual item notes and descriptions

💾 **Data Persistence**
- Local Storage for data persistence
- Load sample data for testing
- Clear all data option
- Ready for Supabase migration (service layer architecture)

🎨 **Modern UI**
- Tailwind CSS for clean, responsive design
- Dark-aware color scheme
- Mobile-friendly layout
- Smooth transitions and hover effects
- Accessible form inputs and buttons

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Budget metrics display
│   ├── CategoryList.tsx # Category selector and list
│   ├── CategoryDetail.tsx # Category detail view with items
│   ├── ItemList.tsx     # Items within category
│   ├── ItemRow.tsx      # Individual item row with edit/delete
│   ├── AddCategoryForm.tsx
│   ├── AddItemForm.tsx
│   └── index.ts         # Component exports
├── services/
│   └── storageService.ts # Storage operations & calculations
├── data/
│   └── mockData.ts      # Sample data for testing
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main app component with state management
├── App.css              # App styles
├── index.css            # Tailwind CSS setup
└── main.tsx             # Entry point
```

## Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm 10.5+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at `http://localhost:5173/`

## Usage

### Creating a Category
1. Click "Add New Category" button
2. Enter category name and optional description
3. Click "Add Category"

### Adding Items
1. Select a category from the left sidebar
2. Click "Add Item to [Category Name]"
3. Fill in:
   - Item name
   - Predicted price (original estimate)
   - Actual price (what you actually spent)
   - Check "Outside Original Budget" if it's an unexpected expense
   - Optional notes
4. Click "Add Item"

### Editing Items
1. Hover over an item row
2. Click the edit (pencil) icon
3. Modify the fields
4. Click "Save"

### Deleting Items
1. Hover over an item row
2. Click the delete (trash) icon to remove

### Managing Data
- **Load Sample Data**: Resets to example data for testing
- **Clear All**: Removes all data (cannot be undone)

## Data Structure

### BudgetItem
```typescript
{
  id: string;
  categoryId: string;
  name: string;
  predictedPrice: number;
  actualPrice: number;
  isUnexpected: boolean;
  createdAt: string;
  notes?: string;
}
```

### Category
```typescript
{
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  items: BudgetItem[];
}
```

### BudgetSummary
```typescript
{
  originalEstimate: number;
  totalSpent: number;
  variance: number;
  budgetedVariance: number;
  unexpectedTotal: number;
}
```

## Calculations

- **Category Budgeted**: Sum of predicted prices (excluding unexpected items)
- **Category Spent**: Sum of actual prices
- **Category Variance**: Spent - Budgeted
- **Original Estimate**: Total budgeted for all categories
- **Total Spent**: Sum of all actual expenses (including unexpected)
- **Variance**: Total Spent - Original Estimate
- **Unexpected Total**: Sum of actual prices for items marked "unexpected"

## Future Enhancements

### Database Migration
The service layer (`storageService.ts`) is designed to easily support database migration:

```typescript
// Replace localStorage calls with API calls
// Example for Supabase:
export const storageService = {
  getCategories: async () => {
    const { data } = await supabase.from('categories').select('*');
    return data;
  },
  // ... etc
};
```

### Planned Features
- 🔐 User authentication
- 📱 Mobile app
- 📊 Advanced charts and analytics
- 🎬 Budget animations and transitions
- 🏷️ Category templates
- 📧 Export to PDF/CSV
- 👥 Multi-user collaboration
- 💰 Reconciliation tools

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite 5**: Fast build tool
- **Tailwind CSS**: Utility-first CSS
- **Local Storage API**: Data persistence

## Development

### Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Environment Variables
No environment variables required for default setup with Local Storage.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Notes

- All data is stored locally in your browser's Local Storage
- Data persists across browser sessions
- Clear browser data/cache will remove stored budget data
- Ready for backend integration when scaling

## Support

For issues, questions, or suggestions, please refer to the component documentation or service layer code for integration assistance.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
