# Merchant Risk Scoring Platform

## Overview

This is a **Merchant Risk Assessment Platform** designed to evaluate and score businesses applying for payment platform onboarding. The system automatically calculates risk scores based on multiple factors including industry type, revenue, transaction volume, business age, and geographic location. It provides a dashboard for reviewing merchant applications, detailed risk breakdowns, and workflow tools for approving or rejecting applications.

**Core Purpose:** Streamline merchant onboarding by automating risk assessment and providing risk analysts with comprehensive data visualization and decision-making tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework:** React with TypeScript using Vite as the build tool

**UI Component System:** 
- Shadcn/ui components (Radix UI primitives) following a Material Design and Carbon Design influenced approach
- Tailwind CSS for styling with custom design tokens
- Design philosophy emphasizes data clarity, professional restraint, and efficient information hierarchy suitable for enterprise use

**State Management:**
- TanStack Query (React Query) for server state management and data fetching
- React Hook Form with Zod validation for form state and validation
- Wouter for lightweight client-side routing

**Key Design Decisions:**
- **Rationale:** Chose a component library approach over custom components to ensure consistency, accessibility, and rapid development
- **Alternatives Considered:** Material-UI, Ant Design
- **Pros:** Highly customizable, excellent TypeScript support, minimal bundle size
- **Cons:** Requires more initial setup than pre-styled libraries

### Backend Architecture

**Framework:** Express.js with TypeScript

**API Design:** RESTful API with conventional HTTP methods
- `GET /api/merchants` - List all merchants
- `GET /api/merchants/:id` - Get merchant details
- `POST /api/merchants` - Submit new merchant application
- `PATCH /api/merchants/:id/status` - Update merchant status

**Data Validation:** Zod schemas shared between frontend and backend for type-safe validation

**Storage Layer:** 
- Abstracted storage interface (`IStorage`) with in-memory implementation (`MemStorage`)
- Database-agnostic design allowing easy migration to PostgreSQL via Drizzle ORM
- Schema definitions ready for PostgreSQL deployment

**Risk Scoring Engine:**
- Server-side calculation using weighted factors (industry 30%, volume 25%, age 20%, geography 15%, revenue 10%)
- Deterministic scoring algorithm with configurable risk thresholds
- Industry and country-based risk categorization

**Key Design Decisions:**
- **Problem:** Need flexible data storage that works in development and production
- **Solution:** Storage abstraction layer with swappable implementations
- **Rationale:** Allows development with in-memory storage while maintaining production PostgreSQL readiness
- **Pros:** Fast development iteration, easy testing, production-ready architecture
- **Cons:** Requires maintaining interface compatibility

### Data Storage

**Current:** In-memory storage using Map data structure for development

**Production-Ready:** 
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts` with proper migrations setup
- Connection via Neon Database serverless driver

**Database Schema:**
- `merchants` table with fields: id, business details, contact information, risk metrics, status, and timestamps
- Decimal precision for financial fields (revenue, transaction volume)
- Text fields for categorical data (industry, country, risk level, status)

**Session Management:** 
- connect-pg-simple configured for PostgreSQL-backed sessions
- Prepared for authentication implementation

### External Dependencies

**Database:**
- PostgreSQL (via Neon Database serverless)
- Drizzle ORM for type-safe database queries
- Drizzle Kit for schema migrations

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling
- Lucide React for icons
- date-fns for date formatting
- Embla Carousel for carousel functionality

**Development Tools:**
- Vite for fast development and optimized builds
- Replit-specific plugins for development experience (runtime error overlay, cartographer, dev banner)
- ESBuild for server bundling

**Form Handling:**
- React Hook Form for performant form management
- @hookform/resolvers for Zod schema integration
- Zod for runtime validation and TypeScript type inference

**Key Integration Decisions:**
- **Problem:** Need consistent validation between client and server
- **Solution:** Shared Zod schemas via monorepo structure
- **Rationale:** Single source of truth for data validation reduces bugs and maintains type safety
- **Pros:** Type-safe validation, reduced code duplication, automatic TypeScript inference
- **Cons:** Tight coupling between frontend and backend validation logic