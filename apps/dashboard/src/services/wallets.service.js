import apiClient from '../lib/api';

/**
 * Get all wallets for the current user
 */
export async function getWallets() {
    return apiClient.get('/wallets');
}

/**
 * Get total assets across all wallets
 */
export async function getTotalAssets() {
    return apiClient.get('/wallets/total');
}

/**
 * Get a single wallet by ID
 */
export async function getWallet(id) {
    return apiClient.get(`/wallets/${id}`);
}

/**
 * Get transactions for a specific wallet
 */
export async function getWalletTransactions(id, limit = 10) {
    return apiClient.get(`/wallets/${id}/transactions?limit=${limit}`);
}

/**
 * Create a new wallet
 */
export async function createWallet(data) {
    return apiClient.post('/wallets', data);
}

/**
 * Transfer money between wallets
 */
export async function transferBetweenWallets(data) {
    return apiClient.post('/wallets/transfer', data);
}

/**
 * Update an existing wallet
 */
export async function updateWallet(id, data) {
    return apiClient.put(`/wallets/${id}`, data);
}

/**
 * Delete a wallet
 */
export async function deleteWallet(id) {
    return apiClient.delete(`/wallets/${id}`);
}

export default {
    getWallets,
    getTotalAssets,
    getWallet,
    getWalletTransactions,
    createWallet,
    transferBetweenWallets,
    updateWallet,
    deleteWallet,
};
