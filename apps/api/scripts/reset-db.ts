import { db } from '../src/db/index.js';
import { sql } from 'drizzle-orm';
import 'dotenv/config';

async function reset() {
    console.log('🗑️ Resetting database...');
    try {
        await db.execute(sql`DROP SCHEMA public CASCADE;`);
        await db.execute(sql`CREATE SCHEMA public;`);
        console.log('✅ Database reset complete');
    } catch (error) {
        console.error('❌ Failed to reset database:', error);
    }
    process.exit(0);
}

reset();
