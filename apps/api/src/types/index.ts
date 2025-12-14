import { Session } from '../lib/auth.js';

declare global {
    namespace Express {
        interface Request {
            user?: Session['user'];
            session?: Session['session'];
        }
    }
}

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
