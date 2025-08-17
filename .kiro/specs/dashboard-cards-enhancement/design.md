# Design Document

## Overview

This design document outlines the implementation of two new dashboard cards for the ISHO.tech admin dashboard: "Organization Information" and "Volunteer Information". These cards will integrate with the existing Convex backend to display real-time counts of active organizations and volunteers, following the exact visual and structural patterns of the current six dashboard cards.

## Architecture

### Current Dashboard Structure
The dashboard uses a responsive grid layout with static cards that display information and provide navigation. The new cards will be purely informational, displaying live data from the Convex backend without navigation functionality.

### Integration Points
- **Frontend**: Next.js 15.2.4 with React 19, TypeScript, and Tailwind CSS
- **Backend**: Convex deployment `expert-partridge-286`
- **Data Flow**: Client-side data fetching with loading states and error handling
- **Styling**: Consistent with existing card pattern using Tailwind utility classes

## Components and Interfaces

### Dashboard Card Structure
Each card follows this exact pattern:
```tsx
<div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
  <div className="flex items-center mb-4">
    <div className="w-10 h-10 bg-[COLOR]-600 rounded-lg flex items-center justify-center mr-4">
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Icon Path */}
      </svg>
    </div>
    <h3 className="text-xl font-semibold text-white">[TITLE]</h3>
  </div>
  <p className="text-gray-400">[DESCRIPTION]</p>
</div>
```

### New Card Specifications

#### Organization Information Card
- **Position**: 7th card in the grid
- **Icon Background**: `bg-teal-600`
- **Icon**: Building/organization SVG icon
- **Title**: "Organization Information"
- **Description**: Dynamic count display: "X Active Organizations"
- **Functionality**: Static display card (no navigation)

#### Volunteer Information Card
- **Position**: 8th card in the grid
- **Icon Background**: `bg-indigo-600`
- **Icon**: Users/people SVG icon
- **Title**: "Volunteer Information"
- **Description**: Dynamic count display: "X Active Volunteers"
- **Functionality**: Static display card (no navigation)

### Data Fetching Strategy

Since the current codebase doesn't have Convex integration, we'll implement a minimal client-side data fetching approach:

```tsx
interface DashboardData {
  organizationCount: number;
  volunteerCount: number;
  loading: boolean;
  error: string | null;
}
```

### State Management
- Use React's built-in `useState` and `useEffect` hooks
- Implement loading states for each card
- Handle errors gracefully with fallback displays
- Cache data to avoid excessive API calls

## Data Models

### Organization Count Query
```typescript
// Query organizations table
// Filter: approved = true AND isActive = true
// Return: count of matching records
```

### Volunteer Count Query
```typescript
// Query volunteers table  
// Filter: status = 'ACTIVE'
// Return: count of matching records
```

### Response Format
```typescript
interface CountResponse {
  count: number;
  success: boolean;
  error?: string;
}
```

## Error Handling

### Loading States
- Display skeleton or loading indicator while fetching data
- Maintain card structure during loading
- Show "Loading..." text in description area

### Error States
- Display fallback counts when data fetch fails
- Show generic error message: "Unable to load data"
- Log errors for debugging without breaking UI
- Graceful degradation to static display

### Fallback Behavior
- Organization card: "Organization data unavailable"
- Volunteer card: "Volunteer data unavailable"
- Maintain visual consistency even in error states

## Testing Strategy

### Unit Testing
- Test card rendering with mock data
- Test loading state display
- Test error state handling
- Test responsive layout behavior

### Integration Testing
- Test Convex backend connection
- Test data fetching and display
- Test error handling with network failures
- Test responsive grid layout with 8 cards

### Visual Testing
- Verify exact match with existing card styling
- Test hover effects and transitions
- Test responsive behavior across screen sizes
- Verify color scheme consistency (teal and indigo)

### Manual Testing Scenarios
1. **Normal Operation**: Cards display correct counts
2. **Loading State**: Cards show loading indicators
3. **Network Error**: Cards display error messages gracefully
4. **Responsive Design**: Layout works on mobile, tablet, desktop
5. **Hover Effects**: All cards maintain consistent hover behavior

## Implementation Approach

### Phase 1: Static Card Implementation
1. Add the two new cards to the dashboard with static content
2. Implement exact styling to match existing cards
3. Test responsive layout with 8 cards
4. Verify visual consistency

### Phase 2: Data Integration
1. Set up Convex client configuration
2. Implement data fetching hooks
3. Add loading and error states
4. Test with live backend data

### Phase 3: Polish and Testing
1. Implement proper error handling
2. Add loading animations
3. Optimize performance
4. Comprehensive testing

## Technical Considerations

### Performance
- Implement data caching to reduce API calls
- Use React.memo for card components if needed
- Lazy load data after initial page render

### Accessibility
- Maintain existing accessibility patterns
- Ensure loading states are announced to screen readers
- Preserve keyboard navigation if applicable

### Responsive Design
- Grid layout automatically handles 8 cards
- Existing breakpoints: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Cards will flow naturally into additional rows

### Browser Compatibility
- Leverage existing Next.js and React compatibility
- Use standard CSS Grid and Flexbox (already in use)
- No additional browser-specific considerations needed