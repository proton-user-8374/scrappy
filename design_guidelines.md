# SmartFrame Web Scraper - Design Guidelines

## Design Approach

**Selected Approach:** Design System + Utility Tool Reference
- Primary inspiration: Octoparse and ParseHub (professional web scraping interfaces)
- Supporting principles: Material Design for data-dense applications
- Focus: Clarity, efficiency, and professional data presentation

## Typography System

**Font Families:**
- Primary: Source Sans Pro (via Google Fonts CDN)
- Fallback: Roboto
- System fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

**Type Scale:**
- Page Title: 2.5rem (40px), font-weight 700
- Section Headers: 1.75rem (28px), font-weight 600
- Card Titles: 1.25rem (20px), font-weight 600
- Body Text: 1rem (16px), font-weight 400
- Helper Text: 0.875rem (14px), font-weight 400
- Data Labels: 0.75rem (12px), font-weight 500, uppercase, letter-spacing 0.5px

## Layout System

**Spacing Primitives (Tailwind Units):**
- Core spacing set: 2, 4, 6, 8, 12, 16
- Component padding: p-6 or p-8
- Section gaps: gap-6 or gap-8
- Tight spacing: p-2 or p-4
- Generous margins: m-12 or m-16

**Grid Structure:**
- Main container: max-w-7xl mx-auto px-6
- Two-column layout for input/results split
- Results grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Data table: Full-width responsive table with fixed header

**Viewport Strategy:**
- Header: Fixed height ~80px
- Input section: Natural height, min-h-[400px]
- Results area: Flexible height with internal scroll
- No forced viewport heights except header

## Component Library

### 1. Application Header
- Full-width fixed header with logo/title on left
- Navigation tabs: "Scrape", "History", "Settings"
- Action buttons aligned right
- Height: h-20, shadow-md for elevation

### 2. URL Input Section
- Large, prominent input field with label above
- Input height: h-14
- Helper text below for URL format examples
- Primary action button: Large (h-14), positioned right of input
- Secondary options: Checkboxes for "Extract details", "Auto-scroll", export format toggles
- Arranged in clean vertical stack with gap-4

### 3. Configuration Panel
- Collapsible section below input
- Grid layout: grid-cols-2 gap-4 for options
- Number inputs for "Max images", "Scroll delay"
- Dropdown for "Sort by" options
- Toggle switches for boolean options
- Clear visual grouping with subtle borders

### 4. Progress Indicator
- Fixed position at top of results area
- Progress bar: h-2, smooth animation
- Status text with icon (spinning when active)
- Stats display: "X of Y images scraped" with percentage
- Estimated time remaining

### 5. Results Grid/Table Toggle
- View switcher: Grid vs Table view buttons
- **Grid View:** 
  - Cards with image thumbnail (aspect-ratio-square)
  - Metadata below: Image ID, size, photographer
  - Hover effect: Subtle lift (translate-y-1)
  - Card padding: p-4, rounded-lg
- **Table View:**
  - Fixed header with sortable columns
  - Columns: Thumbnail (80px), ID, Photographer, Size, Location, Date, Actions
  - Row height: h-16
  - Alternating row treatment for readability
  - Sticky header: sticky top-0

### 6. Image Preview Cards
- Thumbnail: w-full aspect-square object-cover rounded-t-lg
- Content area: p-4
- Metadata layout: Vertical stack with gap-2
- Labels: Small, uppercase, tracking-wide
- Values: Regular weight, slightly larger
- Action button row: Flex justify-between at bottom
- Copy link button with icon
- Download button with icon

### 7. Action Buttons
- Primary: h-11, px-6, rounded-lg, font-weight 600
- Secondary: h-11, px-6, rounded-lg, border-2, font-weight 600
- Icon buttons: w-10 h-10, rounded-full for circular actions
- Button groups: Flex with gap-3

### 8. Data Export Panel
- Appears as modal overlay: Fixed positioning, z-50
- Center-aligned: max-w-2xl mx-auto
- Format selection: Radio buttons with format icons
- Options checkboxes: "Include thumbnails", "Flatten nested data"
- Preview section: Code block showing sample JSON/CSV
- Action buttons: "Download" (primary), "Cancel" (secondary)

### 9. Search/Filter Bar
- Positioned above results grid
- Input with magnifying glass icon
- Filter dropdowns: Photographer, Date range, File size
- Clear filters button
- Flex layout: gap-4, items-center

### 10. Empty States
- Centered content: Text + illustration/icon
- Main message: Large, bold (1.5rem)
- Helper text: Smaller (1rem), max-w-md
- Call-to-action button below
- Generous padding: py-20

### 11. Error States
- Alert box with icon
- Border-l-4 for accent
- Padding: p-4
- Dismiss button: Top-right corner
- Error details: Collapsible section

### 12. Status Badges
- Small, rounded-full badges
- Height: h-6, px-3
- Font size: 0.75rem, font-weight 600
- Use cases: "Scraping", "Complete", "Error", "Queued"

## Responsive Behavior

**Mobile (< 768px):**
- Single column layout
- Stack input and button vertically
- Grid becomes single column
- Table switches to card view automatically
- Reduced padding: p-4 instead of p-8

**Tablet (768px - 1024px):**
- Two-column results grid
- Side-by-side input/button with adjusted proportions
- Maintain table view with horizontal scroll

**Desktop (> 1024px):**
- Three-column results grid
- Full-width table with all columns visible
- Spacious layout with generous whitespace

## Visual Hierarchy Principles

1. **Input First:** Most prominent element on page load
2. **Progress Visibility:** Always visible when scraping active
3. **Results Density:** Balance information density with readability
4. **Action Clarity:** CTAs are always clear and accessible
5. **Data Hierarchy:** Image ID and copy link most prominent in cards

## Iconography

**Icon Library:** Heroicons (via CDN)
- Search: magnifying-glass
- Download: arrow-down-tray
- Copy: clipboard-document
- Settings: cog-6-tooth
- Progress: arrow-path (animated spin)
- Success: check-circle
- Error: exclamation-triangle
- Table view: table-cells
- Grid view: squares-2x2
- Export: arrow-up-tray

## Animations

**Minimal, Purposeful Motion:**
- Progress spinner: Smooth rotation
- Card hover: Subtle 2px lift, 200ms ease
- Button hover: No transform, rely on Button component states
- Data loading: Skeleton screens with subtle pulse
- Modal enter/exit: Fade + scale, 150ms

## Images

**No hero image required** - This is a utility tool focused on functionality over marketing appeal.

**Image Usage:**
- SmartFrame thumbnails in results cards and table rows
- Empty state illustrations (simple icon-based graphics)
- Logo in header (optional, small mark)