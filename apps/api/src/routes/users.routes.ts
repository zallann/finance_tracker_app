import { Router, Request, Response, NextFunction } from 'express';
import * as userService from '../services/user.service.js';
import { auth } from '../lib/auth.js';
import { fromNodeHeaders } from 'better-auth/node';

const router = Router();

// GET /api/users/profile
router.get('/profile', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const profile = await userService.getUserProfile(req.user!.id);
        res.json({ success: true, data: profile });
    } catch (error) {
        next(error);
    }
});

// PUT /api/users/profile
router.put('/profile', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, image } = req.body;
        const profile = await userService.updateUserProfile(req.user!.id, {
            name,
            image,
        });
        res.json({ success: true, data: profile });
    } catch (error) {
        next(error);
    }
});

// PUT /api/users/password
router.put('/password', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Use Better Auth to change password
        const result = await auth.api.changePassword({
            headers: fromNodeHeaders(req.headers),
            body: {
                currentPassword,
                newPassword,
            },
        });

        res.json({ success: true, message: 'Password updated successfully' });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/users
router.delete('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        await userService.deleteUserAccount(req.user!.id);
        res.json({ success: true, message: 'Account deleted successfully' });
    } catch (error) {
        next(error);
    }
});

export default router;
