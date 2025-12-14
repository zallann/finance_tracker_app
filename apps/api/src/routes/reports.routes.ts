import { Router, Request, Response, NextFunction } from 'express';
import * as reportService from '../services/report.service.js';

const router = Router();

// GET /api/reports/expense-breakdown
router.get('/expense-breakdown', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { startDate, endDate } = req.query;
        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                error: 'startDate and endDate are required',
            });
        }

        const breakdown = await reportService.getExpenseBreakdown({
            userId: req.user!.id,
            startDate: startDate as string,
            endDate: endDate as string,
        });
        res.json({ success: true, data: breakdown });
    } catch (error) {
        next(error);
    }
});

// GET /api/reports/income-sources
router.get('/income-sources', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { startDate, endDate } = req.query;
        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                error: 'startDate and endDate are required',
            });
        }

        const breakdown = await reportService.getIncomeBreakdown({
            userId: req.user!.id,
            startDate: startDate as string,
            endDate: endDate as string,
        });
        res.json({ success: true, data: breakdown });
    } catch (error) {
        next(error);
    }
});

// GET /api/reports/export
router.get('/export', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { startDate, endDate, format } = req.query;
        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                error: 'startDate and endDate are required',
            });
        }

        const exportFormat = (format as 'csv' | 'json') || 'json';
        const data = await reportService.exportReport(
            {
                userId: req.user!.id,
                startDate: startDate as string,
                endDate: endDate as string,
            },
            exportFormat
        );

        if (exportFormat === 'csv') {
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader(
                'Content-Disposition',
                `attachment; filename=report_${startDate}_${endDate}.csv`
            );
            return res.send(data);
        }

        res.json({ success: true, data });
    } catch (error) {
        next(error);
    }
});

export default router;
