# Merchant Risk Scoring Platform

## Executive Summary

The **Merchant Risk Scoring Platform** is an automated risk assessment solution designed for payment processors and financial institutions to evaluate businesses applying for payment processing services. The platform eliminates manual underwriting bottlenecks by providing instant, algorithmic risk scores based on five weighted business factors, enabling faster merchant onboarding while maintaining compliance standards.

**Current Version**: 1.0 (Development/MVP)  
**Status**: Functional prototype ready for stakeholder review  
**Author**: Seema Datar  
**Built With**: Replit Agent  

---

## Table of Contents

1. [Business Problem & Solution](#business-problem--solution)
2. [Target Audience](#target-audience)
3. [Key Features](#key-features)
4. [Risk Scoring Algorithm](#risk-scoring-algorithm)
5. [Application Screens](#application-screens)
6. [Technical Architecture](#technical-architecture)
7. [Data Model](#data-model)
8. [API Reference](#api-reference)
9. [Current Capabilities & Limitations](#current-capabilities--limitations)
10. [Future Roadmap](#future-roadmap)
11. [Infrastructure & Costs](#infrastructure--costs)
12. [Getting Started](#getting-started)
13. [Project Structure](#project-structure)

---

## Business Problem & Solution

### The Problem

Payment processors face significant challenges during merchant onboarding:

| Challenge | Impact |
|-----------|--------|
| **Manual Underwriting** | Slow approval times (days to weeks) |
| **Inconsistent Evaluation** | Different analysts apply different criteria |
| **High-Risk Exposure** | Difficulty identifying risky merchants early |
| **Scalability Issues** | Cannot handle volume spikes without hiring |
| **Compliance Burden** | Difficulty maintaining audit trails |

### The Solution

This platform provides:

- **Instant Risk Scoring**: Automated evaluation in seconds, not days
- **Standardized Criteria**: Consistent scoring across all applications
- **Risk Visibility**: Clear categorization (Low/Medium/High) with detailed breakdowns
- **Workflow Efficiency**: One-click approve/reject with full audit capability
- **Scalable Architecture**: Handles unlimited applications without additional staff

---

## Target Audience

### Primary Users

| Role | Use Case |
|------|----------|
| **Risk Analysts** | Review merchant applications, approve/reject based on scores |
| **Underwriting Managers** | Monitor team workload, review high-risk cases |
| **Compliance Officers** | Audit decisions, ensure policy adherence |
| **Operations Teams** | Track application volume, identify bottlenecks |

### Secondary Stakeholders

| Stakeholder | Interest |
|-------------|----------|
| **Product Managers** | Feature prioritization, roadmap planning |
| **Engineering Teams** | Technical integration, API consumption |
| **Executive Leadership** | Portfolio risk exposure, operational efficiency |
| **Merchants (Applicants)** | Submit applications, track status |

---

## Key Features

### 1. Merchant Dashboard
- **Real-time Statistics**: Total applications, pending reviews, high-risk count
- **Advanced Search**: Find merchants by name or industry
- **Multi-filter Support**: Filter by risk level (Low/Medium/High) and status (Pending/Approved/Rejected)
- **Card-based Layout**: Quick-scan view of all merchant applications

### 2. Merchant Onboarding Form
- **Structured Data Collection**: Business details, financial information, contact data
- **Real-time Validation**: Immediate feedback on form errors
- **Industry Classification**: 15 pre-defined industry categories
- **Geographic Coverage**: 10 supported countries

### 3. Risk Assessment Engine
- **Automated Scoring**: 0-100 scale calculated instantly on submission
- **Five-Factor Model**: Weighted algorithm based on industry best practices
- **Risk Classification**: Automatic Low/Medium/High categorization
- **Transparent Breakdown**: Visual display of each risk factor's contribution

### 4. Merchant Detail View
- **Circular Score Visualization**: Intuitive risk score display
- **Comprehensive Profile**: All business, financial, and contact information
- **Factor Breakdown**: Percentage weight of each risk component
- **Action Buttons**: One-click Approve/Reject workflow

### 5. Approval Workflow
- **Status Tracking**: Pending, Approved, Rejected states
- **Instant Updates**: Real-time status changes across all views
- **Confirmation Feedback**: Toast notifications on all actions

---

## Risk Scoring Algorithm

### Weighted Factor Model

The platform calculates risk using a proprietary five-factor weighted model:

```
Risk Score = (Industry Risk × 30%) + 
             (Transaction Volume × 25%) + 
             (Business Age × 20%) + 
             (Geographic Risk × 15%) + 
             (Revenue Risk × 10%)
```

### Factor Details

#### 1. Industry Risk (30% Weight)

| Risk Level | Industries | Score |
|------------|-----------|-------|
| **High Risk** | Cryptocurrency, Gaming, Travel & Hospitality, Financial Services | 75 |
| **Medium Risk** | E-commerce, Entertainment, Real Estate | 50 |
| **Low Risk** | All others (Software/SaaS, Healthcare, Education, etc.) | 25 |

#### 2. Transaction Volume Risk (25% Weight)

| Monthly Volume | Risk Score |
|---------------|------------|
| > $1,000,000 | 70 (High) |
| $500,001 - $1,000,000 | 50 (Medium) |
| $100,001 - $500,000 | 35 (Low-Medium) |
| < $100,000 | 20 (Low) |

#### 3. Business Age Risk (20% Weight)

| Age | Risk Score | Rationale |
|-----|------------|-----------|
| 0 years (New) | 80 | No track record |
| < 1 year | 65 | Limited history |
| 1-3 years | 45 | Establishing |
| 3-5 years | 30 | Stable |
| 5+ years | 15 | Established |

#### 4. Geographic Risk (15% Weight)

| Region | Countries | Score |
|--------|-----------|-------|
| **High Risk** | Other/Unspecified | 75 |
| **Medium Risk** | United States, Canada | 40 |
| **Low Risk** | UK, Australia, Germany, France, Netherlands, Singapore, Japan | 20 |

#### 5. Revenue Risk (10% Weight)

| Annual Revenue | Risk Score |
|---------------|------------|
| < $100,000 | 70 (High) |
| $100,000 - $500,000 | 50 (Medium) |
| $500,000 - $1,000,000 | 30 (Low-Medium) |
| > $1,000,000 | 15 (Low) |

### Risk Level Classification

| Score Range | Risk Level | Recommended Action |
|-------------|------------|-------------------|
| 0-34 | **Low** | Safe to approve |
| 35-59 | **Medium** | Requires additional review |
| 60-100 | **High** | Detailed review/documentation needed |

---

## Application Screens

### Screen Flow

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Dashboard     │────▶│   Onboarding    │────▶│   Dashboard     │
│  (View All)     │     │   (Add New)     │     │  (Updated)      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                                               │
        │                                               │
        ▼                                               ▼
┌─────────────────┐                           ┌─────────────────┐
│ Merchant Detail │◀──────────────────────────│  Click Card     │
│ (View/Action)   │                           │                 │
└─────────────────┘                           └─────────────────┘
```

### URL Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Dashboard | Main application list with filters |
| `/onboard` | Onboarding Form | New merchant application form |
| `/merchant/:id` | Merchant Detail | Full profile with risk breakdown |

---

## Technical Architecture

### Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                           │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                     React Application                       │  │
│  │  ├── Pages: Dashboard, Onboarding, Merchant Detail         │  │
│  │  ├── State: TanStack Query (server state)                  │  │
│  │  ├── Forms: React Hook Form + Zod validation               │  │
│  │  └── UI: Shadcn/ui + Tailwind CSS                          │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┬─┘
                                                                 │
                              HTTP/REST API                      │
                                                                 │
┌────────────────────────────────────────────────────────────────┴─┐
│                     SERVER (Replit Cloud)                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                   Express.js Application                    │  │
│  │  ├── Routes: CRUD operations for merchants                 │  │
│  │  ├── Risk Engine: Weighted scoring algorithm               │  │
│  │  ├── Validation: Zod schemas (shared with frontend)        │  │
│  │  └── ORM: Drizzle ORM for type-safe queries                │  │
│  └────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┬─┘
                                                                 │
                           PostgreSQL Protocol                   │
                                                                 │
┌────────────────────────────────────────────────────────────────┴─┐
│                     DATABASE (Neon Cloud)                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                     PostgreSQL                              │  │
│  │  └── Table: merchants                                      │  │
│  │      ├── Business information                              │  │
│  │      ├── Financial data                                    │  │
│  │      ├── Risk scores                                       │  │
│  │      └── Status tracking                                   │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend Framework** | React 18 + TypeScript | Component-based UI |
| **Build Tool** | Vite | Fast development & optimized builds |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **UI Components** | Shadcn/ui (Radix primitives) | Accessible, customizable components |
| **State Management** | TanStack Query v5 | Server state caching & synchronization |
| **Form Handling** | React Hook Form | Performant form management |
| **Validation** | Zod | Runtime type validation (shared) |
| **Routing** | Wouter | Lightweight client-side routing |
| **Backend Framework** | Express.js + TypeScript | REST API server |
| **Database** | PostgreSQL (Neon) | Cloud-hosted relational database |
| **ORM** | Drizzle ORM | Type-safe database queries |
| **Hosting** | Replit | Cloud development & deployment |

---

## Data Model

### Merchants Table Schema

```typescript
merchants {
  id: UUID (Primary Key, auto-generated)
  businessName: Text (required)
  industry: Text (required)
  annualRevenue: Decimal(15,2) (required)
  monthlyTransactionVolume: Decimal(15,2) (required)
  country: Text (required)
  businessAge: Integer (required)
  contactEmail: Text (required)
  contactPhone: Text (required)
  riskScore: Integer (0-100, calculated)
  riskLevel: Text ("low" | "medium" | "high", calculated)
  status: Text ("pending" | "approved" | "rejected", default: "pending")
  submittedAt: Timestamp (auto-generated)
}
```

### Supported Industries (15)

E-commerce, Software/SaaS, Financial Services, Healthcare, Education, Travel & Hospitality, Retail, Manufacturing, Professional Services, Entertainment, Food & Beverage, Real Estate, Cryptocurrency, Gaming, Other

### Supported Countries (10)

United States, United Kingdom, Canada, Australia, Germany, France, Netherlands, Singapore, Japan, Other

---

## API Reference

### Base URL

```
https://[your-replit-url]/api
```

### Endpoints

#### List All Merchants

```http
GET /api/merchants
```

**Response**: Array of merchant objects

---

#### Get Merchant by ID

```http
GET /api/merchants/:id
```

**Parameters**:
- `id` (path): Merchant UUID

**Response**: Single merchant object or 404

---

#### Create New Merchant

```http
POST /api/merchants
```

**Request Body**:
```json
{
  "businessName": "Acme Corp",
  "industry": "Software/SaaS",
  "annualRevenue": "1500000",
  "monthlyTransactionVolume": "125000",
  "country": "United States",
  "businessAge": 5,
  "contactEmail": "contact@acme.com",
  "contactPhone": "+1-555-123-4567"
}
```

**Response**: Created merchant with calculated `riskScore` and `riskLevel`

---

#### Update Merchant Status

```http
PATCH /api/merchants/:id/status
```

**Request Body**:
```json
{
  "status": "approved" | "pending" | "rejected"
}
```

**Response**: Updated merchant object

---

## Current Capabilities & Limitations

### What the Platform DOES

| Capability | Status |
|------------|--------|
| Accept merchant applications | Fully functional |
| Calculate risk scores automatically | Fully functional |
| Display risk breakdowns | Fully functional |
| Filter/search merchants | Fully functional |
| Approve/reject applications | Fully functional |
| Persist data to database | Fully functional |
| Responsive design | Fully functional |

### What the Platform DOES NOT Have (Yet)

| Feature | Status | Priority |
|---------|--------|----------|
| User Authentication | Not implemented | High |
| Role-based Access Control | Not implemented | High |
| Audit Logging | Not implemented | Medium |
| Email Notifications | Not implemented | Medium |
| Document Upload | Not implemented | Medium |
| Bulk Operations | Not implemented | Low |
| Reporting/Analytics | Not implemented | Low |
| API Rate Limiting | Not implemented | Low |

### Security Considerations

| Aspect | Current State | Recommendation |
|--------|---------------|----------------|
| Authentication | None | Implement before production |
| Authorization | None | Add role-based access |
| Data Encryption | At rest (database) | Add in-transit encryption |
| Input Validation | Zod schemas | Currently implemented |
| SQL Injection | Protected via ORM | Currently protected |
| XSS Protection | React default escaping | Currently protected |

---

## Future Roadmap

### Phase 1: Security & Access Control (Recommended First)
- [ ] Implement user authentication (Replit Auth or OAuth)
- [ ] Add role-based permissions (Analyst, Manager, Admin)
- [ ] Create audit logging for all actions
- [ ] Add session management

### Phase 2: Enhanced Workflow
- [ ] Email notifications on status changes
- [ ] Document attachment support (business licenses, etc.)
- [ ] Bulk approve/reject functionality
- [ ] Comment/notes system for reviewers

### Phase 3: Analytics & Reporting
- [ ] Dashboard analytics (approval rates, average scores)
- [ ] Risk trend visualization
- [ ] Export to CSV/PDF
- [ ] Scheduled reports

### Phase 4: Integration
- [ ] Webhook support for external systems
- [ ] Third-party KYB/KYC integration
- [ ] Payment processor API integration
- [ ] CRM integration

---

## Infrastructure & Costs

### Current Hosting (Replit)

| Component | Provider | Cost Model |
|-----------|----------|------------|
| Application Server | Replit Cloud | Included in plan |
| Database | Neon PostgreSQL | Usage-based |
| Development Environment | Replit Workspace | Included in plan |

### Estimated Monthly Costs

| Usage Level | Estimated Cost |
|-------------|---------------|
| Development only | Within $25 credits |
| Light production (< 1000 merchants) | $5-15/month |
| Medium production (1000-10000 merchants) | $15-50/month |

### Scaling Considerations

- Database can scale to millions of records
- Application is stateless (horizontally scalable)
- Consider caching layer for high-traffic scenarios

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (or use Neon)

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/SeemaDatar/merchant-risk-scoring-platform.git
cd merchant-risk-scoring-platform
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure environment variables**:
```bash
DATABASE_URL=postgresql://user:password@host:port/database
SESSION_SECRET=your-secret-key
```

4. **Initialize database**:
```bash
npm run db:push
```

5. **Start development server**:
```bash
npm run dev
```

6. **Access the application**:
```
http://localhost:5000
```

---

## Project Structure

```
merchant-risk-scoring-platform/
├── client/                      # Frontend React application
│   └── src/
│       ├── pages/
│       │   ├── dashboard.tsx    # Main merchant list
│       │   ├── onboarding.tsx   # New merchant form
│       │   ├── merchant-detail.tsx # Detailed view
│       │   └── not-found.tsx    # 404 page
│       ├── components/
│       │   └── ui/              # Shadcn/ui components
│       ├── hooks/
│       │   └── use-toast.ts     # Toast notifications
│       ├── lib/
│       │   └── queryClient.ts   # TanStack Query config
│       └── App.tsx              # Root component
│
├── server/                      # Backend Express application
│   ├── index.ts                 # Server entry point
│   ├── routes.ts                # API route definitions
│   ├── storage.ts               # Database operations
│   ├── risk-scoring.ts          # Risk algorithm implementation
│   ├── db.ts                    # Database connection
│   └── vite.ts                  # Vite dev server integration
│
├── shared/                      # Shared code (frontend + backend)
│   └── schema.ts                # Database schema + Zod validation
│
├── design_guidelines.md         # UI/UX design system documentation
├── replit.md                    # Replit project configuration
└── package.json                 # Dependencies and scripts
```

---

## Design Principles

The platform follows enterprise UI/UX standards:

- **Material Design + Carbon Design** influences
- **Inter font family** for optimal data readability
- **Consistent spacing** (6-8px intervals)
- **Professional color palette** suitable for financial applications
- **Responsive design** across desktop, tablet, and mobile
- **Accessible components** (WCAG compliant via Radix primitives)

---

## License

This project is private and proprietary.

---

## Support & Contact

**Author**: Seema Datar

**Repository**: [github.com/SeemaDatar/merchant-risk-scoring-platform](https://github.com/SeemaDatar/merchant-risk-scoring-platform)

**Built With**: Replit Agent

---

## Acknowledgments

- **Replit** - Development platform and hosting
- **Neon** - Serverless PostgreSQL database
- **Shadcn/ui** - UI component library
- **Tailwind CSS** - Styling framework
