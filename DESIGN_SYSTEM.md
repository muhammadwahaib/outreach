# Modern Design System - Outreach CRM

## 🎨 Overview

A professional, modern design system built with CSS variables and React components for the Outreach CRM application.

## 📦 Components

### Core Components

1. **Button** (`components/Button.jsx`)
   - Variants: primary, secondary, success, danger, warning, ghost
   - Sizes: sm, md, lg
   - Loading states
   - Icon support

2. **Input** (`components/Input.jsx`)
   - Text, textarea, select support
   - Error states
   - Helper text
   - Label with required indicator

3. **Card** (`components/Card.jsx`)
   - Header with title/subtitle
   - Action buttons
   - Padding control
   - Variants: compact, bordered, elevated

4. **Modal** (`components/Modal.jsx`)
   - Backdrop click to close
   - Smooth animations
   - Responsive sizing
   - Header with close button

5. **Toast** (`components/Toast.jsx`)
   - Types: success, error, warning, info
   - Auto-dismiss
   - Stackable notifications
   - Icon indicators

6. **LoadingSpinner** (`components/LoadingSpinner.jsx`)
   - Multiple sizes
   - Skeleton loaders
   - Table skeletons

7. **SearchInput** (`components/SearchInput.jsx`)
   - Search icon
   - Clear button
   - Placeholder support

## 🎨 Design Tokens

### Colors
- Primary: `#6366f1` (Indigo)
- Success: `#10b981` (Green)
- Warning: `#f59e0b` (Amber)
- Error: `#ef4444` (Red)
- Info: `#3b82f6` (Blue)

### Typography
- Font Family: System fonts stack
- Sizes: xs (12px) to 4xl (36px)
- Weights: 400, 500, 600, 700

### Spacing
- Scale: 4px, 8px, 16px, 24px, 32px, 48px

### Shadows
- sm, md, lg, xl variants
- Subtle elevation system

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## 🚀 Usage Examples

### Button
```jsx
<Button variant="primary" size="md" loading={isLoading}>
  Submit
</Button>
```

### Input
```jsx
<Input
  label="Email"
  type="email"
  required
  error={errors.email}
  helperText="Enter your email address"
/>
```

### Card
```jsx
<Card title="Campaigns" subtitle="Manage your campaigns">
  <p>Content here</p>
</Card>
```

### Toast
```jsx
const toast = useToast();
toast.success('Campaign created successfully!');
```

## 🎯 Best Practices

1. **Consistency**: Always use design system components
2. **Accessibility**: Proper labels, ARIA attributes
3. **Performance**: Lazy load heavy components
4. **Responsive**: Test on all screen sizes
5. **Dark Mode**: CSS variables support future dark mode

## 📚 Component Library

All components are located in `src/components/` and follow consistent patterns:
- CSS modules for styling
- PropTypes for type checking (optional)
- Accessibility considerations
- Responsive by default


