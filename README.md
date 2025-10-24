# Theory of Change - Technical Challenge

A React + TypeScript + Tailwind CSS application for managing Theory of Change data with an intuitive, responsive interface.

## Features

- **The reason we exist**: Textarea with character counter (250 max) and helper text
- **The people we serve**: Tag input with keyboard shortcuts (Enter to add, × to remove, Backspace to remove last)
- **Assumptions table**: Full CRUD operations with inline editing, certainty levels (colored pills), and pagination (5 rows per page)
- **Four fixed-height cards** with invisible scroll:
  - **Programmes**: Read-only list with "Zone of control" pill
  - **Direct outcomes**: Accordion with CRUD operations for outcomes and sub-outcomes
  - **Indirect outcomes**: Editable list with Show more/Less functionality
  - **Ultimate impact**: Editable list with Show more/Less functionality
- **Save button**: Disabled when no changes, prints JSON to console on save
- **Responsive design**: Works on mobile, tablet, and desktop
- **Accessibility**: Focus rings, ARIA labels, keyboard navigation

## Tech Stack

- **Vite**: Fast build tool and dev server
- **React 19**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling

## Getting Started

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd theory-of-change
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

### Development

Run the development server:

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Build for production:

\`\`\`bash
npm run build
# or
yarn build
# or
pnpm build
\`\`\`

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

\`\`\`bash
npm run preview
# or
yarn preview
# or
pnpm preview
\`\`\`

## Project Structure

\`\`\`
src/
├── components/          # React components
│   ├── AssumptionsTable.tsx
│   ├── DirectOutcomesCard.tsx
│   ├── IndirectOutcomesCard.tsx
│   ├── PeopleSection.tsx
│   ├── ProgrammesCard.tsx
│   ├── ReasonSection.tsx
│   ├── SaveButton.tsx
│   └── UltimateImpactCard.tsx
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
\`\`\`

## Key Implementation Details

### State Management
- All data is managed in the main `App` component
- Changes are tracked by comparing current state with saved state
- Save button is only enabled when there are unsaved changes

### Keyboard Interactions
- **Enter**: Save inline edits, add new items
- **Escape**: Cancel inline edits
- **Backspace** (in tag input): Remove last tag when input is empty

### Accessibility
- All interactive elements have focus rings
- Icon buttons include `aria-label` attributes
- Form inputs are properly associated with labels
- Keyboard navigation is fully supported

### Responsive Design
- Mobile-first approach
- Cards stack vertically on mobile, grid layout on larger screens
- Touch-friendly button sizes
- Optimized for various screen sizes

## Design Specifications

- **Brand color**: `#7E1E9B`
- **Border color**: `#E5E7EB`
- **Card styling**: `rounded-xl` with subtle shadow
- **Fixed card height**: `h-64` (256px)
- **Invisible scroll**: Hidden scrollbars with `scrollbar-hide` utility

## Future Enhancements

- Backend integration for data persistence
- User authentication
- Export/import functionality
- Collaborative editing
- Version history

## License

This project is created as a technical challenge solution.