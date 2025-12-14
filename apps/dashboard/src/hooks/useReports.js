import { useQuery, useMutation } from '@tanstack/react-query';
import * as reportsService from '../services/reports.service';

// Query Keys
export const reportKeys = {
    all: ['reports'],
    expenseBreakdown: (startDate, endDate) => [...reportKeys.all, 'expense-breakdown', { startDate, endDate }],
    incomeBreakdown: (startDate, endDate) => [...reportKeys.all, 'income-breakdown', { startDate, endDate }],
};

/**
 * Hook to fetch expense breakdown by category
 */
export function useExpenseBreakdown(startDate, endDate) {
    return useQuery({
        queryKey: reportKeys.expenseBreakdown(startDate, endDate),
        queryFn: () => reportsService.getExpenseBreakdown(startDate, endDate),
        enabled: !!startDate && !!endDate,
    });
}

/**
 * Hook to fetch income breakdown by source
 */
export function useIncomeBreakdown(startDate, endDate) {
    return useQuery({
        queryKey: reportKeys.incomeBreakdown(startDate, endDate),
        queryFn: () => reportsService.getIncomeBreakdown(startDate, endDate),
        enabled: !!startDate && !!endDate,
    });
}

/**
 * Hook to export report
 */
export function useExportReport() {
    return useMutation({
        mutationFn: ({ startDate, endDate, format }) =>
            reportsService.exportReport(startDate, endDate, format),
    });
}

export default {
    useExpenseBreakdown,
    useIncomeBreakdown,
    useExportReport,
    reportKeys,
};
