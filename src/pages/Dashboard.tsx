import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Wallet, Receipt } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';
import { useReportSummary } from '../hooks/useReports';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency, formatDate } from '../utils/format';

export const Dashboard = () => {
  const { data: summary, isLoading: summaryLoading } = useReportSummary();
  const { data: transactions, isLoading: transactionsLoading } = useTransactions({ limit: 5 });

  if (summaryLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const stats = [
    {
      name: 'Total Income',
      value: formatCurrency(summary?.total_income || 0),
      icon: ArrowUpRight,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Total Expenses',
      value: formatCurrency(summary?.total_expenses || 0),
      icon: ArrowDownRight,
      color: 'text-red-600',
      bg: 'bg-red-100',
    },
    {
      name: 'Net Balance',
      value: formatCurrency(summary?.net_total || 0),
      icon: Wallet,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100',
    },
    {
      name: 'Transactions',
      value: summary?.transaction_count || 0,
      icon: Receipt,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Overview of your financial activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name}>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Transactions</CardTitle>
            <Link
              to="/transactions"
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {transactionsLoading ? (
            <div className="flex justify-center py-8">
              <Spinner />
            </div>
          ) : transactions && transactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(transaction.date)}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900">
                        {transaction.description}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm">
                        <Badge
                          variant={transaction.transaction_type === 'income' ? 'success' : 'danger'}
                        >
                          {transaction.transaction_type}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-right font-medium">
                        <span
                          className={
                            transaction.transaction_type === 'income'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }
                        >
                          {transaction.transaction_type === 'income' ? '+' : '-'}
                          {formatCurrency(transaction.amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No transactions yet</p>
              <Link
                to="/transactions"
                className="text-emerald-600 hover:text-emerald-700 font-medium mt-2 inline-block"
              >
                Add your first transaction
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
