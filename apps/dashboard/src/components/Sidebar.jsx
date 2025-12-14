import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth, useSignOut } from '../hooks/useAuth';

const Sidebar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuth();
    const { signOut } = useSignOut();

    const handleLogout = async () => {
        try {
            console.log("Logging out...");
            await signOut();
            console.log("Sign out successful");
            // Navigation is handled by useSignOut but keeping this for safety logic or if options change
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    const navLinkClasses = ({ isActive }) =>
        isActive
            ? "group flex items-center gap-3 rounded-full bg-primary px-4 py-3 text-[#131811] transition-colors"
            : "group flex items-center gap-3 rounded-full px-4 py-3 text-secondary-text transition-colors hover:bg-[#2c3829] hover:text-white";

    return (
        <aside className="hidden w-72 flex-col justify-between border-r border-[#2c3829] bg-[#131811] p-6 lg:flex">
            <div className="flex flex-col gap-8">
                {/* Logo */}
                <div className="flex items-center gap-3 px-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-[#131811]">
                        <span className="material-symbols-outlined text-2xl font-bold">eco</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-white">FinanceCorp</h1>
                </div>
                {/* Nav Links */}
                <nav className="flex flex-col gap-2">
                    <NavLink to="/" className={navLinkClasses}>
                        <span className="material-symbols-outlined filled">grid_view</span>
                        <span className="font-bold">Dashboard</span>
                    </NavLink>
                    <NavLink to="/transaksi" className={navLinkClasses}>
                        <span className="material-symbols-outlined">receipt_long</span>
                        <span className="font-medium">Transaksi</span>
                    </NavLink>
                    <NavLink to="/laporan" className={navLinkClasses}>
                        <span className="material-symbols-outlined">bar_chart</span>
                        <span className="font-medium">Laporan</span>
                    </NavLink>
                    <NavLink to="/dompet" className={navLinkClasses}>
                        <span className="material-symbols-outlined">wallet</span>
                        <span className="font-medium">Dompet</span>
                    </NavLink>
                    <NavLink to="/pengaturan" className={navLinkClasses}>
                        <span className="material-symbols-outlined">settings</span>
                        <span className="font-medium">Pengaturan</span>
                    </NavLink>
                </nav>
            </div>
            {/* User Mini Profile */}
            <div className="relative">
                {showMenu && (
                    <div className="absolute bottom-full left-0 mb-2 w-full overflow-hidden rounded-xl border border-[#2c3829] bg-[#1E2B1A] shadow-lg z-50">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-[#2c3829] transition-colors"
                        >
                            <span className="material-symbols-outlined">logout</span>
                            Logout
                        </button>
                    </div>
                )}
                <div
                    onClick={() => setShowMenu(!showMenu)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl bg-[#2c3829]/50 p-3 hover:bg-[#2c3829] transition-colors"
                >
                    <div
                        className="h-10 w-10 rounded-full bg-cover bg-center bg-[#2c3829]"
                        style={{ backgroundImage: user?.image ? `url("${user.image}")` : 'none' }}
                    >
                        {!user?.image && (
                            <span className="flex h-full w-full items-center justify-center text-lg font-bold text-white">
                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                            </span>
                        )}
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-bold text-white">{user?.name || 'User'}</p>
                        <p className="text-xs text-secondary-text">{user?.email || 'User'}</p>
                    </div>
                    <span className="material-symbols-outlined ml-auto text-secondary-text">expand_less</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
