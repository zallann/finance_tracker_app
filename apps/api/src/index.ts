import express from 'express';
import cors from 'cors';
import 'dotenv/config';

import routes from './routes/index.js';
import { errorMiddleware, notFoundMiddleware } from './middleware/index.js';
import { seedSystemCategories } from './services/category.service.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(
    cors({
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true,
    })
);
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api', routes);

// Error handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// Start server
async function start() {
    try {
        // Seed system categories on startup
        await seedSystemCategories();
        console.log('✅ System categories initialized');

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📚 API docs: http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

start();
