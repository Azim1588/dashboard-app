# Smart Budget - Expense Tracker Frontend

A modern, production-quality expense tracking and financial management application built with React, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Secure login and registration with JWT tokens
- **Dashboard**: Overview of financial activity with summary cards and recent transactions
- **Transaction Management**: Create, edit, delete, and filter transactions with advanced filtering
- **Category Management**: Organize expenses and income with custom categories
- **Reports & Analytics**: Visualize spending patterns with charts and detailed breakdowns
- **Profile Management**: Update personal information and change password
- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand (auth state) + TanStack Query (server state)
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm
- FastAPI backend running on `http://localhost:8000`

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:

   The `.env` file is already configured with:
   ```
   VITE_API_URL=http://localhost:8000
   ```

   Update this if your backend runs on a different URL.

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The app will run at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
src/
├── api/              # Axios client with interceptors
├── components/       # Reusable components
│   ├── layout/       # Layout components (Sidebar, Topbar, AppLayout)
│   └── ui/           # UI components (Button, Card, Input, Modal, etc)
├── hooks/            # React Query hooks for data fetching
├── lib/              # Zod schemas for validation
├── pages/            # Page components
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Transactions.tsx
│   ├── Categories.tsx
│   ├── Reports.tsx
│   └── Profile.tsx
├── providers/        # React context providers
├── services/         # API service functions
├── stores/           # Zustand stores
├── types/            # TypeScript type definitions
├── utils/            # Utility functions
├── App.tsx           # Main app component with routing
└── main.tsx          # App entry point
```

## Usage Guide

### 1. Registration & Login

- Navigate to `/register` to create a new account
- Fill in email, password, first name, and last name
- After registration, login at `/login` with your credentials

### 2. Dashboard

- View summary cards showing total income, expenses, net balance, and transaction count
- See recent transactions in a table format
- Click "View all" to go to the Transactions page

### 3. Managing Transactions

- Navigate to `/transactions`
- Click "Add Transaction" to create a new transaction
- Fill in category, amount, date, type, and description
- Use filters to search by date range, category, or transaction type
- Edit or delete transactions using the action buttons

### 4. Managing Categories

- Navigate to `/categories`
- View separate sections for expense and income categories
- Click "Add Category" to create a new category
- Edit or delete existing categories
- Categories are used to organize your transactions

### 5. Viewing Reports

- Navigate to `/reports`
- Select a date range to filter the report data
- View summary cards with total income, expenses, and net balance
- See visual charts:
  - Bar chart comparing income vs expenses
  - Pie chart showing expense breakdown by category
- Review detailed category breakdown table

### 6. Profile Settings

- Navigate to `/profile`
- Update your personal information (name, email)
- Change your password
- View account information (status, ID, member since)

## API Integration

The frontend connects to a FastAPI backend with the following endpoints:

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /users/me` - Get current user
- `PUT /users/me` - Update current user

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

### Transactions
- `GET /transactions` - Get all transactions (with filters)
- `POST /transactions` - Create transaction
- `PUT /transactions/:id` - Update transaction
- `DELETE /transactions/:id` - Delete transaction

### Reports
- `GET /reports/summary` - Get financial summary
- `GET /reports/by-category` - Get report by category

## Security Features

- JWT token-based authentication
- Tokens stored in localStorage
- Automatic token injection in API requests
- Automatic logout on 401 responses
- Protected routes requiring authentication
- Form validation with Zod schemas

## Design Principles

- **Clean & Modern**: Minimalist design with soft shadows and rounded corners
- **Responsive**: Mobile-first approach with breakpoints for all screen sizes
- **Accessible**: Proper ARIA labels and keyboard navigation
- **User Feedback**: Loading states, error messages, and success notifications
- **Performance**: React Query caching reduces unnecessary API calls

## Color Palette

- Primary: Emerald (600/700)
- Success: Green (500/600)
- Danger: Red (500/600)
- Neutrals: Gray (50-900)
- Backgrounds: White + Gray-50

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Build fails with TypeScript errors
Run `npm run typecheck` to see detailed type errors.

### API requests fail
- Ensure the backend is running at `http://localhost:8000`
- Check that CORS is configured on the backend
- Verify the token is being sent in request headers

### Authentication issues
- Clear localStorage and try logging in again
- Check browser console for 401 errors
- Verify the backend authentication endpoints are working

## Future Enhancements

- AI-powered financial insights and recommendations
- Budget planning and alerts
- Multi-currency support
- Export transactions to CSV/PDF
- Receipt upload and OCR
- Recurring transactions
- Dark mode support

## License

Private - All rights reserved
