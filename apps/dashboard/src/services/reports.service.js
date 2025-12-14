import apiClient from '../lib/api';

/**
 * Get expense breakdown by category for a date range
 */
export async function getExpenseBreakdown(startDate, endDate) {
    return apiClient.get(`/reports/expense-breakdown?startDate=${startDate}&endDate=${endDate}`);
}

/**
 * Get income breakdown by source for a date range
 */
export async function getIncomeBreakdown(startDate, endDate) {
    return apiClient.get(`/reports/income-sources?startDate=${startDate}&endDate=${endDate}`);
}

/**
 * Export report in specified format
 * @param {string} startDate - Start date for the report
 * @param {string} endDate - End date for the report
 * @param {'csv' | 'json'} format - Export format
 */
export async function exportReport(startDate, endDate, format = 'json') {
    const response = await apiClient.get(
        `/reports/export?startDate=${startDate}&endDate=${endDate}&format=${format}`,
        {
            responseType: format === 'csv' ? 'blob' : 'json',
        }
    );

    if (format === 'csv') {
        // Handle CSV download
        const blob = new Blob([response], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `report_${startDate}_${endDate}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        return { success: true };
    }

    return response;
}

export default {
    getExpenseBreakdown,
    getIncomeBreakdown,
    exportReport,
};
