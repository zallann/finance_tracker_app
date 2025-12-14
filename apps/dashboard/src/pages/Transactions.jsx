import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useTransactions } from '../hooks/useTransactions';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

const Transactions = () => {
    const [page, setPage] = useState(1);
    const { data: transactionsData, isLoading } = useTransactions({ page, limit: 10 });
    const transactions = transactionsData?.data || [];
    const pagination = transactionsData?.pagination || {};

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateStr) => {
        try {
            return format(parseISO(dateStr), 'd MMM yyyy', { locale: id });
        } catch (e) {
            return dateStr;
        }
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-[#131811] dark:text-white font-display overflow-hidden">
            <Sidebar />
            <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden relative">
                <Header title="Riwayat Transaksi" subtitle="Kelola dan pantau semua transaksi keuangan Anda." />

                <div className="flex flex-col gap-6 p-8 max-w-[1400px] mx-auto w-full pb-24">
                    {/* Controls */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex gap-2 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary-text">search</span>
                                <input
                                    type="text"
                                    placeholder="Cari transaksi..."
                                    className="w-full rounded-lg border border-[#2c3829] bg-[#1a2119] py-2.5 pl-10 pr-4 text-sm text-white placeholder-secondary-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                />
                            </div>
                            <button className="flex items-center justify-center rounded-lg border border-[#2c3829] bg-[#1a2119] px-4 py-2.5 text-white hover:bg-[#2c3829] transition-colors">
                                <span className="material-symbols-outlined">filter_list</span>
                            </button>
                        </div>
                        <NavLink
                            to="/transaksi/baru"
                            className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-[#131811] hover:bg-[#3ec415] shadow-lg shadow-primary/20 transition-all"
                        >
                            <span className="material-symbols-outlined">add</span>
                            Tambah Transaksi
                        </NavLink>
                    </div>

                    {/* Table */}
                    <div className="rounded-xl bg-card-dark border border-[#2c3829] overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px] text-left">
                                <thead>
                                    <tr className="border-b border-[#2c3829] bg-[#1a2119] text-xs font-medium uppercase text-secondary-text">
                                        <th className="px-6 py-4">Deskripsi</th>
                                        <th className="px-6 py-4">Kategori</th>
                                        <th className="px-6 py-4">Tanggal</th>
                                        <th className="px-6 py-4">Wallet</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Jumlah</th>
                                        <th className="px-6 py-4 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2c3829] text-sm text-white">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-8 text-center text-secondary-text">
                                                <div className="flex justify-center items-center gap-2">
                                                    <span className="material-symbols-outlined animate-spin text-primary">progress_activity</span>
                                                    Memuat data...
                                                </div>
                                            </td>
                                        </tr>
                                    ) : transactions.length > 0 ? (
                                        transactions.map((trx) => (
                                            <tr key={trx.id} className="group transition-colors hover:bg-[#2c3829]/50">
                                                <td className="px-6 py-4">
                                                    <span className="font-bold block">{trx.description || 'Tanpa Keterangan'}</span>
                                                </td>
                                                <td className="px-6 py-4 text-secondary-text">
                                                    <div className="flex items-center gap-2">
                                                        <span className="material-symbols-outlined text-[18px] text-secondary-text">
                                                            {trx.category?.icon || 'label'}
                                                        </span>
                                                        {trx.category?.name || '-'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-secondary-text">
                                                    {formatDate(trx.transactionDate)}
                                                </td>
                                                <td className="px-6 py-4 text-secondary-text">
                                                    {trx.wallet?.name || '-'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${trx.status === 'completed'
                                                                ? 'bg-primary/20 text-primary'
                                                                : trx.status === 'pending'
                                                                    ? 'bg-yellow-500/20 text-yellow-500'
                                                                    : 'bg-red-500/20 text-red-500'
                                                            }`}
                                                    >
                                                        {trx.status === 'completed' ? 'Sukses' : trx.status}
                                                    </span>
                                                </td>
                                                <td className={`px-6 py-4 text-right font-bold ${trx.type === 'income' ? 'text-primary' : 'text-white'}`}>
                                                    {trx.type === 'income' ? '+' : '-'} {formatCurrency(trx.amount)}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button className="text-secondary-text hover:text-white transition-colors">
                                                        <span className="material-symbols-outlined">more_vert</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-12 text-center text-secondary-text">
                                                <div className="flex flex-col items-center gap-2 opacity-50">
                                                    <span className="material-symbols-outlined text-4xl">receipt_long</span>
                                                    <p>Belum ada transaksi</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="flex items-center justify-between border-t border-[#2c3829] bg-[#1a2119] px-6 py-4">
                                <p className="text-sm text-secondary-text">
                                    Halaman <span className="font-bold text-white">{pagination.page}</span> dari <span className="font-bold text-white">{pagination.totalPages}</span>
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setPage(p => Math.max(1, p - 1))}
                                        disabled={pagination.page === 1}
                                        className="rounded-lg border border-[#2c3829] p-2 text-secondary-text hover:bg-[#2c3829] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-sm">chevron_left</span>
                                    </button>
                                    <button
                                        onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
                                        disabled={pagination.page === pagination.totalPages}
                                        className="rounded-lg border border-[#2c3829] p-2 text-secondary-text hover:bg-[#2c3829] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Transactions;
