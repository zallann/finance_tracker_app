import React, { createContext, useContext } from 'react';
import { useSession } from '../lib/auth-client';

const AuthContext = createContext(null);

/**
 * Auth Provider component that wraps the application
 * Provides auth state to all child components
 */
export function AuthProvider({ children }) {
    const { data: session, isPending, error, refetch } = useSession();

    const value = {
        user: session?.user ?? null,
        session: session?.session ?? null,
        isLoading: isPending,
        isAuthenticated: !!session?.user,
        error,
        refetch,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Hook to access auth context
 */
export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
}

export default AuthProvider;
