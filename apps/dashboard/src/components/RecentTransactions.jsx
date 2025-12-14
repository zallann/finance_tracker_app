import React from 'react';
import { NavLink } from 'react-router-dom';
import { useRecentTransactions } from '../hooks/useDashboard';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

const RecentTransactions = () => {
    const { data: transactionsData, isLoading } = useRecentTransactions();
    const transactions = transactionsData?.data || [];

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

    const getIcon = (categoryName) => {
        // Simple mapping or default icon
        // Ideally category should have an icon field
        return 'receipt_long';
    };

    if (isLoading) {
        return (
            <section className="rounded-xl bg-card-dark p-6">
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">Transaksi Terkini</h3>
                </div>
                <div className="flex flex-col gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-16 animate-pulse rounded-full bg-[#2c3829]"></div>
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section className="rounded-xl bg-card-dark p-6">
            <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Transaksi Terkini</h3>
                <NavLink to="/transaksi" className="text-sm font-bold text-primary hover:underline">
                    Lihat Semua
                </NavLink>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                    <thead>
                        <tr className="border-b border-[#2c3829] text-xs font-medium uppercase text-secondary-text">
                            <th className="px-4 py-3">Transaksi</th>
                            <th className="px-4 py-3">Kategori</th>
                            <th className="px-4 py-3">Tanggal</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Jumlah</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2c3829] text-sm text-white">
                        {transactions.length > 0 ? (
                            transactions.map((trx) => (
                                <tr key={trx.id} className="group transition-colors hover:bg-[#2c3829]/50">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c3829]">
                                                <span className="material-symbols-outlined text-white">
                                                    {trx.category?.icon || 'category'}
                                                </span>
                                            </div>
                                            <span className="font-bold">{trx.description || 'Tanpa Keterangan'}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-secondary-text">
                                        {trx.category?.name || '-'}
                                    </td>
                                    <td className="px-4 py-4 text-secondary-text">
                                        {formatDate(trx.transactionDate)}
                                    </td>
                                    <td className="px-4 py-4">
                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${trx.status === 'completed'
                                                    ? 'bg-primary/20 text-primary'
                                                    : trx.status === 'pending'
                                                        ? 'bg-yellow-500/20 text-yellow-500'
                                                        : 'bg-red-500/20 text-red-500'
                                                }`}
                                        >
                                            {trx.status === 'completed'
                                                ? 'Sukses'
                                                : trx.status === 'pending'
                                                    ? 'Pending'
                                                    : 'Batal'}
                                        </span>
                                    </td>
                                    <td
                                        className={`px-4 py-4 text-right font-bold ${trx.type === 'income' ? 'text-primary' : 'text-white'
                                            }`}
                                    >
                                        {trx.type === 'income' ? '+' : '-'} {formatCurrency(trx.amount)}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-4 py-8 text-center text-secondary-text">
                                    Belum ada transaksi terbaru
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default RecentTransactions;
