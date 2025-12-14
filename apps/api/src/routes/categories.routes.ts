import { Router, Request, Response, NextFunction } from 'express';
import * as categoryService from '../services/category.service.js';

const router = Router();

// GET /api/categories
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const type = req.query.type as 'income' | 'expense' | undefined;
        const categories = await categoryService.listCategories(req.user!.id, type);
        res.json({ success: true, data: categories });
    } catch (error) {
        next(error);
    }
});

// GET /api/categories/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await categoryService.getCategory(
            req.params.id,
            req.user!.id
        );
        res.json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
});

// POST /api/categories
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await categoryService.createCategory({
            ...req.body,
            userId: req.user!.id,
        });
        res.status(201).json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
});

// PUT /api/categories/:id
router.put('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const category = await categoryService.updateCategory(
            req.params.id,
            req.user!.id,
            req.body
        );
        res.json({ success: true, data: category });
    } catch (error) {
        next(error);
    }
});

// DELETE /api/categories/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
    try {
        await categoryService.deleteCategory(req.params.id, req.user!.id);
        res.json({ success: true, message: 'Category deleted' });
    } catch (error) {
        next(error);
    }
});

export default router;
