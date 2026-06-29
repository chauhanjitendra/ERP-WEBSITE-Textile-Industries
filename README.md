# Textile ERP Management System

A starter Textile ERP solution built with React, Next.js, and MongoDB.

## Features

- Authentication & Authorization
- Inventory Management
- Production Tracking
- Purchase & Sales Management
- Employee Management
- GST Billing
- Analytics Dashboard
- Responsive Design

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the project root with:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```
3. Run the app:
   ```bash
   npm run dev
   ```

## Notes

- API routes are under `pages/api`
- Pages are under `pages`
- Use the login/register screens to authenticate
