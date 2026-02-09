# Workshop Participant Registration System

A single-page, interactive web application for registering and managing workshop participants using pure HTML, CSS, and JavaScript DOM manipulation.

## Project Overview

This project implements a dynamic participant registration system that allows users to:
- Register workshop participants with validation
- View registered participants in a card-based layout
- Filter participants by workshop type
- Set priority status for participants
- Remove participants with custom confirmation
- Toggle between dark and light themes

## Technologies Used

- **HTML5**: Semantic structure and form elements
- **CSS3**: Responsive layout, states, and styling
- **Vanilla JavaScript**: DOM manipulation and event handling

## DOM Approach Used

### 1. Element Creation
All dynamic elements are created using `document.createElement()` and `appendChild()` methods. No `innerHTML` is used for generating full layouts, ensuring better security and control over the DOM structure.

**Example:**
```javascript
const card = document.createElement('div');
card.className = 'participant-card';
card.dataset.participantId = participant.id;
```

### 2. Event Delegation
Event delegation is implemented for participant card actions (remove and priority toggle buttons). A single event listener is attached to the parent container (`participantsList`), which handles events from all child buttons.

**Implementation:**
```javascript
participantsList.addEventListener('click', handleParticipantAction);
```

This approach:
- Improves performance by reducing the number of event listeners
- Works seamlessly with dynamically added elements
- Simplifies event management

### 3. Class-Based State Management
All visual state changes are managed through CSS class toggling using `classList.add()`, `classList.remove()`, and `classList.toggle()` methods.

**Examples:**
- Error states: `inputElement.classList.add('error')`
- Hidden elements: `element.classList.add('hidden')`
- Priority participants: `card.classList.add('priority')`
- Theme switching: `document.body.classList.toggle('dark-theme')`

### 4. DOM Traversal and Manipulation
- Used `querySelector()` and `querySelectorAll()` for element selection
- Implemented `removeChild()` equivalent (using `remove()`) for deleting elements
- Utilized `dataset` attributes for storing participant IDs and workshop types
- Reordered elements by removing and re-adding them in the correct order

### 5. Form Validation
Real-time validation is performed using event listeners on input fields. Error messages are dynamically created and displayed below each field using DOM manipulation.

## Features Implementation

### Form Validation
- **Full Name**: Minimum 3 characters required
- **Email**: Must contain '@' symbol
- **Workshop Type**: Must be selected from dropdown
- **Experience Level**: Radio button selection required
- **Agreement**: Checkbox must be checked

Error messages appear below each field and are removed when the input is corrected. All validation uses DOM elements for error display (no `alert()`, `confirm()`, or `prompt()`).

### Dynamic Participant List
- Participant cards are created using DOM methods (`createElement`, `appendChild`)
- Each card displays:
  - Full Name
  - Workshop Type
  - Experience Level
  - Status (Active)
  - Remove button
  - Priority toggle button

### Remove Participant
- Custom confirmation modal implemented using DOM elements
- Modal appears when remove button is clicked
- Uses CSS classes to show/hide the modal
- No built-in `confirm()` function used

### Priority Handling
- Priority toggle button on each card
- Priority participants are visually distinguished with a badge and border color
- Priority participants automatically appear at the top of the list
- Reordering is done by removing and re-adding elements in the correct order

### Workshop Filter
- Dropdown filter with options: All, Web Development, Artificial Intelligence, UI/UX Design
- Uses CSS `hidden` class to show/hide participant cards
- No elements are deleted or recreated during filtering

### Empty State Handling
- Displays "No participants registered yet" message when list is empty
- Message is automatically hidden when the first participant is added
- Controlled through CSS class toggling

### Dark/Light Mode (Bonus)
- Toggle button in the header
- Theme switching using class toggling on `<body>` element
- CSS variables used for theme colors
- Smooth transitions between themes
- Affects background, text, buttons, and all UI elements

## Responsive Design

The application is fully responsive and adapts to different screen sizes:

- **Desktop (> 768px)**: Multi-column grid layout for participant cards
- **Tablet (≤ 768px)**: Single column layout, adjusted spacing
- **Mobile (≤ 480px)**: Optimized form inputs, stacked buttons, full-width elements

Media queries are used to adjust:
- Grid layouts
- Font sizes
- Padding and margins
- Button arrangements
- Modal sizing

## File Structure

```
.
├── index.html      # HTML structure
├── style.css       # All styling and responsive design
├── script.js       # JavaScript functionality
└── README.md       # Documentation
```

## Challenges Faced During Implementation

### 1. Event Delegation Setup
**Challenge**: Initially considered adding event listeners to each button individually, which would be inefficient for dynamically created elements.

**Solution**: Implemented event delegation on the parent container, allowing a single event listener to handle all button clicks. This required careful use of `closest()` and `dataset` attributes to identify which button was clicked.

### 2. Priority Reordering
**Challenge**: Ensuring priority participants always appear at the top while maintaining filter functionality.

**Solution**: Created a `reorderParticipants()` function that separates priority and normal cards, then re-appends them in the correct order. This function is called after any priority toggle operation.

### 3. Custom Confirmation Modal
**Challenge**: Creating a custom confirmation dialog without using the built-in `confirm()` function, while maintaining good UX.

**Solution**: Built a modal using DOM elements with proper styling and event handling. The modal uses CSS classes for show/hide functionality and includes proper focus management.

### 4. Real-time Validation
**Challenge**: Implementing validation that updates error messages dynamically as users type, without being intrusive.

**Solution**: Added individual event listeners to each input field that trigger validation on input/change events. Error messages are shown/hidden using DOM manipulation and CSS classes.

### 5. Filter with Priority Reordering
**Challenge**: Maintaining priority order while filtering by workshop type.

**Solution**: The filter uses CSS classes to hide/show elements, while the reordering function maintains the priority structure. Both systems work independently and complement each other.

### 6. Responsive Design
**Challenge**: Ensuring the application looks good and functions properly on all screen sizes.

**Solution**: Used CSS Grid with `auto-fill` and `minmax()` for flexible card layouts, implemented multiple media query breakpoints, and adjusted form layouts for mobile devices.

## Feature I Would Add with Backend Support

If backend support was available, I would implement **Persistent Data Storage and User Authentication**:

### Features:
1. **User Authentication**: Allow multiple administrators to manage participants with role-based access
2. **Database Integration**: Store participant data in a database (e.g., PostgreSQL, MongoDB) for persistence across sessions
3. **Email Notifications**: Send confirmation emails to registered participants with workshop details
4. **Export Functionality**: Generate and export participant lists as CSV or PDF files
5. **Workshop Capacity Management**: Set maximum participant limits per workshop and show availability
6. **Participant History**: Track registration history, attendance, and workshop completion status
7. **Search and Advanced Filtering**: Search by name, email, or filter by multiple criteria simultaneously
8. **Bulk Operations**: Select and manage multiple participants at once (bulk remove, bulk priority assignment)
9. **Analytics Dashboard**: View statistics about workshop registrations, popular workshops, and participant demographics
10. **API Integration**: RESTful API endpoints for mobile app integration or third-party system connections

### Technical Implementation:
- **Backend**: Node.js with Express or Python with Flask/Django
- **Database**: PostgreSQL for relational data or MongoDB for document storage
- **Authentication**: JWT tokens or session-based authentication
- **Email Service**: Integration with services like SendGrid or AWS SES
- **File Generation**: Libraries like `pdfkit` for PDF generation or `csv-writer` for CSV exports

This would transform the application from a frontend-only demo into a production-ready workshop management system.

## Browser Compatibility

The application is compatible with all modern browsers that support:
- ES6 JavaScript features
- CSS Grid
- CSS Custom Properties (CSS Variables)
- DOM methods (createElement, appendChild, etc.)

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Usage Instructions

1. Open `index.html` in a web browser
2. Fill out the registration form with participant details
3. Click "Register" to add the participant
4. Use the filter dropdown to filter participants by workshop type
5. Click "Set Priority" to mark important participants
6. Click "Remove" to delete a participant (confirmation required)
7. Toggle the theme button (🌙/☀️) to switch between dark and light modes

## Code Quality

- **No inline JavaScript or CSS**: All code is in separate files
- **Semantic HTML**: Proper use of HTML5 semantic elements
- **Accessible**: Proper labels, ARIA attributes where needed
- **Clean Code**: Well-commented, organized functions
- **Performance**: Efficient DOM manipulation, event delegation
- **Maintainable**: Modular code structure, clear function names

## Academic Integrity

This code is written from scratch following the assignment requirements. All DOM manipulation uses the specified methods (createElement, appendChild, removeChild, classList), and no frameworks or libraries are used. The implementation demonstrates understanding of core web development concepts including DOM manipulation, event handling, form validation, and responsive design.

