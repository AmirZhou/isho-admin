# Implementation Plan

- [x] 1. Add static Organization Information card to dashboard
  - Add the 7th card to the dashboard grid with exact styling match
  - Use bg-teal-600 for icon background and building icon
  - Set title as "Organization Information" and placeholder description
  - Ensure card follows exact structure: bg-gray-800, p-6, rounded-lg, border styling
  - _Requirements: 1.3, 1.4, 1.5, 3.2, 3.5_

- [x] 2. Add static Volunteer Information card to dashboard
  - Add the 8th card to the dashboard grid with exact styling match
  - Use bg-indigo-600 for icon background and users icon
  - Set title as "Volunteer Information" and placeholder description
  - Ensure card follows exact structure: bg-gray-800, p-6, rounded-lg, border styling
  - _Requirements: 2.3, 2.4, 2.5, 3.2, 3.5_

- [x] 3. Verify responsive grid layout with 8 cards
  - Test dashboard layout on mobile (1 column), tablet (2 columns), desktop (3 columns)
  - Ensure all 8 cards maintain proper spacing and alignment
  - Verify hover effects work consistently across all cards
  - _Requirements: 3.1, 3.3, 3.4_

- [x] 4. Set up Convex client configuration
  - Install Convex client dependencies if not present
  - Configure Convex client to connect to expert-partridge-286 deployment
  - Create basic connection setup and test connectivity
  - _Requirements: 4.1_

- [x] 5. Create data fetching hooks for dashboard counts
  - Implement useOrganizationCount hook to query active organizations
  - Implement useVolunteerCount hook to query active volunteers
  - Include loading states and error handling in both hooks
  - _Requirements: 4.2, 4.3, 1.6, 1.7, 2.6, 2.7_

- [ ] 6. Integrate organization count data into Organization Information card
  - Replace placeholder description with dynamic count display
  - Implement loading state showing "Loading..." in description
  - Add error handling with fallback message "Organization data unavailable"
  - Format display as "X Active Organizations"
  - _Requirements: 1.2, 1.6, 1.7, 4.4, 4.6_

- [ ] 7. Integrate volunteer count data into Volunteer Information card
  - Replace placeholder description with dynamic count display
  - Implement loading state showing "Loading..." in description
  - Add error handling with fallback message "Volunteer data unavailable"
  - Format display as "X Active Volunteers"
  - _Requirements: 2.2, 2.6, 2.7, 4.5, 4.6_

- [ ] 8. Add comprehensive error handling and loading states
  - Implement graceful error handling for network failures
  - Add proper loading indicators that maintain card structure
  - Test error scenarios and ensure UI remains stable
  - Log errors appropriately without breaking user experience
  - _Requirements: 1.6, 1.7, 2.6, 2.7, 4.6_

- [ ] 9. Create unit tests for new dashboard cards
  - Write tests for Organization Information card rendering
  - Write tests for Volunteer Information card rendering
  - Test loading states and error states for both cards
  - Test responsive grid layout behavior with 8 cards
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 10. Perform integration testing with Convex backend
  - Test live data fetching from expert-partridge-286 deployment
  - Verify organization count query returns correct filtered results
  - Verify volunteer count query returns correct filtered results
  - Test error handling with network disconnection scenarios
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_