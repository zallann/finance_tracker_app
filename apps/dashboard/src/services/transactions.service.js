import apiClient from '../lib/api';

/**
 * Get transactions with filters and pagination
 */
export async function getTransactions(params = {}) {
    const queryParams = new URLSearchParams();

    if (params.page) queryParams.append('page', params.page);
    if (params.limit) queryParams.append('limit', params.limit);
    if (params.startDate) queryParams.append('startDate', params.startDate);
    if (params.endDate) queryParams.append('endDate', params.endDate);
    if (params.type) queryParams.append('type', params.type);
    if (params.categoryId) queryParams.append('categoryId', params.categoryId);
    if (params.walletId) queryParams.append('walletId', params.walletId);
    if (params.status) queryParams.append('status', params.status);
    if (params.search) queryParams.append('search', params.search);

    const query = queryParams.toString();
    return apiClient.get(`/transactions${query ? `?${query}` : ''}`);
}

/**
 * Get a single transaction by ID
 */
export async function getTransaction(id) {
    return apiClient.get(`/transactions/${id}`);
}

/**
 * Create a new transaction
 */
export async function createTransaction(data) {
    return apiClient.post('/transactions', data);
}

/**
 * Update an existing transaction
 */
export async function updateTransaction(id, data) {
    return apiClient.put(`/transactions/${id}`, data);
}

/**
 * Delete a transaction
 */
export async function deleteTransaction(id) {
    return apiClient.delete(`/transactions/${id}`);
}

export default {
    getTransactions,
    getTransaction,
    createTransaction,
    updateTransaction,
    deleteTransaction,
};
