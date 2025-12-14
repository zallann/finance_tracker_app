import { db, transactions, wallets, categories } from '../db/index.js';
import { eq, and, gte, lte, sum, sql, desc } from 'drizzle-orm';

export interface MetricsParams {
    userId: string;
    startDate?: Date;
    endDate?: Date;
}

export interface ChartParams {
    userId: string;
    period: '7d' | '30d' | '1y';
}

export async function getMetrics({ userId, startDate, endDate }: MetricsParams) {
    const now = new Date();
    const start = startDate || new Date(now.getFullYear(), now.getMonth(), 1);
    const end = endDate || now;

    const startStr = start.toISOString().split('T')[0];
    const endStr = end.toISOString().split('T')[0];

    // Get totals for the period
    const incomeResult = await db
        .select({ total: sum(transactions.amount) })
        .from(transactions)
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'income'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, startStr),
                lte(transactions.transactionDate, endStr)
            )
        );

    const expenseResult = await db
        .select({ total: sum(transactions.amount) })
        .from(transactions)
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'expense'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, startStr),
                lte(transactions.transactionDate, endStr)
            )
        );

    const totalIncome = parseFloat(incomeResult[0]?.total || '0');
    const totalExpense = parseFloat(expenseResult[0]?.total || '0');
    const netProfit = totalIncome - totalExpense;

    // Get previous period for comparison
    const periodDays = Math.floor(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    const prevStart = new Date(start.getTime() - periodDays * 24 * 60 * 60 * 1000);
    const prevEnd = new Date(start.getTime() - 1);

    const prevStartStr = prevStart.toISOString().split('T')[0];
    const prevEndStr = prevEnd.toISOString().split('T')[0];

    const prevIncomeResult = await db
        .select({ total: sum(transactions.amount) })
        .from(transactions)
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'income'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, prevStartStr),
                lte(transactions.transactionDate, prevEndStr)
            )
        );

    const prevExpenseResult = await db
        .select({ total: sum(transactions.amount) })
        .from(transactions)
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'expense'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, prevStartStr),
                lte(transactions.transactionDate, prevEndStr)
            )
        );

    const prevTotalIncome = parseFloat(prevIncomeResult[0]?.total || '0');
    const prevTotalExpense = parseFloat(prevExpenseResult[0]?.total || '0');

    const incomeChange =
        prevTotalIncome > 0
            ? ((totalIncome - prevTotalIncome) / prevTotalIncome) * 100
            : 0;
    const expenseChange =
        prevTotalExpense > 0
            ? ((totalExpense - prevTotalExpense) / prevTotalExpense) * 100
            : 0;
    const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

    return {
        totalIncome,
        totalExpense,
        netProfit,
        incomeChange: Math.round(incomeChange * 10) / 10,
        expenseChange: Math.round(expenseChange * 10) / 10,
        incomeChangeDiff: totalIncome - prevTotalIncome,
        expenseChangeDiff: totalExpense - prevTotalExpense,
        profitMargin: Math.round(profitMargin * 10) / 10,
    };
}

export async function getChartData({ userId, period }: ChartParams) {
    const now = new Date();
    let startDate: Date;
    let groupBy: 'day' | 'week' | 'month';

    switch (period) {
        case '7d':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            groupBy = 'day';
            break;
        case '30d':
            startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            groupBy = 'day';
            break;
        case '1y':
            startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
            groupBy = 'month';
            break;
    }

    const startStr = startDate.toISOString().split('T')[0];

    const result = await db
        .select({
            date: transactions.transactionDate,
            type: transactions.type,
            total: sum(transactions.amount),
        })
        .from(transactions)
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, startStr)
            )
        )
        .groupBy(transactions.transactionDate, transactions.type)
        .orderBy(transactions.transactionDate);

    // Transform data for chart
    const chartData: { date: string; income: number; expense: number }[] = [];
    const dataMap = new Map<
        string,
        { income: number; expense: number }
    >();

    for (const row of result) {
        const date = row.date;
        if (!dataMap.has(date)) {
            dataMap.set(date, { income: 0, expense: 0 });
        }
        const entry = dataMap.get(date)!;
        if (row.type === 'income') {
            entry.income = parseFloat(row.total || '0');
        } else {
            entry.expense = parseFloat(row.total || '0');
        }
    }

    dataMap.forEach((value, date) => {
        chartData.push({ date, ...value });
    });

    return chartData;
}

export async function getRecentTransactions(userId: string, limit: number = 5) {
    const result = await db.query.transactions.findMany({
        where: eq(transactions.userId, userId),
        with: {
            category: true,
            wallet: true,
        },
        orderBy: [desc(transactions.transactionDate), desc(transactions.createdAt)],
        limit,
    });

    return result;
}
