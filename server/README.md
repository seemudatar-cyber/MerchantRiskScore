# Merchant Risk Assessment Platform

## Overview
Merchant Risk Score is a web application that calculates risk scores for merchant applications using custom rules and displays them in an interactive dashboard...

## Setup
To get the project running on Replit or locally:

1. Press **Run** in Replit to install dependencies and start both server and client.
2. To run locally outside of Replit:
   - Make sure you have Node.js installed.
   - Install dependencies with `npm install`.
   - Start the development server with `npm run dev`.
   - The client will be served at `http://localhost:5173` and the API at `http://localhost:3000`.
3. Environment variables are managed via a `.env` file. Copy `.env.example` to `.env` and configure values like `DATABASE_URL`. In Replit, you can set these secrets in the Secrets tab.

## Usage
- Visit the home page to view the Merchant Applications dashboard.
- Click **Add New Merchant** and fill in the merchant’s details (name, email, business category, average monthly sales, credit score, etc.).
- When you submit the form the server computes a risk score and adds the merchant to the list with a status of "Pending Review".
- Use the status filters to view merchants who are pending, approved or rejected.
- Approve or reject a merchant to update their status.

## API Endpoints
The back‑end exposes a REST API for integration:

- `GET /api/merchants` – Retrieve all merchants with their details and risk scores.
- `GET /api/merchants/:id` – Retrieve a single merchant by its ID.
- `POST /api/merchants` – Create a new merchant. Send a JSON body with fields such as `name`, `email`, `businessCategory`, `averageMonthlySales`, `creditScore` and more. Returns the created merchant including its computed risk score.
- `PATCH /api/merchants/:id/status` – Update the status of a merchant (e.g., `approved` or `rejected`) by sending a JSON body containing `status`.

## Deployment
This project is hosted on Replit. The live application can be accessed at:
https://merchant-risk-score-seemadatar.replit.app/

## Technologies
- **Front‑end:** React with TypeScript and Tailwind CSS.
- **Back‑end:** Express.js with TypeScript, using Drizzle to define and interact with a SQLite database.
- **Database:** SQLite (embedded) with schema defined in Drizzle.
