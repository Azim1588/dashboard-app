export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface Category {
  id: string;
  name: string;
  type: 'expense' | 'income';
  color?: string;
  icon?: string;
  user_id: string;
  created_at: string;
}

export interface CategoryCreate {
  name: string;
  type: 'expense' | 'income';
  color?: string;
  icon?: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  amount: number;
  description: string;
  date: string;
  type: 'expense' | 'income';
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface TransactionCreate {
  category_id: string | null;
  amount: number;
  description: string;
  date: string;
  type: 'expense' | 'income';
}

export interface TransactionUpdate {
  category_id?: string | null;
  amount?: number;
  description?: string;
  date?: string;
  type?: 'expense' | 'income';
}

export interface TransactionFilters {
  start_date?: string;
  end_date?: string;
  category_id?: string;
  type?: 'expense' | 'income';
}

export interface ReportSummary {
  total_income: number;
  total_expenses: number;
  net_total: number;
  transaction_count: number;
  start_date?: string;
  end_date?: string;
}

export interface CategoryReport {
  category_id: string;
  category_name: string;
  category_type: 'expense' | 'income';
  total_amount: number;
  transaction_count: number;
}

export interface UserUpdate {
  email?: string;
  first_name?: string;
  last_name?: string;
  password?: string;
}
