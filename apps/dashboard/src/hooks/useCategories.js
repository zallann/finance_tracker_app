import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as categoriesService from '../services/categories.service';

// Query Keys
export const categoryKeys = {
    all: ['categories'],
    lists: () => [...categoryKeys.all, 'list'],
    list: (type) => [...categoryKeys.lists(), { type }],
    details: () => [...categoryKeys.all, 'detail'],
    detail: (id) => [...categoryKeys.details(), id],
};

/**
 * Hook to fetch all categories, optionally filtered by type
 */
export function useCategories(type) {
    return useQuery({
        queryKey: categoryKeys.list(type),
        queryFn: () => categoriesService.getCategories(type),
    });
}

/**
 * Hook to fetch a single category by ID
 */
export function useCategory(id) {
    return useQuery({
        queryKey: categoryKeys.detail(id),
        queryFn: () => categoriesService.getCategory(id),
        enabled: !!id,
    });
}

/**
 * Hook to create a new category
 */
export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: categoriesService.createCategory,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}

/**
 * Hook to update a category
 */
export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => categoriesService.updateCategory(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.all });
            queryClient.invalidateQueries({ queryKey: categoryKeys.detail(id) });
        },
    });
}

/**
 * Hook to delete a category
 */
export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: categoriesService.deleteCategory,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: categoryKeys.all });
        },
    });
}

export default {
    useCategories,
    useCategory,
    useCreateCategory,
    useUpdateCategory,
    useDeleteCategory,
    categoryKeys,
};
