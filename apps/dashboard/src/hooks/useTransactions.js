import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as transactionsService from '../services/transactions.service';

// Query Keys
export const transactionKeys = {
    all: ['transactions'],
    lists: () => [...transactionKeys.all, 'list'],
    list: (params) => [...transactionKeys.lists(), params],
    details: () => [...transactionKeys.all, 'detail'],
    detail: (id) => [...transactionKeys.details(), id],
};

/**
 * Hook to fetch paginated transactions with filters
 */
export function useTransactions(params = {}) {
    return useQuery({
        queryKey: transactionKeys.list(params),
        queryFn: () => transactionsService.getTransactions(params),
    });
}

/**
 * Hook to fetch a single transaction by ID
 */
export function useTransaction(id) {
    return useQuery({
        queryKey: transactionKeys.detail(id),
        queryFn: () => transactionsService.getTransaction(id),
        enabled: !!id,
    });
}

/**
 * Hook to create a new transaction
 */
export function useCreateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: transactionsService.createTransaction,
        onSuccess: () => {
            // Invalidate all transaction-related queries
            queryClient.invalidateQueries({ queryKey: transactionKeys.all });
            // Also invalidate dashboard and wallet queries as they may show transactions
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
            queryClient.invalidateQueries({ queryKey: ['wallets'] });
        },
    });
}

/**
 * Hook to update an existing transaction
 */
export function useUpdateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => transactionsService.updateTransaction(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: transactionKeys.all });
            queryClient.invalidateQueries({ queryKey: transactionKeys.detail(id) });
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
            queryClient.invalidateQueries({ queryKey: ['wallets'] });
        },
    });
}

/**
 * Hook to delete a transaction
 */
export function useDeleteTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: transactionsService.deleteTransaction,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: transactionKeys.all });
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
            queryClient.invalidateQueries({ queryKey: ['wallets'] });
        },
    });
}

export default {
    useTransactions,
    useTransaction,
    useCreateTransaction,
    useUpdateTransaction,
    useDeleteTransaction,
    transactionKeys,
};
