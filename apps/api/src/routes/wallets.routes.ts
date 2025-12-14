import { Router, Request, Response, NextFunction } from 'express';
import * as walletService from '../services/wallet.service.js';

const router = Router();

// GET /api/wallets
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const wallets = await walletService.listWallets(req.user!.id);
        res.json({ success: true, data: wallets });
    } catch (error) {
        next(error);
    }
});

// GET /api/wallets/total
router.get('/total', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const total = await walletService.getTotalAssets(req.user!.id);
        res.json({ success: true, data: total });
    } catch (error) {
        next(error);
    }
});

// GET /api/wallets/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const wallet = await walletService.getWallet(req.params.id, req.user!.id);
        res.json({ success: true, data: wallet });
    } catch (error) {
        next(error);
    }
});

// GET /api/wallets/:id/transactions
router.get('/:id/transactions', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const limit = parseInt(req.query.limit as string) || 10;
        const transactions = await walletService.getWalletTransactions(
            req.params.id,
            req.user!.id,
            limit
        );
        res.json({ success: true, data: transactions });
    } catch (error) {
        next(error);
    }
});

// POST /api/wallets
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const wallet = await walletService.createWallet({
            ...req.body,
            userId: req.user!.id,
        });
        res.status(201).json({ success: true, data: wallet });
    } catch (error) {
        next(error);
    }
});

// POST /api/wallets/transfer
router.post('/transfer', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await walletService.transferBetweenWallets({
            userId: req.user!.id,
            ...req.body,
        });
        res.json({ success: true, data: result });
    } catch (error) {
        next(error);
    }
});

// PUT /api/wallets/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const wallet = await walletService.updateWallet(
            req.params.id,
            req.user!.id,
            req.body
        );
        res.json({ success: true, data: wallet });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/wallets/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        await walletService.deleteWallet(req.params.id, req.user!.id);
        res.json({ success: true, message: 'Wallet deleted' });
    } catch (error) {
        next(error);
    }
});

export default router;
