# Merchant Risk Scoring Platform

An automated merchant risk assessment platform for payment platform onboarding with AI-powered scoring algorithms.

## 🎯 Overview

This platform helps payment processors automatically evaluate and score new businesses applying to use their payment services. It calculates risk scores based on multiple factors including industry type, transaction volume, business age, geographic location, and financial stability.

## ✨ Features

- **Automated Risk Scoring**: AI-powered algorithm that weighs 5 key factors
  - Industry Risk (30%)
  - Transaction Volume Risk (25%)
  - Business Age Risk (20%)
  - Geographic Risk (15%)
  - Revenue Risk (10%)

- **Merchant Dashboard**: View all merchant applications with filtering and search
- **Onboarding Form**: Comprehensive application form with real-time validation
- **Risk Visualization**: Circular progress indicators and detailed breakdowns
- **Approval Workflow**: One-click approve/reject functionality
- **PostgreSQL Database**: Persistent data storage with cloud hosting

## 🛠️ Tech Stack

**Frontend:**
- React with TypeScript
- Tailwind CSS for styling
- Shadcn/ui components
- TanStack Query for data fetching
- Wouter for routing
- React Hook Form with Zod validation

**Backend:**
- Express.js with TypeScript
- PostgreSQL (via Neon)
- Drizzle ORM
- Custom risk scoring engine

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database

### Installation

1. Clone the repository:
```bash
git clone https://github.com/SeemaDatar/merchant-risk-scoring-platform.git
cd merchant-risk-scoring-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=your_session_secret
```

4. Push database schema:
```bash
npm run db:push
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser to `http://localhost:5000`

## 📊 Risk Scoring Algorithm

The platform uses a weighted factor model:

```javascript
score = (industryRisk × 0.30) + 
        (volumeRisk × 0.25) + 
        (ageRisk × 0.20) + 
        (geographicRisk × 0.15) + 
        (revenueRisk × 0.10)
```

**Risk Levels:**
- **Low Risk** (< 35): Safe to approve
- **Medium Risk** (35-59): Requires review
- **High Risk** (≥ 60): Detailed review needed

## 📁 Project Structure

```
merchant-risk-scoring-platform/
├── client/                 # React frontend
│   └── src/
│       ├── pages/         # Page components
│       ├── components/    # Reusable UI components
│       └── lib/           # Utilities and configs
├── server/                # Express backend
│   ├── routes.ts         # API endpoints
│   ├── risk-scoring.ts   # Risk calculation logic
│   ├── storage.ts        # Database operations
│   └── db.ts             # Database connection
├── shared/               # Shared code
│   └── schema.ts         # Database schema & types
└── design_guidelines.md  # UI/UX design system
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/merchants` | Get all merchants |
| GET | `/api/merchants/:id` | Get merchant by ID |
| POST | `/api/merchants` | Create new merchant (auto-calculates risk) |
| PATCH | `/api/merchants/:id/status` | Update merchant status |

## 🎨 Design System

The platform follows Material Design and Carbon Design principles with:
- Inter font for readability
- Consistent spacing (6-8px intervals)
- Professional color palette
- Responsive design across all breakpoints
- Accessible UI components

## 🔒 Security

- Data encrypted at rest (AES-256)
- Input validation with Zod schemas
- SQL injection prevention via Drizzle ORM
- Environment variable management for secrets

## 📝 License

This project is private and proprietary.

## 👥 Author

**Seema Datar**

## 🙏 Acknowledgments

- Built with Replit Agent
- Hosted on Replit
- Database powered by Neon (PostgreSQL)
- UI components from Shadcn/ui
