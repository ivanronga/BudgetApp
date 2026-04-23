# Home Renovation Budget Tracker - Quick Start Guide

## 🎯 Getting Started

The application is already running at `http://localhost:5173/`. It comes with sample data pre-loaded to help you understand how it works.

## 📊 Dashboard Overview

At the top of the screen, you'll see the **Dashboard** with four key metrics:

1. **Original Estimate** (Blue) - Total of all predicted prices for budgeted items
2. **Total Spent** (Purple) - Sum of all actual expenses (including unexpected)
3. **Total Variance** (Color-coded) - How much you're over/under budget
4. **Unexpected Costs** (Orange) - Sum of items marked outside original budget

The **Budget Status Bar** shows your spending as a percentage of your budgeted amount.

## 🏗️ Working with Categories

### View Categories
The left sidebar shows all your categories. Click any category to view its details on the right.

### Add New Category
1. Scroll down in the left sidebar
2. Click **"Add New Category"** button
3. Enter category name (required) and optional description
4. Click **"Add Category"**

### Sample Categories
The app comes with 3 sample categories:
- **Kitchen**: Cabinets, Countertops, Island Addition
- **Flooring**: Hardwood, Tile
- **Plumbing**: Fixtures, Pipe Repairs

## 📋 Managing Items

### Add Item
1. Select a category from the left sidebar
2. Click **"Add Item to [Category Name]"** button
3. Fill in the form:
   - **Item Name**: What you're buying (e.g., "Granite Countertop")
   - **Predicted Price**: Original estimate
   - **Actual Price**: What you actually paid
   - **Outside Original Budget**: Check if this item wasn't in the original plan
   - **Notes**: Optional description

### Edit Item
1. Hover over an item row - you'll see a pencil icon
2. Click the **edit icon** to open edit mode
3. Change any fields
4. Click **"Save"** to confirm

### Delete Item
1. Hover over the item row
2. Click the **trash icon** to delete
3. The item is removed immediately

## 🎨 Color Coding System

Items are color-coded based on budget status:
- **Red background**: Over budget (Actual > Predicted)
- **Green background**: Under budget (Actual < Predicted)
- **Gray background**: On budget (Actual = Predicted)

## 📊 Understanding the Numbers

### Item-Level Variance
Shows $$ over/under for each item:
```
Predicted: $5,000 → Actual: $5,200 = +$200 (over budget)
Predicted: $3,000 → Actual: $2,800 = -$200 (under budget)
```

### Category Summary
At the bottom of each expanded category:
- **Budgeted**: Sum of predicted prices (for budgeted items only)
- **Spent (Budgeted)**: Actual cost of budgeted items
- **Unexpected Spent**: Cost of items marked "Outside Budget"
- **Total Variance**: Overall over/under for that category

### Dashboard Totals
- **Original Estimate**: Total across all categories (budgeted items)
- **Total Spent**: Everything (budgeted + unexpected)
- **Total Variance**: Total Spent - Original Estimate
- **Unexpected Costs**: Sum of all "unexpected" items

## 💾 Data Management

### Load Sample Data
Click the **"Load Sample Data"** button in the top right to reset to example data.

### Clear All Data
Click **"Clear All"** button to remove everything (⚠️ Cannot be undone!)

### Data Storage
- All data is saved in your browser's Local Storage
- Data persists when you close and reopen the browser
- Clearing browser cache/data will delete everything

## 📱 Responsive Design

The app works on:
- 💻 Desktop (full 3-column layout)
- 📱 Tablet (categories and details stack)
- 📱 Mobile (vertical layout)

## 🔄 Unexpected Items Explained

"Unexpected" items are expenses that weren't in your original budget. Examples:
- Contractor discovered hidden mold (budget: $0 → actual: $2,500)
- Decided to add kitchen island (budget: $0 → actual: $2,500)
- Had to replace old pipes (budget: $0 → actual: $1,500)

These are tracked separately and shown:
- In the "Unexpected/Outside Budget" section within categories
- With an orange dot indicator
- Separately in dashboard totals

### Why Separate Tracking?
- **Original Budget Variance**: Shows if you spent more on planned items
- **Total Variance**: Includes unexpected costs (true total spending)

This helps you see:
1. How well you managed your original budget
2. How much extra you spent on unplanned items
3. Your true project cost

## 📈 Example Workflow

### Starting a Renovation
1. Create a category for each area (Kitchen, Bathrooms, etc.)
2. Add items with predicted prices
3. As you make purchases, update actual prices
4. If something new comes up, mark it as "Unexpected"

### Monitoring Progress
- Check dashboard metrics weekly
- Watch the Budget Status Bar
- Review category summaries for problem areas
- Identify which items are over budget

### End of Project
- All items completed with final prices
- Dashboard shows total project cost
- Compare Original Estimate to Total Spent
- See how unexpected costs impacted the project

## ⚙️ Technical Notes

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (lightning fast!)
- **Styling**: Tailwind CSS
- **Storage**: Browser Local Storage (no server)
- **No Login**: Everything is local to your browser

## 🚀 Future Upgrades

When ready, this app can be upgraded to:
- Save to cloud (Supabase)
- Multiple users
- Mobile apps
- PDF exports
- Advanced analytics
- Budget templates

All without changing the core application logic!

## ❓ Troubleshooting

### Data Disappeared
- Check Local Storage settings in browser
- Try refreshing the page
- Clear cookies? → Data will be lost
- Use "Load Sample Data" to reset

### Item Not Saving
- Make sure item name is not empty
- Check that prices are valid numbers
- Try again - connection might be slow

### Browser Resets Don't Work
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check browser developer tools → Application → Local Storage

## 💡 Tips

1. **Estimate Accurately**: Better predictions = easier tracking
2. **Update Regularly**: Don't wait until the end to add prices
3. **Use Notes**: "Why?" matters - document unexpected costs
4. **Review Often**: Catch budget issues early
5. **Create Sub-Categories**: Use detailed categories for better insights

---

**Ready to start?** Load the sample data or create your first category!
