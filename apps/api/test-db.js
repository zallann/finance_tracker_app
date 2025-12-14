import postgres from 'postgres';

const sql = postgres('postgresql://postgres:postgres@localhost:5432/finance_dashboard');

async function test() {
    try {
        const result = await sql`SELECT 1 as val`;
        console.log('✅ Connection successful!', result);
    } catch (error) {
        console.error('❌ Connection failed:', error);
    } finally {
        await sql.end();
    }
}

test();
