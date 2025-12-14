import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // Send cookies for session auth
    headers: {
        'Content-Type': 'application/json',
    },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response) {
            // Handle specific error codes
            if (error.response.status === 401) {
                // Redirect to login on unauthorized
                window.location.href = '/login';
            }
            throw new Error(error.response.data?.error || 'An error occurred');
        }
        throw error;
    }
);

export default apiClient;
