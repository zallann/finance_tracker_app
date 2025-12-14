import apiClient from '../lib/api';

/**
 * Get the current user's profile
 */
export async function getProfile() {
    return apiClient.get('/users/profile');
}

/**
 * Update the current user's profile
 */
export async function updateProfile(data) {
    return apiClient.put('/users/profile', data);
}

/**
 * Change the current user's password
 */
export async function changePassword(currentPassword, newPassword) {
    return apiClient.put('/users/password', {
        currentPassword,
        newPassword,
    });
}

/**
 * Delete the current user's account
 */
export async function deleteAccount() {
    return apiClient.delete('/users');
}

export default {
    getProfile,
    updateProfile,
    changePassword,
    deleteAccount,
};
