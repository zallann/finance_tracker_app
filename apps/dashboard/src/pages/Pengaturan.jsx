import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../hooks/useAuth';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/api';

// Create a simple hook for updating profile (since we don't have it in useUsers yet or forgot to check)
// Assuming we can update user at /api/users/me or similar. 
// Let's rely on useAuth session for initial data.

const Pengaturan = () => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
    });

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                email: user.email || '',
            });
        }
    }, [user]);

    const updateProfileMutation = useMutation({
        mutationFn: async (data) => {
            const response = await axios.patch('/users/me', data);
            return response.data;
        },
        onSuccess: () => {
            // Invalidate session or user query
            // queryClient.invalidateQueries(['session']); // If we had a session query
            // For better-auth, we might need to reload session.
            window.location.reload(); // Simple reload to refresh session for now
        }
    });

    const handleSaveProfile = () => {
        updateProfileMutation.mutate(profileData);
    };

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-[#131811] dark:text-white font-display overflow-hidden">
            <Sidebar />
            <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden relative">
                {/* Custom Header for Pengaturan */}
                <header className="sticky top-0 z-20 flex w-full items-center justify-between border-b border-[#2c3829] bg-[#131811]/95 px-8 py-5 backdrop-blur-md">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-2xl font-bold tracking-tight text-white">Pengaturan Aplikasi</h2>
                        <p className="text-sm text-secondary-text">Kelola profil, keamanan, dan preferensi akun Anda.</p>
                    </div>
                </header>

                <div className="flex flex-col gap-6 p-8 max-w-[1200px] mx-auto w-full pb-24">
                    {/* Profile Section */}
                    <section className="rounded-xl bg-card-dark p-6 md:p-8">
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="flex flex-col items-center gap-4 min-w-[200px]">
                                <div className="relative group">
                                    <div
                                        className="h-32 w-32 rounded-full bg-cover bg-center border-4 border-[#2c3829] bg-[#2c3829]"
                                        style={{ backgroundImage: user?.image ? `url("${user.image}")` : 'none' }}
                                    >
                                        {!user?.image && (
                                            <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-white">
                                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-lg font-bold text-white">{user?.name || 'User'}</h3>
                                    <p className="text-sm text-secondary-text">Member</p>
                                </div>
                            </div>
                            <div className="flex-1 space-y-6">
                                <div className="flex items-center justify-between border-b border-[#2c3829] pb-4">
                                    <h3 className="text-lg font-bold text-white">Profil Saya</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary-text">Nama Lengkap</label>
                                        <input
                                            className="w-full rounded-lg bg-[#131811] border border-[#2c3829] px-4 py-3 text-white placeholder-secondary-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all opacity-50 cursor-not-allowed"
                                            type="text"
                                            value={profileData.name}
                                            readOnly
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-secondary-text">Email</label>
                                        <input
                                            className="w-full rounded-lg bg-[#131811] border border-[#2c3829] px-4 py-3 text-white placeholder-secondary-text focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all opacity-50 cursor-not-allowed"
                                            type="email"
                                            value={profileData.email}
                                            readOnly
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default Pengaturan;
