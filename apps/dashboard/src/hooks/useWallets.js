import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as walletsService from '../services/wallets.service';

// Query Keys
export const walletKeys = {
    all: ['wallets'],
    lists: () => [...walletKeys.all, 'list'],
    list: () => [...walletKeys.lists()],
    total: () => [...walletKeys.all, 'total'],
    details: () => [...walletKeys.all, 'detail'],
    detail: (id) => [...walletKeys.details(), id],
    transactions: (id, limit) => [...walletKeys.detail(id), 'transactions', limit],
};

/**
 * Hook to fetch all wallets
 */
export function useWallets() {
    return useQuery({
        queryKey: walletKeys.list(),
        queryFn: walletsService.getWallets,
    });
}

/**
 * Hook to fetch total assets
 */
export function useTotalAssets() {
    return useQuery({
        queryKey: walletKeys.total(),
        queryFn: walletsService.getTotalAssets,
    });
}

/**
 * Hook to fetch a single wallet by ID
 */
export function useWallet(id) {
    return useQuery({
        queryKey: walletKeys.detail(id),
        queryFn: () => walletsService.getWallet(id),
        enabled: !!id,
    });
}

/**
 * Hook to fetch transactions for a specific wallet
 */
export function useWalletTransactions(id, limit = 10) {
    return useQuery({
        queryKey: walletKeys.transactions(id, limit),
        queryFn: () => walletsService.getWalletTransactions(id, limit),
        enabled: !!id,
    });
}

/**
 * Hook to create a new wallet
 */
export function useCreateWallet() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletsService.createWallet,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
        },
    });
}

/**
 * Hook to transfer between wallets
 */
export function useTransferBetweenWallets() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletsService.transferBetweenWallets,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
            queryClient.invalidateQueries({ queryKey: ['dashboard'] });
        },
    });
}

/**
 * Hook to update a wallet
 */
export function useUpdateWallet() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }) => walletsService.updateWallet(id, data),
        onSuccess: (_, { id }) => {
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
            queryClient.invalidateQueries({ queryKey: walletKeys.detail(id) });
        },
    });
}

/**
 * Hook to delete a wallet
 */
export function useDeleteWallet() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: walletsService.deleteWallet,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: walletKeys.all });
        },
    });
}

export default {
    useWallets,
    useTotalAssets,
    useWallet,
    useWalletTransactions,
    useCreateWallet,
    useTransferBetweenWallets,
    useUpdateWallet,
    useDeleteWallet,
    walletKeys,
};
