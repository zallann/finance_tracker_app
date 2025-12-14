import { Request, Response, NextFunction } from 'express';
import { auth, Session } from '../lib/auth.js';
import { fromNodeHeaders } from 'better-auth/node';

declare global {
    namespace Express {
        interface Request {
            user?: Session['user'];
            session?: Session['session'];
        }
    }
}

export async function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
        });

        if (!session) {
            return res.status(401).json({
                success: false,
                error: 'Unauthorized',
            });
        }

        req.user = session.user;
        req.session = session.session;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(401).json({
            success: false,
            error: 'Authentication failed',
        });
    }
}

export function optionalAuthMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    auth.api
        .getSession({
            headers: fromNodeHeaders(req.headers),
        })
        .then((session) => {
            if (session) {
                req.user = session.user;
                req.session = session.session;
            }
            next();
        })
        .catch(() => {
            next();
        });
}
