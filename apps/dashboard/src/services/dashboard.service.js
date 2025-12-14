import apiClient from '../lib/api';

/**
 * Get dashboard metrics with optional date range
 */
export async function getMetrics(startDate, endDate) {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    const query = params.toString();
    return apiClient.get(`/dashboard/metrics${query ? `?${query}` : ''}`);
}

/**
 * Get chart data for the specified period
 * @param {'7d' | '30d' | '1y'} period - Time period for chart data
 */
export async function getChartData(period = '7d') {
    return apiClient.get(`/dashboard/chart?period=${period}`);
}

/**
 * Get recent transactions for the dashboard
 */
export async function getRecentTransactions(limit = 5) {
    return apiClient.get(`/dashboard/recent-transactions?limit=${limit}`);
}

export default {
    getMetrics,
    getChartData,
    getRecentTransactions,
};
