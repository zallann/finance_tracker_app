import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as usersService from '../services/users.service';

// Query Keys
export const userKeys = {
    all: ['users'],
    profile: () => [...userKeys.all, 'profile'],
};

/**
 * Hook to fetch user profile
 */
export function useProfile() {
    return useQuery({
        queryKey: userKeys.profile(),
        queryFn: usersService.getProfile,
    });
}

/**
 * Hook to update user profile
 */
export function useUpdateProfile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: usersService.updateProfile,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: userKeys.profile() });
        },
    });
}

/**
 * Hook to change password
 */
export function useChangePassword() {
    return useMutation({
        mutationFn: ({ currentPassword, newPassword }) =>
            usersService.changePassword(currentPassword, newPassword),
    });
}

/**
 * Hook to delete user account
 */
export function useDeleteAccount() {
    return useMutation({
        mutationFn: usersService.deleteAccount,
    });
}

export default {
    useProfile,
    useUpdateProfile,
    useChangePassword,
    useDeleteAccount,
    userKeys,
};
