import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useWallets, useCreateWallet, useUpdateWallet } from '../hooks/useWallets';

const Dompet = () => {
    const { data: walletsResponse, isLoading: isWalletsLoading } = useWallets();

    // Default to empty array if data isn't available yet
    const wallets = walletsResponse?.data || [];

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const getWalletIcon = (type) => {
        switch (type) {
            case 'bank': return 'account_balance';
            case 'cash': return 'payments';
            case 'e-wallet': return 'account_balance_wallet';
            case 'credit_card': return 'credit_card';
            default: return 'wallet';
        }
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingWallet, setEditingWallet] = useState(null);
    const [walletData, setWalletData] = useState({
        name: '',
        type: 'bank',
        balance: 0
    });

    const createWalletMutation = useCreateWallet();
    const updateWalletMutation = useUpdateWallet();

    const openCreateModal = () => {
        setEditingWallet(null);
        setWalletData({ name: '', type: 'bank', balance: 0 });
        setIsModalOpen(true);
    };

    const openEditModal = (wallet) => {
        setEditingWallet(wallet);
        setWalletData({
            name: wallet.name,
            type: wallet.type,
            balance: wallet.balance
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...walletData,
            balance: Number(walletData.balance)
        };

        if (editingWallet) {
            updateWalletMutation.mutate({ id: editingWallet.id, data: payload }, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    setEditingWallet(null);
                }
            });
        } else {
            createWalletMutation.mutate(payload, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    setWalletData({ name: '', type: 'bank', balance: 0 });
                }
            });
        }
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-[#131811] dark:text-white font-display overflow-hidden">
            <Sidebar />
            <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden relative">
                <Header title="Dompet Saya" subtitle="Kelola akun bank, kas tunai, dan kartu kredit perusahaan." />

                <div className="flex flex-col gap-8 p-8 max-w-[1400px] mx-auto w-full pb-24">
                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {isWalletsLoading ? (
                            [1, 2, 3].map((i) => (
                                <div key={i} className="h-64 animate-pulse rounded-2xl bg-[#2c3829]"></div>
                            ))
                        ) : wallets.length > 0 ? (
                            wallets.map((wallet) => (
                                <div key={wallet.id} className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-card-dark p-6 transition-all hover:bg-card-hover border border-[#2c3829] hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                                    {wallet.isMain && (
                                        <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 translate-y--8 rounded-full bg-primary/5 blur-3xl transition-all group-hover:bg-primary/10"></div>
                                    )}
                                    <div className="flex items-start justify-between z-10">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2c3829] text-white">
                                            <span className="material-symbols-outlined text-3xl">{getWalletIcon(wallet.type)}</span>
                                        </div>
                                        <button className="text-secondary-text hover:text-white transition-colors rounded-full p-1 hover:bg-[#2c3829]">
                                            <span className="material-symbols-outlined">more_horiz</span>
                                        </button>
                                    </div>
                                    <div className="mt-8 z-10">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="text-base font-bold text-white">{wallet.name}</p>
                                            {wallet.isMain && (
                                                <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-bold text-primary uppercase">Utama</span>
                                            )}
                                        </div>
                                        <p className="text-sm text-secondary-text capitalize tracking-wider">{wallet.type.replace('_', ' ')}</p>
                                    </div>
                                    <div className="mt-6 border-t border-[#2c3829] pt-4 z-10">
                                        <p className="text-xs font-medium text-secondary-text uppercase mb-1">Saldo Tersedia</p>
                                        <h4 className="text-2xl font-bold text-white">{formatCurrency(wallet.balance)}</h4>
                                    </div>
                                    <div className="mt-4 flex gap-2">
                                        <button
                                            onClick={() => openEditModal(wallet)}
                                            className="w-full rounded-lg border border-[#2c3829] py-2 text-xs font-bold text-secondary-text hover:text-white hover:border-white transition-colors"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center p-12 text-secondary-text border border-dashed border-[#2c3829] rounded-2xl">
                                <span className="material-symbols-outlined text-4xl mb-4">account_balance_wallet</span>
                                <p>Belum ada dompet atau akun yang ditambahkan.</p>
                            </div>
                        )}

                        {/* Add New Account Button */}
                        <button
                            onClick={openCreateModal}
                            className="group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#2c3829] bg-transparent p-6 transition-all hover:border-primary hover:bg-[#2c3829]/30 min-h-[300px]"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2c3829] text-secondary-text group-hover:bg-primary group-hover:text-[#131811] transition-all group-hover:scale-110 mb-4">
                                <span className="material-symbols-outlined text-3xl">add</span>
                            </div>
                            <h4 className="text-lg font-bold text-white">Tambah Akun Baru</h4>
                            <p className="text-sm text-secondary-text text-center mt-2 max-w-[200px]">Tambahkan bank, e-wallet, atau akun kredit lainnya.</p>
                        </button>
                    </div>
                </div>

                <button
                    onClick={openCreateModal}
                    className="fixed bottom-8 right-8 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-[#131811] shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-95"
                >
                    <span className="material-symbols-outlined text-3xl font-bold">add</span>
                </button>

                {/* Add/Edit Wallet Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                        <div className="w-full max-w-md bg-card-dark rounded-2xl border border-[#2c3829] shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 border-b border-[#2c3829] flex justify-between items-center">
                                <h3 className="text-lg font-bold text-white">{editingWallet ? 'Edit Wallet' : 'Tambah Wallet Baru'}</h3>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-secondary-text hover:text-white transition-colors"
                                >
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-secondary-text uppercase tracking-wider">Nama Wallet</label>
                                    <input
                                        type="text"
                                        placeholder="Contoh: BCA Utama, GoPay"
                                        required
                                        className="w-full bg-[#131811] border border-[#2c3829] rounded-lg px-4 py-3 text-white placeholder-secondary-text focus:outline-none focus:border-primary transition-colors"
                                        value={walletData.name}
                                        onChange={(e) => setWalletData({ ...walletData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-secondary-text uppercase tracking-wider">Tipe Wallet</label>
                                    <select
                                        className="w-full bg-[#131811] border border-[#2c3829] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                                        value={walletData.type}
                                        onChange={(e) => setWalletData({ ...walletData, type: e.target.value })}
                                    >
                                        <option value="bank">Bank Transfer</option>
                                        <option value="cash">Tunai (Cash)</option>
                                        <option value="e-wallet">E-Wallet (GoPay, OVO, dll)</option>
                                        <option value="credit_card">Kartu Kredit</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-secondary-text uppercase tracking-wider">Saldo {editingWallet ? '(Update)' : 'Awal'}</label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        min="0"
                                        className="w-full bg-[#131811] border border-[#2c3829] rounded-lg px-4 py-3 text-white placeholder-secondary-text focus:outline-none focus:border-primary transition-colors"
                                        value={walletData.balance}
                                        onChange={(e) => setWalletData({ ...walletData, balance: e.target.value })}
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-4 py-3 rounded-xl border border-[#2c3829] text-white font-bold hover:bg-[#2c3829] transition-colors"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-3 rounded-xl bg-primary text-[#131811] font-bold hover:bg-[#3ed015] transition-colors disabled:opacity-50"
                                        disabled={createWalletMutation.isPending || updateWalletMutation.isPending}
                                    >
                                        {createWalletMutation.isPending || updateWalletMutation.isPending
                                            ? 'Menyimpan...'
                                            : (editingWallet ? 'Simpan Perubahan' : 'Simpan Wallet')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dompet;
