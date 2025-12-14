import { Router, Request, Response, NextFunction } from 'express';
import * as transactionService from '../services/transaction.service.js';

const router = Router();

// GET /api/transactions
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await transactionService.listTransactions({
            userId: req.user!.id,
            page: parseInt(req.query.page as string) || 1,
            limit: parseInt(req.query.limit as string) || 10,
            startDate: req.query.startDate as string,
            endDate: req.query.endDate as string,
            type: req.query.type as 'income' | 'expense',
            categoryId: req.query.categoryId as string,
            walletId: req.query.walletId as string,
            status: req.query.status as 'pending' | 'completed' | 'cancelled',
            search: req.query.search as string,
        });
        res.json({ success: true, ...result });
    } catch (error) {
        next(error);
    }
});

// GET /api/transactions/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const transaction = await transactionService.getTransaction(
            req.params.id,
            req.user!.id
        );
        res.json({ success: true, data: transaction });
    } catch (error) {
        next(error);
    }
});

// POST /api/transactions
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const transaction = await transactionService.createTransaction({
            ...req.body,
            userId: req.user!.id,
        });
        res.status(201).json({ success: true, data: transaction });
    } catch (error) {
        next(error);
    }
});

// PUT /api/transactions/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const transaction = await transactionService.updateTransaction(
            req.params.id,
            req.user!.id,
            req.body
        );
        res.json({ success: true, data: transaction });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/transactions/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        await transactionService.deleteTransaction(req.params.id, req.user!.id);
        res.json({ success: true, message: 'Transaction deleted' });
    } catch (error) {
        next(error);
    }
});

export default router;
