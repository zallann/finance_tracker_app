import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useExpenseBreakdown, useIncomeBreakdown, useExportReport } from '../hooks/useReports';
import { useTransactions } from '../hooks/useTransactions';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { format, startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

const COLORS = ['#49e619', '#ffffff', '#5f7158', '#2c3829', '#131811'];

const Laporan = () => {
    // Default to current month
    const [startDate, setStartDate] = useState(format(startOfMonth(new Date()), 'yyyy-MM-dd'));
    const [endDate, setEndDate] = useState(format(endOfMonth(new Date()), 'yyyy-MM-dd'));

    const { data: expenseData, isLoading: isExpenseLoading } = useExpenseBreakdown(startDate, endDate);
    const { data: incomeData, isLoading: isIncomeLoading } = useIncomeBreakdown(startDate, endDate);
    const { data: transactionsData, isLoading: isTrxLoading } = useTransactions({ startDate, endDate, limit: 5 });
    const { mutate: exportReport, isPending: isExporting } = useExportReport();

    const expenses = expenseData?.data || [];
    const incomes = incomeData?.data || [];
    const recentTransactions = transactionsData?.data || [];

    const handleExport = () => {
        exportReport({ startDate, endDate, format: 'csv' });
    };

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
                <Header title="Laporan Keuangan" subtitle="Analisis performa keuangan dan arus kas perusahaan." />

                <div className="flex flex-col gap-6 p-8 max-w-[1400px] mx-auto w-full pb-24">
                    {/* Controls Section */}
                    <section className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-card-dark p-4 rounded-xl border border-[#2c3829]">
                        <div className="flex flex-wrap gap-3 items-center">
                            <div className="flex items-center gap-2">
                                <label className="text-sm text-secondary-text">Dari:</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="bg-[#2c3829] border-none rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <label className="text-sm text-secondary-text">Sampai:</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="bg-[#2c3829] border-none rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleExport}
                            disabled={isExporting}
                            className="flex items-center gap-2 bg-primary hover:bg-[#3ec415] text-[#131811] px-5 py-2.5 rounded-lg font-bold transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                        >
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            <span>{isExporting ? 'Mengekspor...' : 'Ekspor Laporan'}</span>
                        </button>
                    </section>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Expense Categories */}
                        <section className="rounded-xl bg-card-dark p-6 border border-[#2c3829] min-h-[400px] flex flex-col">
                            <div className="mb-6 flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold text-white">Kategori Pengeluaran</h3>
                                    <p className="text-xs text-secondary-text">Distribusi biaya periode ini</p>
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col justify-center">
                                {isExpenseLoading ? (
                                    <div className="flex justify-center items-center h-full">
                                        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                                    </div>
                                ) : expenses.length > 0 ? (
                                    <div className="space-y-4">
                                        {expenses.map((item, idx) => (
                                            <div key={idx} className="flex flex-col gap-2">
                                                <div className="flex justify-between text-sm">
                                                    <span className="text-white font-medium flex items-center gap-2">
                                                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                                                        {item.name}
                                                    </span>
                                                    <span className="text-white font-bold">{formatCurrency(item.amount)} ({item.percentage}%)</span>
                                                </div>
                                                <div className="h-2 w-full bg-[#131811] rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full transition-all duration-500"
                                                        style={{ width: `${item.percentage}%`, backgroundColor: COLORS[idx % COLORS.length] }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-center text-secondary-text">Tidak ada data pengeluaran.</p>
                                )}
                            </div>
                        </section>

                        {/* Income Sources (Pie Chart) */}
                        <section className="rounded-xl bg-card-dark p-6 border border-[#2c3829] min-h-[400px] flex flex-col">
                            <div className="mb-6 flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-bold text-white">Sumber Pemasukan</h3>
                                    <p className="text-xs text-secondary-text">Analisa pendapatan per kategori</p>
                                </div>
                            </div>
                            <div className="flex-1">
                                {isIncomeLoading ? (
                                    <div className="flex justify-center items-center h-full">
                                        <span className="material-symbols-outlined animate-spin text-primary text-4xl">progress_activity</span>
                                    </div>
                                ) : incomes.length > 0 ? (
                                    <div className="h-[300px] w-full relative">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={incomes}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={100}
                                                    paddingAngle={5}
                                                    dataKey="amount"
                                                    nameKey="name"
                                                    stroke="none"
                                                >
                                                    {incomes.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <RechartsTooltip
                                                    formatter={(value) => formatCurrency(value)}
                                                    contentStyle={{ backgroundColor: '#1a2119', borderColor: '#2c3829', color: '#fff' }}
                                                    itemStyle={{ color: '#fff' }}
                                                />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="grid grid-cols-2 gap-2 mt-4">
                                            {incomes.map((entry, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                                    <span className="text-xs text-secondary-text">{entry.name}: {Math.round((entry.amount / incomes.reduce((a, b) => a + b.amount, 0)) * 100)}%</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-secondary-text">
                                        <span className="material-symbols-outlined text-4xl mb-2">savings</span>
                                        <p>Tidak ada data pemasukan.</p>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Transaction Detail Table */}
                    <section className="rounded-xl bg-card-dark p-6 border border-[#2c3829]">
                        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <h3 className="text-lg font-bold text-white">Transaksi Terakhir (5 Transaksi)</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px] text-left">
                                <thead>
                                    <tr className="border-b border-[#2c3829] text-xs font-medium uppercase text-secondary-text">
                                        <th className="px-4 py-3">Tanggal</th>
                                        <th className="px-4 py-3">Deskripsi</th>
                                        <th className="px-4 py-3">Kategori</th>
                                        <th className="px-4 py-3">Tipe</th>
                                        <th className="px-4 py-3 text-right">Jumlah</th>
                                        <th className="px-4 py-3 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#2c3829] text-sm text-white">
                                    {isTrxLoading ? (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-8 text-center text-secondary-text">Memuat data transaksi...</td>
                                        </tr>
                                    ) : recentTransactions.length > 0 ? (
                                        recentTransactions.map((trx) => (
                                            <tr key={trx.id} className="group transition-colors hover:bg-[#2c3829]/50">
                                                <td className="px-4 py-4 text-secondary-text">{formatDate(trx.transactionDate)}</td>
                                                <td className="px-4 py-4 font-bold">{trx.description}</td>
                                                <td className="px-4 py-4 text-secondary-text">{trx.category?.name}</td>
                                                <td className="px-4 py-4">
                                                    <span className={`${trx.type === 'income' ? 'text-primary' : 'text-white'} flex items-center gap-1 text-xs`}>
                                                        <span className="material-symbols-outlined text-sm">
                                                            {trx.type === 'income' ? 'arrow_downward' : 'arrow_upward'}
                                                        </span>
                                                        {trx.type === 'income' ? 'Masuk' : 'Keluar'}
                                                    </span>
                                                </td>
                                                <td className={`px-4 py-4 text-right font-bold ${trx.type === 'income' ? 'text-primary' : 'text-white'}`}>
                                                    {trx.type === 'income' ? '+' : '-'} {formatCurrency(trx.amount)}
                                                </td>
                                                <td className="px-4 py-4 text-center">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${trx.status === 'completed' ? 'bg-primary/20 text-primary' : 'bg-yellow-500/20 text-yellow-500'
                                                        }`}>
                                                        {trx.status === 'completed' ? 'Selesai' : trx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-8 text-center text-secondary-text">Belum ada transaksi pada periode ini.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Laporan;
