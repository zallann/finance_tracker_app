import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/AuthProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import TransactionInput from './pages/TransactionInput';
import Transactions from './pages/Transactions'; // New import
import Laporan from './pages/Laporan';
import Dompet from './pages/Dompet';
import Pengaturan from './pages/Pengaturan';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />

                    {/* Protected routes */}
                    <Route path="/" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />
                    {/* New route for Transactions list */}
                    <Route path="/transaksi" element={
                        <ProtectedRoute>
                            <Transactions />
                        </ProtectedRoute>
                    } />
                    {/* Updated route for TransactionInput */}
                    <Route path="/transaksi/baru" element={
                        <ProtectedRoute>
                            <TransactionInput />
                        </ProtectedRoute>
                    } />
                    <Route path="/laporan" element={
                        <ProtectedRoute>
                            <Laporan />
                        </ProtectedRoute>
                    } />
                    <Route path="/dompet" element={
                        <ProtectedRoute>
                            <Dompet />
                        </ProtectedRoute>
                    } />
                    <Route path="/pengaturan" element={
                        <ProtectedRoute>
                            <Pengaturan />
                        </ProtectedRoute>
                    } />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
