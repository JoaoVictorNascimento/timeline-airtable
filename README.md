# Timeline Component

An interactive React component for timeline visualization with temporal window navigation and automatic lane assignment system.

## What I liked about the implementation

### 🎯 **Smart Lane System**
- The `assignLanes()` algorithm is elegant and efficient, automatically organizing items into lanes based on temporal conflicts
- Uses a greedy approach that works well for most use cases
- Clean and well-documented code that's easy to understand and maintain

### 🖼️ **Attractive Visual Design**
- Colorful gradients that visually differentiate each lane (`from-emerald-500 to-green-500`, `from-indigo-500 to-purple-600`, etc.)
- Subtle but effective animations (hover with `transform`, `transition-all duration-200`)
- Consistent color system that works well for both visualization and accessibility

### 🔧 **Temporal Window Navigation**
- Smart implementation that shows only a 90-day window at a time
- Smooth navigation with 30-day steps
- Precise calculations to determine navigation boundaries (`canGoBack`, `canGoForward`)

### 📱 **Thoughtful Responsiveness**
- Informative tooltips using Radix UI for better accessibility
- Text that adapts to screen size (`hidden sm:block`)
- Layout that works well across different resolutions

### ⚡ **Optimized Performance**
- Smart use of `useMemo` for complex date calculations
- Efficient filters that only render items visible in the current window
- Simple data structure that enables fast operations

## What I would change if doing it again

### 📊 **Scalability Improvements**
- **Virtualization**: For large datasets (>1000 items), I would implement virtualization to render only visible items
- **Optimized Lane Algorithm**: Current algorithm is O(n×m) where m is the number of lanes. For many items, I'd explore a more efficient algorithm using data structures like interval trees

### 🎨 **More Flexible Design System**
- **Themes**: Implement a more robust theming system with CSS variables or styled-components
- **Color Customization**: Allow lane color customization via props
- **Visual Density**: Options to adjust density (compact, normal, spacious)

### 🔍 **Advanced Features**
- **Temporal Zoom**: Zoom levels (days, weeks, months, years)
- **Search and Filters**: Search system by name and filters by categories/tags
- **Multiple Selection**: Ability to select multiple items
- **Drag & Drop**: Allow item repositioning by dragging

### 📊 **Better State Management**
- **Context API or Zustand**: For larger applications, move state to a more robust manager

### 🧪 **Testing Architecture**
- **Separation of Concerns**: Better separate business logic from visual components
- **Custom Hooks**: Extract temporal navigation logic into reusable hooks

## How I made design decisions

### 🎨 **Visual Inspiration**
- **GitHub Projects**: Inspiration for horizontal lane system
- **Google Calendar**: Reference for temporal navigation and event visualization
- **Notion Timeline**: Inspiration for informative tooltips and clean design
- **Gantt Charts**: Concepts of temporal bars and task overlapping

### 🏗️ **Architectural Decisions**

#### **Lane System**
- I chose a simple greedy algorithm instead of more complex algorithms (like bin packing) because:
  - It's easier to understand and debug
  - Adequate performance for most cases
  - Produces visually pleasing results

#### **Temporal Windows**
- 90 days per window because:
  - Provides sufficient context without visual overload
  - 30-day steps create intuitive navigation
  - Balance between performance and usability

#### **Technology Choices**
- **Tailwind CSS**: Fast development and consistent design system
- **Radix UI**: Accessible and well-tested components for tooltips
- **React Hooks**: Simple local state appropriate for component scope

### 🎯 **Applied UX Principles**
- **Progressive Disclosure**: Basic information visible, details on hover/tooltip
- **Visual Affordances**: Clearly identifiable buttons, obvious disabled states
- **Immediate Feedback**: Hover effects and transitions that confirm interactions
- **Information Density**: Maximum useful information without visual pollution

## How I would test this with more time

### 🧪 **Unit Tests**
```javascript
// Examples of tests I would implement:

// Algorithm logic
describe('assignLanes', () => {
  test('should handle overlapping items correctly')
  test('should minimize number of lanes')
  test('should handle edge cases (same start/end dates)')
})

// Temporal calculations
describe('Timeline calculations', () => {
  test('should calculate correct window boundaries')
  test('should handle timezone differences')
  test('should validate date ranges')
})
```

### 🎭 **Component Tests**
```javascript
// Using Testing Library
describe('Timeline Component', () => {
  test('should render all items in current window')
  test('should enable/disable navigation buttons correctly')
  test('should show correct date ranges')
  test('should handle empty data gracefully')
})
```

### 🚀 **Performance Tests**
- **Benchmarks**: Test with 100, 1k, 10k items to identify bottlenecks
- **Memory Leaks**: Check if re-renders cause memory leaks
- **Bundle Size**: Analyze dependency impact on final size

### 👥 **Usability Tests**
- **A/B Testing**: Different navigation layouts
- **Accessibility**: Tests with screen readers and keyboard navigation
- **Device Testing**: Behavior across different screen sizes and devices

### 🔧 **Integration Tests**
- **API Integration**: How the component behaves with real API data
- **Error Handling**: Behavior with malformed data or unstable connections
- **State Management**: Integration with different state systems (Redux, Context, etc.)

### 📊 **Data Tests**
```javascript
// Edge cases I would test:
- Items with 1-day duration
- Projects lasting years
- Many simultaneous items (>50 on same date)
- Invalid or future dates
- Different timezones
```

### 🎯 **Quality Metrics**
- **Core Web Vitals**: LCP, FID, CLS
- **Accessibility Score**: Lighthouse audit >95
- **Cross-browser**: Chrome, Firefox, Safari, Edge
- **Performance Budget**: <100kb bundle size

---

## Technologies Used

- **React** 18.0.0 - Main framework
- **Tailwind CSS** 3.4.0 - Styling
- **Radix UI** - Accessible components (Tooltips)
- **Parcel** - Development bundler

## How to run

```bash
npm install
npm run dev
```
