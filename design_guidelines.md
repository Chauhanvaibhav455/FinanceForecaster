# Personal Finance Prediction System - Design Guidelines

## Design Approach: Data-Focused Dashboard System

**Selected Approach:** Design system approach using **Material Design** principles, optimized for data visualization and financial applications. This provides clarity, strong visual hierarchy, and proven patterns for dashboard interfaces.

**Key Principles:**
- Data clarity and immediate comprehension
- Clean information architecture
- Functional precision over decorative elements
- Trust-building through professional presentation

---

## Core Design Elements

### A. Typography
**Font Family:** Inter or Roboto via Google Fonts CDN
- **Headings (H1-H2):** 2xl-3xl, font-semibold (Dashboard title, page headers)
- **Metrics/Numbers:** 3xl-4xl, font-bold (Income, Expenses, Balance displays)
- **Body Text:** base, font-normal (Transaction descriptions, form labels)
- **Small/Secondary:** sm, font-medium (Categories, dates, helper text)

### B. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, and 8 (e.g., p-4, gap-6, mt-8)
- Container: max-w-7xl mx-auto px-4
- Card padding: p-6
- Section spacing: mb-8
- Grid gaps: gap-4 to gap-6

**Layout Structure:**
- Fixed top navigation bar (h-16)
- Sidebar navigation (optional, w-64 on desktop, hidden on mobile)
- Main content area with responsive grid

---

## Component Library

### Navigation
**Top Navbar:**
- Full-width, fixed position with shadow
- Logo/app name on left
- Navigation links centered or right-aligned
- Mobile: Hamburger menu icon

### Dashboard Layout
**Metrics Cards (3-column grid on desktop, stack on mobile):**
- Large number display (income/expenses/balance)
- Label below number
- Optional trend indicator (↑↓ arrows with percentage)
- Distinct card elevation with rounded corners

**Chart Section:**
- Full-width or 2/3 width card
- Clear title and time period selector
- Recharts implementation with clean axis labels
- Grid lines for readability

### Transaction List
**List Layout:**
- Table view on desktop with columns: Date, Description, Category, Amount, Type
- Card-based layout on mobile (stacked)
- Alternating row backgrounds for readability
- Category badges with rounded design
- Amount color-coding: green for income, red for expenses

### Add Transaction Form (Modal)
**Form Structure:**
- Modal overlay with centered card (max-w-md)
- Form fields with clear labels above inputs
- Input fields: full-width with border, rounded corners, focus states
- Category dropdown/select
- Date picker input
- Submit and Cancel buttons at bottom
- Form validation feedback inline

### Prediction Display
**Mock Prediction Card:**
- Prominent card placement on dashboard
- "Predict Future Balance" button (primary style)
- Results display: projected balance with timeframe
- Simple visualization (bar or line indicating trend)
- Disclaimer text in small font

---

## Component Specifications

### Cards
- Background: white (or elevated surface)
- Border radius: rounded-lg
- Shadow: shadow-md for elevated feel
- Padding: p-6

### Buttons
**Primary (CTA):**
- Solid background, medium-large padding (px-6 py-3)
- Rounded corners (rounded-md)
- Font weight: font-semibold

**Secondary:**
- Outlined style or subtle background
- Same size as primary

### Form Inputs
- Border: 2px solid with focus ring
- Rounded: rounded-md
- Padding: px-4 py-2
- Full-width within form context

### Icons
**Library:** Heroicons via CDN
- Navigation icons (home, list, plus)
- Category icons for transactions
- Trend arrows for metrics
- Size: 20-24px for inline, 32px for feature icons

---

## Responsive Behavior

**Desktop (lg:):**
- 3-column metric cards
- Side-by-side chart and secondary info
- Table view for transactions

**Tablet (md:):**
- 2-column metrics
- Stacked chart sections
- Simplified table or card view

**Mobile (base):**
- Single column everything
- Hamburger navigation
- Card-based transaction list
- Full-width forms

---

## Data Visualization (Recharts)

**Chart Configuration:**
- Line or bar chart for spending trends
- X-axis: Time periods (months/weeks)
- Y-axis: Currency values with proper formatting
- Tooltip on hover with detailed breakdown
- Legend if showing multiple data series
- Subtle grid lines for reference

---

## Critical Implementation Notes

- **No hero sections** - This is a dashboard application
- **Immediate data access** - Metrics visible without scrolling
- **LocalStorage integration** - All data persists seamlessly
- **Loading states** - Skeleton screens for data fetching (even if mock)
- **Empty states** - Helpful messaging when no transactions exist
- **Form validation** - Inline error messages in red
- **Accessibility** - Proper ARIA labels for screen readers, keyboard navigation support

**Future AI Integration Hook:**
- Reserve clear space in dashboard for prediction results
- Design prediction card to accommodate dynamic data
- Use mock data structure that mirrors expected API response format