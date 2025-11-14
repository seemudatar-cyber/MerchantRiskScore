# Merchant Risk Scoring Platform - Design Guidelines

## Design Approach: Data-Driven Enterprise System

**Selected Approach:** Design System (Material Design + Carbon Design influences)  
**Rationale:** This is a data-intensive, utility-focused application requiring clarity, efficiency, and trust. The interface prioritizes information hierarchy, scanability, and professional presentation over visual experimentation.

**Core Principles:**
- Information clarity over decoration
- Systematic visual hierarchy for rapid scanning
- Trust-building through professional restraint
- Efficient workflows with minimal friction

---

## Typography System

**Font Family:** Inter (Google Fonts) for superior readability in data-dense contexts

**Hierarchy:**
- Page Titles: 2xl (24px), font-semibold
- Section Headers: xl (20px), font-semibold  
- Card/Component Titles: lg (18px), font-medium
- Body Text: base (16px), font-normal
- Labels/Metadata: sm (14px), font-medium
- Supporting Text: sm (14px), font-normal
- Data Values/Scores: xl-2xl, font-bold for emphasis

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-6
- Card spacing: space-y-4
- Section gaps: gap-6 to gap-8
- Page margins: p-6 to p-8

**Grid Structure:**
- Dashboard: Single column main content (max-w-7xl) with optional sidebar filter panel
- Forms: Single column (max-w-2xl) for optimal completion rates
- Merchant Cards: Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Risk Breakdown: Two-column split (form data left, score visualization right)

---

## Component Library

### Navigation
**Top Bar:** Full-width header with platform logo, page title, and user actions
- Height: h-16
- Sticky positioning for constant access
- Search bar for merchant lookup (md:w-96)

**Dashboard Filters:** Horizontal filter bar below header
- Risk level toggles (All, Low, Medium, High)
- Status filters (Pending, Approved, Rejected)
- Date range selector

### Forms & Inputs
**Merchant Onboarding Form:**
- Grouped sections with clear labels (Business Details, Financial Information, Location Data)
- Input fields: Full-width with border, rounded-lg, px-4 py-3
- Required field indicators: Asterisk in label
- Inline validation with icon indicators
- Multi-step progress indicator at top (if form is long)

**Form Layout:**
- Single column for simplicity
- Related fields grouped with subtle borders/backgrounds
- Industry selector: Searchable dropdown
- Revenue input: Formatted number input with currency symbol
- Business age: Date picker or number input with "years in business"

### Risk Score Visualization

**Primary Score Display:**
- Large circular progress indicator (200px diameter) showing 0-100 score
- Color-coded ring: Risk levels visually distinct
- Center: Bold score number (text-5xl) with "Risk Score" label below

**Score Breakdown Card:**
- List of contributing factors with individual scores
- Each factor: Name, weight indicator (progress bar), point value
- Factors include: Industry Risk, Transaction Volume, Business Age, Geographic Risk, Financial Stability

**Risk Level Badge:**
- Prominent pill badge (rounded-full, px-4 py-2, font-semibold)
- Positioned near score display
- Text: "Low Risk" / "Medium Risk" / "High Risk"

### Data Tables & Cards

**Merchant Application Cards:**
- Card design: Rounded borders (rounded-lg), subtle shadow, p-6
- Header: Merchant name (font-semibold, text-lg), submission date
- Body: Key metrics in 2-column grid (Industry, Revenue, Location, Score)
- Footer: Status badge + View Details button (text-sm, underline)
- Hover state: Subtle elevation increase

**Dashboard Table View (Alternative):**
- Sortable columns: Merchant Name, Industry, Submission Date, Risk Score, Status
- Row height: py-4 for comfortable scanning
- Alternating row backgrounds for readability
- Sticky header on scroll

### Buttons & Actions

**Primary Action:** Solid button for main actions (Submit Application, Approve Merchant)
- Padding: px-6 py-3
- Rounded: rounded-lg
- Font: font-medium

**Secondary Action:** Outlined button for alternative actions (View Details, Download Report)
- Border: border-2
- Same padding as primary

**Danger Action:** For rejection/deletion (Reject Application)
- Distinct treatment for destructive actions

### Status Indicators
**Status Badges:**
- Pending: Outlined badge with subtle background
- Approved: Filled badge (positive indicator)
- Rejected: Filled badge (negative indicator)
- Under Review: Outlined badge
- Size: px-3 py-1, text-xs, font-medium, rounded-full

---

## Page Layouts

### Dashboard View
1. **Header Section:** Page title "Merchant Applications" + Add New Merchant button
2. **Filter Bar:** Risk and status filters with count indicators
3. **Merchant Grid/Table:** Cards or table displaying all applications
4. **Empty State:** Illustration + "No merchants found" message when filtered

### Onboarding Form Page
1. **Form Header:** "New Merchant Application" title + progress indicator
2. **Form Sections:** Clearly separated groups with section headers
3. **Sticky Footer:** Cancel + Submit buttons always visible
4. **Validation Summary:** Error list at top if submission fails

### Individual Merchant Profile
1. **Header:** Merchant name, status badge, action buttons (Approve/Reject/Edit)
2. **Two-Column Layout:**
   - Left: Business information in organized sections
   - Right: Risk score visualization + breakdown
3. **Activity Timeline:** Recent actions/changes (if applicable)
4. **Documents Section:** Uploaded verification documents (if any)

---

## Images

**No Hero Image:** This is a utility application - focus on efficiency over branding  

**Supporting Images:**
- Empty state illustrations (simple, professional vector graphics)
- Industry icons in merchant cards (small, 24px, subtle)
- Document preview thumbnails in profile view

---

## Animations

**Minimal, Purposeful Only:**
- Subtle fade-in on page load (200ms)
- Smooth transitions on filter changes (150ms)
- Progress bar fill animation when calculating score (500ms)
- No scroll-triggered or decorative animations

---

## Data Visualization Principles

- Use consistent progress bars for percentage values
- Visual weight hierarchy: Most critical data (risk score) largest
- Spacing between data points prevents cognitive overload
- Align numbers and labels for easy scanning
- Group related metrics visually

This system creates a professional, efficient tool that instills confidence while enabling rapid merchant assessment and onboarding decisions.