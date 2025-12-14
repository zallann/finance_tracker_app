import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useCreateTransaction } from '../hooks/useTransactions';
import { useCategories } from '../hooks/useCategories';
import { useWallets } from '../hooks/useWallets';

const TransactionInput = () => {
    const navigate = useNavigate();
    const createTransaction = useCreateTransaction();
    const [formData, setFormData] = useState({
        type: 'expense',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        categoryId: '',
        walletId: '',
        description: '',
    });

    const { data: categoriesData } = useCategories(formData.type);
    const { data: walletsData } = useWallets();

    const categories = categoriesData?.data || [];
    const wallets = walletsData?.data || [];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTypeChange = (type) => {
        setFormData(prev => ({ ...prev, type, categoryId: '' })); // Reset category on type change
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTransaction.mutateAsync({
                amount: parseFloat(formData.amount.replace(/[^0-9]/g, '')),
                type: formData.type,
                transactionDate: formData.date,
                categoryId: formData.categoryId,
                walletId: formData.walletId,
                description: formData.description,
            });
            navigate('/transaksi');
        } catch (error) {
            console.error('Failed to create transaction:', error);
            // Handle error (show toast/alert)
        }
    };

    const isFormValid = formData.amount && formData.date && formData.categoryId && formData.walletId;

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-[#131811] dark:text-white font-display overflow-hidden">
            <Sidebar />
            <main className="flex flex-1 flex-col h-full relative overflow-hidden">
                <Header title="Input Transaksi" subtitle="Catat pemasukan dan pengeluaran baru." />

                <div className="flex-1 overflow-y-auto p-4 lg:p-10">
                    <div className="max-w-[800px] mx-auto flex flex-col gap-6">
                        {/* Page Heading */}
                        <div className="flex flex-col gap-1 pb-4 border-b border-[#2c3829]">
                            <div className="flex items-center gap-2 text-secondary-text text-sm mb-1">
                                <span className="cursor-pointer hover:text-white" onClick={() => navigate('/transaksi')}>Transaksi</span>
                                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                                <span className="text-primary">Input Baru</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-white">Input Transaksi Baru</h1>
                        </div>

                        {/* Form Card */}
                        <form onSubmit={handleSubmit} className="flex flex-col gap-8 bg-[#1a2119] rounded-[2rem] p-6 md:p-8 border border-[#2c3829] shadow-xl">
                            {/* 1. Transaction Type Toggle */}
                            <div className="flex flex-col gap-3">
                                <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Jenis Transaksi</label>
                                <div className="flex h-14 w-full bg-[#131811] p-1.5 rounded-full border border-[#2c3829]">
                                    <label className="cursor-pointer flex-1 h-full relative z-0">
                                        <input
                                            className="peer sr-only"
                                            name="type"
                                            type="radio"
                                            value="income"
                                            checked={formData.type === 'income'}
                                            onChange={() => handleTypeChange('income')}
                                        />
                                        <div className="w-full h-full flex items-center justify-center rounded-full text-secondary-text font-medium transition-all duration-300 peer-checked:bg-primary peer-checked:text-[#131811] peer-checked:font-bold peer-checked:shadow-[0_0_15px_rgba(73,230,25,0.3)] z-10 hover:text-white peer-checked:hover:text-[#131811]">
                                            Pemasukan
                                        </div>
                                    </label>
                                    <label className="cursor-pointer flex-1 h-full relative z-0">
                                        <input
                                            className="peer sr-only"
                                            name="type"
                                            type="radio"
                                            value="expense"
                                            checked={formData.type === 'expense'}
                                            onChange={() => handleTypeChange('expense')}
                                        />
                                        <div className="w-full h-full flex items-center justify-center rounded-full text-secondary-text font-medium transition-all duration-300 peer-checked:bg-white peer-checked:text-[#131811] peer-checked:font-bold peer-checked:shadow-lg z-10 hover:text-white peer-checked:hover:text-[#131811]">
                                            Pengeluaran
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* 2. Amount Input */}
                            <div className="flex flex-col gap-3">
                                <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Jumlah (Rp)</label>
                                <div className="relative group">
                                    <input
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        className="w-full bg-[#131811] border-2 border-[#2c3829] focus:border-primary focus:ring-0 rounded-full h-20 text-3xl font-bold text-white px-8 placeholder:text-secondary-text/30 transition-all text-right outline-none"
                                        placeholder="0"
                                        type="number"
                                        min="0"
                                    />
                                    <div className="absolute left-8 top-0 h-full flex items-center pointer-events-none">
                                        <span className="text-secondary-text text-xl font-medium">IDR</span>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Date & Category Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Date Picker */}
                                <div className="flex flex-col gap-3">
                                    <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Tanggal</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                                            <span className="material-symbols-outlined">calendar_month</span>
                                        </div>
                                        <input
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full bg-[#131811] border border-[#2c3829] focus:border-primary focus:ring-0 rounded-2xl h-14 text-white pl-12 pr-4 text-base font-medium transition-colors cursor-pointer outline-none placeholder-secondary-text"
                                            type="date"
                                        />
                                    </div>
                                </div>
                                {/* Category Select */}
                                <div className="flex flex-col gap-3">
                                    <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Kategori</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                                            <span className="material-symbols-outlined">category</span>
                                        </div>
                                        <select
                                            name="categoryId"
                                            value={formData.categoryId}
                                            onChange={handleChange}
                                            className="w-full bg-[#131811] border border-[#2c3829] focus:border-primary focus:ring-0 rounded-2xl h-14 text-white pl-12 pr-10 text-base font-medium transition-colors appearance-none cursor-pointer outline-none"
                                        >
                                            <option value="">Pilih Kategori</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))}
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-text pointer-events-none">
                                            <span className="material-symbols-outlined">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 4. Wallet Select (NEW) */}
                            <div className="flex flex-col gap-3">
                                <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Dompet / Akun</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                                        <span className="material-symbols-outlined">account_balance_wallet</span>
                                    </div>
                                    <select
                                        name="walletId"
                                        value={formData.walletId}
                                        onChange={handleChange}
                                        className="w-full bg-[#131811] border border-[#2c3829] focus:border-primary focus:ring-0 rounded-2xl h-14 text-white pl-12 pr-10 text-base font-medium transition-colors appearance-none cursor-pointer outline-none"
                                    >
                                        <option value="">Pilih Dompet</option>
                                        {wallets.map(wallet => (
                                            <option key={wallet.id} value={wallet.id}>{wallet.name} ({wallet.type})</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-text pointer-events-none">
                                        <span className="material-symbols-outlined">expand_more</span>
                                    </div>
                                </div>
                            </div>

                            {/* 5. Description Textarea */}
                            <div className="flex flex-col gap-3">
                                <label className="text-secondary-text text-xs font-bold uppercase tracking-wider ml-2">Deskripsi</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="w-full bg-[#131811] border border-[#2c3829] focus:border-primary focus:ring-0 rounded-2xl p-4 text-white text-base font-medium transition-colors resize-none h-32 placeholder:text-secondary-text/50 outline-none"
                                    placeholder="Tambahkan catatan untuk transaksi ini..."
                                ></textarea>
                            </div>

                            {/* 6. Action Buttons */}
                            <div className="flex flex-col-reverse md:flex-row items-center gap-4 pt-4 mt-2">
                                <button
                                    onClick={() => navigate('/transaksi')}
                                    className="w-full md:w-auto md:flex-1 h-14 rounded-full border border-[#2c3829] hover:bg-[#2c3829] text-secondary-text hover:text-white font-bold transition-all uppercase tracking-wide text-sm"
                                    type="button"
                                >
                                    Batal
                                </button>
                                <button
                                    disabled={!isFormValid || createTransaction.isPending}
                                    className="w-full md:w-[60%] h-14 rounded-full bg-primary hover:bg-[#3ec415] disabled:bg-gray-600 disabled:cursor-not-allowed text-[#131811] font-extrabold shadow-[0_0_20px_rgba(73,230,25,0.2)] hover:shadow-[0_0_30px_rgba(73,230,25,0.4)] transition-all uppercase tracking-wide text-sm flex items-center justify-center gap-2 group"
                                    type="submit"
                                >
                                    {createTransaction.isPending ? (
                                        <span className="material-symbols-outlined animate-spin">progress_activity</span>
                                    ) : (
                                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">check</span>
                                    )}
                                    Simpan Transaksi
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Footer */}
                    <div className="max-w-[800px] mx-auto mt-10 text-center pb-6">
                        <p className="text-secondary-text text-xs">© 2023 FinanceDash Company. All rights reserved.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TransactionInput;
