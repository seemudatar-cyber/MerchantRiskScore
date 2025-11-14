# Merchant Risk Assessment Platform

## Overview
Merchant Risk Assessment Platform automates the evaluation of merchant applications by calculating a risk score based on business parameters. Built with TypeScript, React and Express, it provides a user‑friendly dashboard for compliance teams to manage applications, view details, and update statuses. The system exposes a REST API that allows programmatic creation of merchants, retrieval of merchant data, and status updates, making it easy to integrate with other services.

## Live Demo
The application is deployed on Replit and is publicly accessible at [merchant‑risk‑score‑seemadatar.replit.app](https://merchant-risk-score-seemadatar.replit.app/).

## Key Features
- Automated risk scoring using server‑side logic.  
- Dashboard to list, view, and manage merchant applications.  
- Ability to add new merchants and update their status (Pending, Approved, Rejected).  
- REST API endpoints for integration: `GET /api/merchants`, `GET /api/merchants/:id`, `POST /api/merchants`, `PATCH /api/merchants/:id/status`.