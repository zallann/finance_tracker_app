import { db, categories, NewCategory } from '../db/index.js';
import { eq, and, or, isNull, desc } from 'drizzle-orm';
import { createError } from '../middleware/error.middleware.js';

// Default system categories
export const systemCategories = [
    // Expense categories
    { name: 'Makanan & Minuman', type: 'expense' as const, icon: 'restaurant', color: '#FF6B6B' },
    { name: 'Transportasi', type: 'expense' as const, icon: 'directions_car', color: '#4ECDC4' },
    { name: 'Listrik & Air', type: 'expense' as const, icon: 'bolt', color: '#FFE66D' },
    { name: 'Belanja', type: 'expense' as const, icon: 'shopping_bag', color: '#95E1D3' },
    { name: 'Gaji & Upah', type: 'expense' as const, icon: 'payments', color: '#F38181' },
    { name: 'Operasional Kantor', type: 'expense' as const, icon: 'business', color: '#AA96DA' },
    { name: 'Pemasaran', type: 'expense' as const, icon: 'campaign', color: '#FCBAD3' },
    { name: 'Software & Langganan', type: 'expense' as const, icon: 'apps', color: '#A8D8EA' },
    { name: 'Infrastruktur', type: 'expense' as const, icon: 'cloud', color: '#C9CBA3' },
    { name: 'Inventaris', type: 'expense' as const, icon: 'inventory', color: '#E8D5B7' },
    // Income categories
    { name: 'Jasa Konsultasi', type: 'income' as const, icon: 'handshake', color: '#49E619' },
    { name: 'Produk Digital', type: 'income' as const, icon: 'digital_wellbeing', color: '#00D9FF' },
    { name: 'Penjualan', type: 'income' as const, icon: 'point_of_sale', color: '#FFD93D' },
    { name: 'Investasi', type: 'income' as const, icon: 'trending_up', color: '#6BCB77' },
];

export async function seedSystemCategories() {
    // Check if system categories exist
    const existing = await db.query.categories.findFirst({
        where: eq(categories.isSystem, true),
    });

    if (existing) {
        return { message: 'System categories already exist' };
    }

    // Insert system categories
    await db.insert(categories).values(
        systemCategories.map((cat) => ({
            ...cat,
            isSystem: true,
            userId: null,
        }))
    );

    return { message: 'System categories created' };
}

export async function listCategories(userId: string, type?: 'income' | 'expense') {
    const conditions = [
        or(eq(categories.isSystem, true), eq(categories.userId, userId)),
    ];

    if (type) {
        conditions.push(eq(categories.type, type));
    }

    const result = await db.query.categories.findMany({
        where: and(...conditions),
        orderBy: [desc(categories.isSystem), categories.name],
    });

    return result;
}

export async function getCategory(id: string, userId: string) {
    const result = await db.query.categories.findFirst({
        where: and(
            eq(categories.id, id),
            or(eq(categories.isSystem, true), eq(categories.userId, userId))
        ),
    });

    if (!result) {
        throw createError('Category not found', 404);
    }

    return result;
}

export async function createCategory(data: NewCategory) {
    // Cannot create system category via API
    const [category] = await db
        .insert(categories)
        .values({ ...data, isSystem: false })
        .returning();

    return category;
}

export async function updateCategory(
    id: string,
    userId: string,
    data: Partial<NewCategory>
) {
    // Cannot update system categories
    const existing = await getCategory(id, userId);
    if (existing.isSystem) {
        throw createError('Cannot update system category', 403);
    }

    const [updated] = await db
        .update(categories)
        .set(data)
        .where(and(eq(categories.id, id), eq(categories.userId, userId)))
        .returning();

    return updated;
}

export async function deleteCategory(id: string, userId: string) {
    const existing = await getCategory(id, userId);

    if (existing.isSystem) {
        throw createError('Cannot delete system category', 403);
    }

    await db
        .delete(categories)
        .where(and(eq(categories.id, id), eq(categories.userId, userId)));

    return { success: true };
}
