import { db, wallets, transactions, NewWallet } from '../db/index.js';
import { eq, and, sum, desc, sql } from 'drizzle-orm';
import { createError } from '../middleware/error.middleware.js';

export async function listWallets(userId: string) {
    const result = await db.query.wallets.findMany({
        where: eq(wallets.userId, userId),
        orderBy: [desc(wallets.isPrimary), desc(wallets.createdAt)],
    });

    return result;
}

export async function getTotalAssets(userId: string) {
    // Use the same query method as listWallets to ensure consistency
    const userWallets = await db.query.wallets.findMany({
        where: eq(wallets.userId, userId),
        columns: {
            balance: true
        }
    });

    const total = userWallets.reduce((sum, wallet) => {
        return sum + Number(wallet.balance || 0);
    }, 0);

    // Calculate change from previous month (simplified)
    const changePercent = 5.2; // TODO: Calculate from transaction history

    return {
        totalAssets: total,
        changePercent,
    };
}

export async function getWallet(id: string, userId: string) {
    const result = await db.query.wallets.findFirst({
        where: and(eq(wallets.id, id), eq(wallets.userId, userId)),
    });

    if (!result) {
        throw createError('Wallet not found', 404);
    }

    return result;
}

export async function createWallet(data: NewWallet) {
    // If this is marked as primary, unset other primaries
    if (data.isPrimary) {
        await db
            .update(wallets)
            .set({ isPrimary: false, updatedAt: new Date() })
            .where(eq(wallets.userId, data.userId));
    }

    const [wallet] = await db.insert(wallets).values(data).returning();
    return wallet;
}

export async function updateWallet(
    id: string,
    userId: string,
    data: Partial<NewWallet>
) {
    // If setting as primary, unset other primaries
    if (data.isPrimary) {
        await db
            .update(wallets)
            .set({ isPrimary: false, updatedAt: new Date() })
            .where(and(eq(wallets.userId, userId)));
    }

    const [updated] = await db
        .update(wallets)
        .set({ ...data, updatedAt: new Date() })
        .where(and(eq(wallets.id, id), eq(wallets.userId, userId)))
        .returning();

    if (!updated) {
        throw createError('Wallet not found', 404);
    }

    return updated;
}

export async function deleteWallet(id: string, userId: string) {
    // Check if wallet has transactions
    const transactionCount = await db
        .select({ count: sum(transactions.id) })
        .from(transactions)
        .where(eq(transactions.walletId, id));

    if (transactionCount[0]?.count) {
        throw createError(
            'Cannot delete wallet with existing transactions. Please delete or move transactions first.',
            400
        );
    }

    await db
        .delete(wallets)
        .where(and(eq(wallets.id, id), eq(wallets.userId, userId)));

    return { success: true };
}

export async function getWalletTransactions(
    walletId: string,
    userId: string,
    limit: number = 10
) {
    // Verify wallet belongs to user
    await getWallet(walletId, userId);

    const result = await db.query.transactions.findMany({
        where: and(
            eq(transactions.walletId, walletId),
            eq(transactions.userId, userId)
        ),
        with: {
            category: true,
        },
        orderBy: [desc(transactions.transactionDate), desc(transactions.createdAt)],
        limit,
    });

    return result;
}

export interface TransferParams {
    userId: string;
    fromWalletId: string;
    toWalletId: string;
    amount: number;
    description?: string;
}

export async function transferBetweenWallets({
    userId,
    fromWalletId,
    toWalletId,
    amount,
    description,
}: TransferParams) {
    const fromWallet = await getWallet(fromWalletId, userId);
    const toWallet = await getWallet(toWalletId, userId);

    const fromBalance = parseFloat(fromWallet.balance);
    if (fromBalance < amount) {
        throw createError('Insufficient balance', 400);
    }

    // Update balances
    await db
        .update(wallets)
        .set({
            balance: (fromBalance - amount).toString(),
            updatedAt: new Date(),
        })
        .where(eq(wallets.id, fromWalletId));

    await db
        .update(wallets)
        .set({
            balance: (parseFloat(toWallet.balance) + amount).toString(),
            updatedAt: new Date(),
        })
        .where(eq(wallets.id, toWalletId));

    return {
        success: true,
        fromWallet: fromWallet.name,
        toWallet: toWallet.name,
        amount,
        description,
    };
}
