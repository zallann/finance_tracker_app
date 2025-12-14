import { db, transactions, categories } from '../db/index.js';
import { eq, and, gte, lte, sum, desc } from 'drizzle-orm';

export interface ReportParams {
    userId: string;
    startDate: string;
    endDate: string;
}

export async function getExpenseBreakdown({ userId, startDate, endDate }: ReportParams) {
    const result = await db
        .select({
            categoryId: transactions.categoryId,
            categoryName: categories.name,
            categoryIcon: categories.icon,
            categoryColor: categories.color,
            total: sum(transactions.amount),
        })
        .from(transactions)
        .innerJoin(categories, eq(transactions.categoryId, categories.id))
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'expense'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, startDate),
                lte(transactions.transactionDate, endDate)
            )
        )
        .groupBy(
            transactions.categoryId,
            categories.name,
            categories.icon,
            categories.color
        )
        .orderBy(desc(sum(transactions.amount)));

    // Calculate percentages
    const totalExpense = result.reduce(
        (sum, row) => sum + parseFloat(row.total || '0'),
        0
    );

    return result.map((row) => ({
        categoryId: row.categoryId,
        name: row.categoryName,
        icon: row.categoryIcon,
        color: row.categoryColor,
        amount: parseFloat(row.total || '0'),
        percentage:
            totalExpense > 0
                ? Math.round((parseFloat(row.total || '0') / totalExpense) * 100)
                : 0,
    }));
}

export async function getIncomeBreakdown({ userId, startDate, endDate }: ReportParams) {
    const result = await db
        .select({
            categoryId: transactions.categoryId,
            categoryName: categories.name,
            categoryIcon: categories.icon,
            categoryColor: categories.color,
            total: sum(transactions.amount),
        })
        .from(transactions)
        .innerJoin(categories, eq(transactions.categoryId, categories.id))
        .where(
            and(
                eq(transactions.userId, userId),
                eq(transactions.type, 'income'),
                eq(transactions.status, 'completed'),
                gte(transactions.transactionDate, startDate),
                lte(transactions.transactionDate, endDate)
            )
        )
        .groupBy(
            transactions.categoryId,
            categories.name,
            categories.icon,
            categories.color
        )
        .orderBy(desc(sum(transactions.amount)));

    // Calculate percentages
    const totalIncome = result.reduce(
        (sum, row) => sum + parseFloat(row.total || '0'),
        0
    );

    return result.map((row) => ({
        categoryId: row.categoryId,
        name: row.categoryName,
        icon: row.categoryIcon,
        color: row.categoryColor,
        amount: parseFloat(row.total || '0'),
        percentage:
            totalIncome > 0
                ? Math.round((parseFloat(row.total || '0') / totalIncome) * 100)
                : 0,
    }));
}

export async function getTransactionReport({ userId, startDate, endDate }: ReportParams) {
    const result = await db.query.transactions.findMany({
        where: and(
            eq(transactions.userId, userId),
            gte(transactions.transactionDate, startDate),
            lte(transactions.transactionDate, endDate)
        ),
        with: {
            category: true,
            wallet: true,
        },
        orderBy: [desc(transactions.transactionDate)],
    });

    return result;
}

export async function exportReport(
    params: ReportParams,
    format: 'csv' | 'json' = 'json'
) {
    const data = await getTransactionReport(params);

    if (format === 'csv') {
        const headers = [
            'Date',
            'Description',
            'Category',
            'Type',
            'Amount',
            'Status',
            'Wallet',
        ].join(',');

        const rows = data.map((t) =>
            [
                t.transactionDate,
                `"${t.description || ''}"`,
                t.category.name,
                t.type,
                t.amount,
                t.status,
                t.wallet.name,
            ].join(',')
        );

        return headers + '\n' + rows.join('\n');
    }

    return data;
}
