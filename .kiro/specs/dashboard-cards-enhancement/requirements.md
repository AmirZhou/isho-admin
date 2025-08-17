# Requirements Document

## Introduction

This feature enhances the ISHO.tech admin dashboard by adding two new information cards: "Organization Information" and "Volunteer Information". These cards will follow the exact structure and styling of the existing six dashboard cards, providing administrators with real-time data about Calgary nonprofits and volunteers from the deployed Convex backend (expert-partridge-286). The cards will display live counts and serve as information displays rather than navigation elements.

## Requirements

### Requirement 1

**User Story:** As an ISHO.tech administrator, I want to view organization information on the dashboard, so that I can monitor the count of active Calgary nonprofits in the platform.

#### Acceptance Criteria

1. WHEN an administrator views the admin dashboard THEN the system SHALL display an "Organization Information" card as the 7th card
2. WHEN the "Organization Information" card is displayed THEN it SHALL show the count of active, approved organizations from the Convex backend
3. WHEN the "Organization Information" card is displayed THEN it SHALL follow the exact visual structure of existing cards (bg-gray-800, p-6, rounded-lg, border styling)
4. WHEN the "Organization Information" card is rendered THEN it SHALL use bg-teal-600 for the icon background
5. WHEN the "Organization Information" card is displayed THEN it SHALL include a building/organization icon
6. WHEN the organization data is loading THEN the system SHALL display a loading state
7. WHEN the organization data fails to load THEN the system SHALL display a fallback count gracefully

### Requirement 2

**User Story:** As an ISHO.tech administrator, I want to view volunteer information on the dashboard, so that I can monitor the count of active volunteers across all Calgary nonprofit organizations.

#### Acceptance Criteria

1. WHEN an administrator views the admin dashboard THEN the system SHALL display a "Volunteer Information" card as the 8th card
2. WHEN the "Volunteer Information" card is displayed THEN it SHALL show the count of active volunteers from the Convex backend
3. WHEN the "Volunteer Information" card is displayed THEN it SHALL follow the exact visual structure of existing cards (bg-gray-800, p-6, rounded-lg, border styling)
4. WHEN the "Volunteer Information" card is rendered THEN it SHALL use bg-indigo-600 for the icon background
5. WHEN the "Volunteer Information" card is displayed THEN it SHALL include a users/people icon
6. WHEN the volunteer data is loading THEN the system SHALL display a loading state
7. WHEN the volunteer data fails to load THEN the system SHALL display a fallback count gracefully

### Requirement 3

**User Story:** As an ISHO.tech administrator, I want the dashboard layout to accommodate the new cards seamlessly, so that the interface remains organized and visually consistent with existing functionality.

#### Acceptance Criteria

1. WHEN the dashboard displays all eight cards THEN the system SHALL maintain the responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)
2. WHEN new cards are added THEN the system SHALL preserve all existing card styling including bg-gray-800, padding, borders, and spacing
3. WHEN the dashboard is viewed on different screen sizes THEN all cards SHALL maintain proper alignment and spacing
4. WHEN hovering over any card THEN the system SHALL display the same hover transition effects (hover:border-gray-600 transition-colors)
5. WHEN the new cards are added THEN the system SHALL NOT modify any existing functionality or navigation

### Requirement 4

**User Story:** As an ISHO.tech administrator, I want the cards to display real-time data from the Convex backend, so that I can monitor platform usage accurately.

#### Acceptance Criteria

1. WHEN the dashboard loads THEN the system SHALL connect to the expert-partridge-286 Convex deployment
2. WHEN querying organization data THEN the system SHALL count organizations WHERE approved = true AND isActive = true
3. WHEN querying volunteer data THEN the system SHALL count volunteers WHERE status = 'ACTIVE'
4. WHEN displaying organization count THEN the system SHALL show format "X Active Organizations"
5. WHEN displaying volunteer count THEN the system SHALL show format "X Active Volunteers"
6. WHEN data is unavailable THEN the system SHALL handle errors gracefully with fallback messaging