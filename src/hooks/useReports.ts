import { useQuery } from '@tanstack/react-query';
import { reportsService } from '../services/reports';

export const useReportSummary = (params?: { start_date?: string; end_date?: string }) => {
  return useQuery({
    queryKey: ['report-summary', params],
    queryFn: () => reportsService.getSummary(params),
  });
};

export const useReportByCategory = (params?: { start_date?: string; end_date?: string }) => {
  return useQuery({
    queryKey: ['report-by-category', params],
    queryFn: () => reportsService.getByCategory(params),
  });
};
