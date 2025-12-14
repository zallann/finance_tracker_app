import { useSession, signIn, signUp, signOut } from '../lib/auth-client';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

/**
 * Hook for accessing auth session
 */
export function useAuth() {
    const { data: session, isPending, error, refetch } = useSession();

    return {
        user: session?.user ?? null,
        session: session?.session ?? null,
        isLoading: isPending,
        isAuthenticated: !!session?.user,
        error,
        refetch,
    };
}

/**
 * Hook for sign in functionality
 */
export function useSignIn() {
    const navigate = useNavigate();

    const handleSignIn = useCallback(async (email, password, options = {}) => {
        try {
            const result = await signIn.email({
                email,
                password,
            });

            if (result.error) {
                throw new Error(result.error.message || 'Failed to sign in');
            }

            if (options.redirectTo) {
                navigate(options.redirectTo);
            }

            return result;
        } catch (error) {
            throw error;
        }
    }, [navigate]);

    return { signIn: handleSignIn };
}

/**
 * Hook for sign up functionality
 */
export function useSignUp() {
    const navigate = useNavigate();

    const handleSignUp = useCallback(async (email, password, name, options = {}) => {
        try {
            const result = await signUp.email({
                email,
                password,
                name,
            });

            if (result.error) {
                throw new Error(result.error.message || 'Failed to sign up');
            }

            if (options.redirectTo) {
                navigate(options.redirectTo);
            }

            return result;
        } catch (error) {
            throw error;
        }
    }, [navigate]);

    return { signUp: handleSignUp };
}

/**
 * Hook for sign out functionality
 */
export function useSignOut() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const handleSignOut = useCallback(async (options = {}) => {
        try {
            await signOut();

            // Clear all data from cache to prevent data leakage between users
            queryClient.clear();

            if (options.redirectTo) {
                navigate(options.redirectTo);
            } else {
                navigate('/login');
            }
        } catch (error) {
            throw error;
        }
    }, [navigate, queryClient]);

    return { signOut: handleSignOut };
}

export default {
    useAuth,
    useSignIn,
    useSignUp,
    useSignOut,
};
