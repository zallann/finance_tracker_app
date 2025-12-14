import { Router, Request, Response, NextFunction } from 'express';
import * as dashboardService from '../services/dashboard.service.js';

const router = Router();

// GET /api/dashboard/metrics
router.get('/metrics', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { startDate, endDate } = req.query;
        const metrics = await dashboardService.getMetrics({
            userId: req.user!.id,
            startDate: startDate ? new Date(startDate as string) : undefined,
            endDate: endDate ? new Date(endDate as string) : undefined,
        });
        res.json({ success: true, data: metrics });
    } catch (error) {
        next(error);
    }
});

// GET /api/dashboard/chart
router.get('/chart', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const period = (req.query.period as '7d' | '30d' | '1y') || '7d';
        const chartData = await dashboardService.getChartData({
            userId: req.user!.id,
            period,
        });
        res.json({ success: true, data: chartData });
    } catch (error) {
        next(error);
    }
});

// GET /api/dashboard/recent-transactions
router.get('/recent-transactions', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const limit = parseInt(req.query.limit as string) || 5;
        const transactions = await dashboardService.getRecentTransactions(
            req.user!.id,
            limit
        );
        res.json({ success: true, data: transactions });
    } catch (error) {
        next(error);
    }
});

export default router;
