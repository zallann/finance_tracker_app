import { db, transactions, wallets, NewTransaction } from '../db/index.js';
import { eq, and, gte, lte, desc, asc, like, sql } from 'drizzle-orm';
import { createError } from '../middleware/error.middleware.js';

export interface ListTransactionsParams {
    userId: string;
    page?: number;
    limit?: number;
    startDate?: string;
    endDate?: string;
    type?: 'income' | 'expense';
    categoryId?: string;
    walletId?: string;
    status?: 'pending' | 'completed' | 'cancelled';
    search?: string;
}

export async function listTransactions({
    userId,
    page = 1,
    limit = 10,
    startDate,
    endDate,
    type,
    categoryId,
    walletId,
    status,
    search,
}: ListTransactionsParams) {
    const offset = (page - 1) * limit;
    const conditions = [eq(transactions.userId, userId)];

    if (startDate) {
        conditions.push(gte(transactions.transactionDate, startDate));
    }
    if (endDate) {
        conditions.push(lte(transactions.transactionDate, endDate));
    }
    if (type) {
        conditions.push(eq(transactions.type, type));
    }
    if (categoryId) {
        conditions.push(eq(transactions.categoryId, categoryId));
    }
    if (walletId) {
        conditions.push(eq(transactions.walletId, walletId));
    }
    if (status) {
        conditions.push(eq(transactions.status, status));
    }
    if (search) {
        conditions.push(like(transactions.description, `%${search}%`));
    }

    const [result, countResult] = await Promise.all([
        db.query.transactions.findMany({
            where: and(...conditions),
            with: {
                category: true,
                wallet: true,
            },
            orderBy: [desc(transactions.transactionDate), desc(transactions.createdAt)],
            limit,
            offset,
        }),
        db
            .select({ count: sql<number>`count(*)` })
            .from(transactions)
            .where(and(...conditions)),
    ]);

    const total = Number(countResult[0]?.count || 0);

    return {
        data: result,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    };
}

export async function getTransaction(id: string, userId: string) {
    const result = await db.query.transactions.findFirst({
        where: and(eq(transactions.id, id), eq(transactions.userId, userId)),
        with: {
            category: true,
            wallet: true,
        },
    });

    if (!result) {
        throw createError('Transaction not found', 404);
    }

    return result;
}

export async function createTransaction(data: NewTransaction) {
    const [transaction] = await db.insert(transactions).values(data).returning();

    // Update wallet balance
    const wallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, data.walletId),
    });

    if (wallet) {
        const currentBalance = parseFloat(wallet.balance);
        const amount = parseFloat(data.amount);
        const newBalance =
            data.type === 'income'
                ? currentBalance + amount
                : currentBalance - amount;

        await db
            .update(wallets)
            .set({ balance: newBalance.toString(), updatedAt: new Date() })
            .where(eq(wallets.id, data.walletId));
    }

    return transaction;
}

export async function updateTransaction(
    id: string,
    userId: string,
    data: Partial<NewTransaction>
) {
    // Get existing transaction to handle balance updates
    const existing = await getTransaction(id, userId);

    // Reverse the old transaction effect on wallet
    const oldWallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, existing.walletId),
    });

    if (oldWallet) {
        const currentBalance = parseFloat(oldWallet.balance);
        const oldAmount = parseFloat(existing.amount);
        const reversedBalance =
            existing.type === 'income'
                ? currentBalance - oldAmount
                : currentBalance + oldAmount;

        await db
            .update(wallets)
            .set({ balance: reversedBalance.toString(), updatedAt: new Date() })
            .where(eq(wallets.id, existing.walletId));
    }

    // Update transaction
    const [updated] = await db
        .update(transactions)
        .set({ ...data, updatedAt: new Date() })
        .where(and(eq(transactions.id, id), eq(transactions.userId, userId)))
        .returning();

    // Apply new transaction effect on wallet
    const newWalletId = data.walletId || existing.walletId;
    const newWallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, newWalletId),
    });

    if (newWallet) {
        const currentBalance = parseFloat(newWallet.balance);
        const newAmount = parseFloat(data.amount || existing.amount);
        const newType = data.type || existing.type;
        const newBalance =
            newType === 'income'
                ? currentBalance + newAmount
                : currentBalance - newAmount;

        await db
            .update(wallets)
            .set({ balance: newBalance.toString(), updatedAt: new Date() })
            .where(eq(wallets.id, newWalletId));
    }

    return updated;
}

export async function deleteTransaction(id: string, userId: string) {
    // Get transaction to reverse balance
    const transaction = await getTransaction(id, userId);

    // Reverse the transaction effect on wallet
    const wallet = await db.query.wallets.findFirst({
        where: eq(wallets.id, transaction.walletId),
    });

    if (wallet) {
        const currentBalance = parseFloat(wallet.balance);
        const amount = parseFloat(transaction.amount);
        const newBalance =
            transaction.type === 'income'
                ? currentBalance - amount
                : currentBalance + amount;

        await db
            .update(wallets)
            .set({ balance: newBalance.toString(), updatedAt: new Date() })
            .where(eq(wallets.id, transaction.walletId));
    }

    await db
        .delete(transactions)
        .where(and(eq(transactions.id, id), eq(transactions.userId, userId)));

    return { success: true };
}
