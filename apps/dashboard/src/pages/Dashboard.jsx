import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricCards from '../components/MetricCards';
import FinancialChart from '../components/FinancialChart';
import RecentTransactions from '../components/RecentTransactions';

const Dashboard = () => {
    return (
        <div className="flex h-screen w-full">
            <Sidebar />
            <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden relative">
                <Header />
                <div className="flex flex-col gap-8 p-8 max-w-[1400px] mx-auto w-full pb-24">
                    <MetricCards />
                    <FinancialChart />
                    <RecentTransactions />
                </div>
                {/* Floating Action Button */}
                <Link to="/transaksi" className="fixed bottom-8 right-8 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-[#131811] shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-95">
                    <span className="material-symbols-outlined text-3xl font-bold">add</span>
                </Link>
                <div className="fixed bottom-8 right-28 z-30 hidden rounded-lg bg-[#2c3829] px-4 py-2 text-sm font-bold text-white shadow-lg md:block">
                    Tambah Transaksi Baru
                    <div className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rotate-45 bg-[#2c3829]"></div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
