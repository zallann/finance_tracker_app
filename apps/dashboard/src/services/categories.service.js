import apiClient from '../lib/api';

/**
 * Get all categories, optionally filtered by type
 */
export async function getCategories(type) {
    const query = type ? `?type=${type}` : '';
    return apiClient.get(`/categories${query}`);
}

/**
 * Get a single category by ID
 */
export async function getCategory(id) {
    return apiClient.get(`/categories/${id}`);
}

/**
 * Create a new category
 */
export async function createCategory(data) {
    return apiClient.post('/categories', data);
}

/**
 * Update an existing category
 */
export async function updateCategory(id, data) {
    return apiClient.put(`/categories/${id}`, data);
}

/**
 * Delete a category
 */
export async function deleteCategory(id) {
    return apiClient.delete(`/categories/${id}`);
}

export default {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory,
};
