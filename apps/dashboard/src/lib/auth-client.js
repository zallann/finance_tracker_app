import { createAuthClient } from 'better-auth/react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const authClient = createAuthClient({
    baseURL: `${API_BASE_URL}/auth`,
});

// Export commonly used auth methods
export const {
    signIn,
    signUp,
    signOut,
    useSession,
    getSession,
} = authClient;

export default authClient;
