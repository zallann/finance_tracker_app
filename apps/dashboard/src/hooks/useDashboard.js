import { useQuery } from '@tanstack/react-query';
import * as dashboardService from '../services/dashboard.service';

// Query Keys
export const dashboardKeys = {
    all: ['dashboard'],
    metrics: (startDate, endDate) => [...dashboardKeys.all, 'metrics', { startDate, endDate }],
    chart: (period) => [...dashboardKeys.all, 'chart', period],
    recentTransactions: (limit) => [...dashboardKeys.all, 'recent-transactions', limit],
};

/**
 * Hook to fetch dashboard metrics
 */
export function useDashboardMetrics(startDate, endDate) {
    return useQuery({
        queryKey: dashboardKeys.metrics(startDate, endDate),
        queryFn: () => dashboardService.getMetrics(startDate, endDate),
    });
}

/**
 * Hook to fetch chart data for the specified period
 */
export function useChartData(period = '7d') {
    return useQuery({
        queryKey: dashboardKeys.chart(period),
        queryFn: () => dashboardService.getChartData(period),
    });
}

/**
 * Hook to fetch recent transactions for dashboard
 */
export function useRecentTransactions(limit = 5) {
    return useQuery({
        queryKey: dashboardKeys.recentTransactions(limit),
        queryFn: () => dashboardService.getRecentTransactions(limit),
    });
}

export default {
    useDashboardMetrics,
    useChartData,
    useRecentTransactions,
    dashboardKeys,
};
