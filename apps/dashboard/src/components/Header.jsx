import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Header = ({ title = "Dashboard Overview", subtitle = "Ringkasan aktivitas keuangan perusahaan Anda." }) => {
    // Current date for display
    const currentDate = new Date().toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });

    return (
        <header className="sticky top-0 z-20 flex w-full items-center justify-between border-b border-[#2c3829] bg-[#131811]/95 px-8 py-5 backdrop-blur-md">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
                <p className="text-sm text-secondary-text">{subtitle}</p>
            </div>
            <div className="flex items-center gap-6">
                {/* Search Bar */}
                <div className="hidden md:flex h-12 w-80 items-center rounded-full bg-[#2c3829] px-4">
                    <span className="material-symbols-outlined text-secondary-text">search</span>
                    <input className="h-full w-full bg-transparent px-3 text-white placeholder-secondary-text focus:outline-none focus:ring-0 border-none" placeholder="Cari transaksi..." type="text" />
                </div>
                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2c3829] text-white transition-colors hover:bg-[#3a4a36] relative">
                        <span className="material-symbols-outlined text-[20px]">notifications</span>
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary"></span>
                    </button>
                    <button className="hidden sm:flex h-10 items-center gap-2 rounded-full border border-[#2c3829] px-4 text-sm font-bold text-white transition-colors hover:bg-[#2c3829]">
                        <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                        <span>{currentDate}</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
