import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';

import authRoutes from './auth.routes.js';
import dashboardRoutes from './dashboard.routes.js';
import transactionsRoutes from './transactions.routes.js';
import walletsRoutes from './wallets.routes.js';
import categoriesRoutes from './categories.routes.js';
import reportsRoutes from './reports.routes.js';
import usersRoutes from './users.routes.js';

const router = Router();

// Public routes
router.use('/auth', authRoutes);

// Protected routes - require authentication
router.use('/dashboard', authMiddleware, dashboardRoutes);
router.use('/transactions', authMiddleware, transactionsRoutes);
router.use('/wallets', authMiddleware, walletsRoutes);
router.use('/categories', authMiddleware, categoriesRoutes);
router.use('/reports', authMiddleware, reportsRoutes);
router.use('/users', authMiddleware, usersRoutes);

export default router;
