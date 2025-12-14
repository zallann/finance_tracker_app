import { Router, Request, Response } from 'express';
import { toNodeHandler } from 'better-auth/node';
import { auth } from '../lib/auth.js';

const router = Router();

// Better Auth handles all auth routes
router.all('/*', toNodeHandler(auth));

export default router;
