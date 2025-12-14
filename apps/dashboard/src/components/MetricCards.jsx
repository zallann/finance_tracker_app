import React from 'react';
import { useDashboardMetrics } from '../hooks/useDashboard';

const MetricCards = () => {
    const { data, isLoading } = useDashboardMetrics();
    const metrics = data?.data || {};

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount || 0);
    };

    if (isLoading) {
        return (
            <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-48 animate-pulse rounded-xl bg-card-dark"></div>
                ))}
            </section>
        );
    }

    return (
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Pemasukan */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-card-dark p-6 transition-all hover:bg-card-hover">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">trending_up</span>
                    </div>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                    <p className="text-sm font-medium text-secondary-text">Total Pemasukan</p>
                    <h3 className="text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(metrics.totalIncome)}
                    </h3>
                </div>
            </div>
            {/* Pengeluaran */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-card-dark p-6 transition-all hover:bg-card-hover">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/20 text-red-500">
                        <span className="material-symbols-outlined">trending_down</span>
                    </div>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                    <p className="text-sm font-medium text-secondary-text">Total Pengeluaran</p>
                    <h3 className="text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(metrics.totalExpense)}
                    </h3>
                </div>
            </div>
            {/* Laba Bersih */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-card-dark p-6 transition-all hover:bg-card-hover border border-primary/20">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <span className="material-symbols-outlined">account_balance_wallet</span>
                    </div>
                </div>
                <div className="mt-6 flex flex-col gap-1">
                    <p className="text-sm font-medium text-secondary-text">Laba Bersih</p>
                    <h3 className="text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(metrics.netIncome)}
                    </h3>
                </div>
            </div>
        </section>
    );
};

export default MetricCards;
