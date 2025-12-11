import { supabase } from '../lib/supabase';
import type { ReportSummary, CategoryReport, Transaction } from '../types';

interface ReportParams {
  start_date?: string;
  end_date?: string;
}

export const reportsService = {
  getSummary: async (params?: ReportParams): Promise<ReportSummary> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    let query = supabase
      .from('transactions')
      .select('amount, type')
      .eq('user_id', user.id);

    if (params?.start_date) {
      query = query.gte('date', params.start_date);
    }
    if (params?.end_date) {
      query = query.lte('date', params.end_date);
    }

    const { data, error } = await query;

    if (error) throw error;

    const transactions = data || [];
    const total_income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    const total_expenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      total_income,
      total_expenses,
      net_total: total_income - total_expenses,
      transaction_count: transactions.length,
      start_date: params?.start_date,
      end_date: params?.end_date,
    };
  },

  getByCategory: async (params?: ReportParams): Promise<CategoryReport[]> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    let query = supabase
      .from('transactions')
      .select(`
        amount,
        type,
        category:categories(id, name, type)
      `)
      .eq('user_id', user.id)
      .not('category_id', 'is', null);

    if (params?.start_date) {
      query = query.gte('date', params.start_date);
    }
    if (params?.end_date) {
      query = query.lte('date', params.end_date);
    }

    const { data, error } = await query;

    if (error) throw error;

    const transactions = (data || []) as Array<Transaction & { category: { id: string; name: string; type: 'income' | 'expense' } }>;

    const categoryMap = new Map<string, CategoryReport>();

    transactions.forEach((transaction) => {
      if (!transaction.category) return;

      const categoryId = transaction.category.id;
      if (!categoryMap.has(categoryId)) {
        categoryMap.set(categoryId, {
          category_id: categoryId,
          category_name: transaction.category.name,
          category_type: transaction.category.type,
          total_amount: 0,
          transaction_count: 0,
        });
      }

      const report = categoryMap.get(categoryId)!;
      report.total_amount += Number(transaction.amount);
      report.transaction_count += 1;
    });

    return Array.from(categoryMap.values()).sort((a, b) => b.total_amount - a.total_amount);
  },
};
