import { db, users } from '../db/index.js';
import { eq } from 'drizzle-orm';
import { createError } from '../middleware/error.middleware.js';

export async function getUserProfile(userId: string) {
    const user = await db.query.users.findFirst({
        where: eq(users.id, userId),
    });

    if (!user) {
        throw createError('User not found', 404);
    }

    // Don't expose sensitive fields
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        role: user.role,
        createdAt: user.createdAt,
    };
}

export async function updateUserProfile(
    userId: string,
    data: { name?: string; image?: string }
) {
    const [updated] = await db
        .update(users)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(users.id, userId))
        .returning();

    if (!updated) {
        throw createError('User not found', 404);
    }

    return {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        image: updated.image,
        role: updated.role,
    };
}

export async function deleteUserAccount(userId: string) {
    // This will cascade delete all related data (sessions, wallets, transactions, etc.)
    await db.delete(users).where(eq(users.id, userId));

    return { success: true };
}
