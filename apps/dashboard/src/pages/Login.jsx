import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSignIn, useSignUp } from '../hooks/useAuth';

const Login = () => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const { signIn } = useSignIn();
    const { signUp } = useSignUp();

    const from = location.state?.from?.pathname || '/';

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError(''); // Clear error on input change
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (isRegistering) {
                await signUp(formData.email, formData.password, formData.name, {
                    redirectTo: from,
                });
            } else {
                await signIn(formData.email, formData.password, {
                    redirectTo: from,
                });
            }
        } catch (err) {
            setError(err.message || 'An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleMode = () => {
        setIsRegistering(!isRegistering);
        setError('');
        setFormData({ name: '', email: '', password: '' });
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col justify-center items-center animated-bg overflow-hidden p-4">
            {/* Decorative background elements for depth */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Main Content Container */}
            <div className="glass-panel w-full max-w-[480px] flex flex-col rounded-xl shadow-2xl overflow-hidden relative z-10">
                {/* Header Image / Brand Area */}
                <div className="relative h-48 w-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#152111] to-transparent z-10"></div>
                    <div className="w-full h-full bg-center bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuANTf1qtBQgY7jwiJPAUFvhPsqF9s2x48LxmWcx8v9hJCWjzafl0Z60yD9MdRCP2KyViUA1ISrdxXymsZ5a31yQIizVow73oF7EDrp4qbtg6s56IlmF3TneDm-xojPuJ18w_Wx5QVzzeh6dPaLlVZidHqJlixE2fmQyh-shXQOTK1Vx8ePx9Dr3DfoBxBalV2zRSo-eXwVLtAHtj8Nn_rs45Qs3Q9vQqVTcz1yg3fJzMFF91n55RmapgEQqOeWNpN7Vt8MjqRYnmM0")' }}>
                    </div>
                    <div className="absolute bottom-4 left-6 z-20">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-primary text-3xl">token</span>
                            <span className="text-white font-bold text-lg tracking-tight">FinDash</span>
                        </div>
                        <h1 className="text-white text-3xl font-bold leading-tight tracking-tight">
                            {isRegistering ? 'Create Account' : 'Welcome back'}
                        </h1>
                    </div>
                </div>

                <div className="p-6 pt-2 flex flex-col gap-6">
                    {/* Description */}
                    <p className="text-[#a4b89d] text-sm font-normal leading-normal">
                        {isRegistering
                            ? 'Enter your details below to create your secure financial dashboard account.'
                            : 'Please enter your details to access your secure financial dashboard.'}
                    </p>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-red-400 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                            {error}
                        </div>
                    )}

                    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                        {/* Full Name Field - Only for Registration */}
                        {isRegistering && (
                            <label className="flex flex-col gap-1.5 animate-in fade-in slide-in-from-top-4 duration-300">
                                <span className="text-white text-sm font-medium leading-normal ml-1">Full Name</span>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <span className="material-symbols-outlined text-[#a4b89d] group-focus-within:text-primary transition-colors">person</span>
                                    </div>
                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-transparent bg-input-bg focus:border-primary h-12 pl-12 pr-4 placeholder:text-[#a4b89d] text-base font-normal leading-normal transition-all"
                                        placeholder="John Doe"
                                        type="text"
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </label>
                        )}

                        {/* Email Field */}
                        <label className="flex flex-col gap-1.5">
                            <span className="text-white text-sm font-medium leading-normal ml-1">Email Address</span>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-[#a4b89d] group-focus-within:text-primary transition-colors">mail</span>
                                </div>
                                <input
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-transparent bg-input-bg focus:border-primary h-12 pl-12 pr-4 placeholder:text-[#a4b89d] text-base font-normal leading-normal transition-all"
                                    placeholder="name@company.com"
                                    type="email"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </label>

                        {/* Password Field */}
                        <label className="flex flex-col gap-1.5">
                            <div className="flex justify-between items-center ml-1">
                                <span className="text-white text-sm font-medium leading-normal">Password</span>
                            </div>
                            <div className="relative group flex items-center">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-[#a4b89d] group-focus-within:text-primary transition-colors">lock</span>
                                </div>
                                <input
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-full text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-transparent bg-input-bg focus:border-primary h-12 pl-12 pr-12 placeholder:text-[#a4b89d] text-base font-normal leading-normal transition-all"
                                    placeholder="••••••••"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    minLength={8}
                                    disabled={isLoading}
                                />
                                <button
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#a4b89d] hover:text-white transition-colors focus:outline-none"
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={isLoading}
                                >
                                    <span className="material-symbols-outlined text-[20px]">
                                        {showPassword ? 'visibility_off' : 'visibility'}
                                    </span>
                                </button>
                            </div>
                        </label>

                        {/* Controls: Remember Me & Forgot Password (Hide forgot password on register) */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mt-1 px-1">
                            <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    className="h-5 w-5 rounded border-[#41533c] bg-[#2c3829] text-primary checked:bg-primary checked:border-primary focus:ring-primary focus:ring-offset-0 focus:ring-offset-[#152111] transition-all cursor-pointer accent-primary"
                                    type="checkbox"
                                    disabled={isLoading}
                                />
                                <span className="text-[#a4b89d] text-sm font-medium group-hover:text-white transition-colors select-none">Remember me</span>
                            </label>
                            {!isRegistering && (
                                <a className="text-primary hover:text-[#76ff4d] text-sm font-semibold transition-colors" href="#">
                                    Forgot password?
                                </a>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="mt-4 flex w-full items-center justify-center rounded-full bg-primary h-12 px-6 text-[#131811] text-base font-bold leading-normal hover:bg-[#3dd115] hover:shadow-[0_0_15px_rgba(73,230,25,0.4)] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary disabled:hover:shadow-none disabled:active:scale-100"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#131811] border-t-transparent"></div>
                                    <span>{isRegistering ? 'Creating account...' : 'Signing in...'}</span>
                                </div>
                            ) : (
                                isRegistering ? 'Sign Up' : 'Sign In'
                            )}
                        </button>

                        {/* Toggle Login/Register */}
                        <div className="text-center mt-2">
                            <p className="text-[#a4b89d] text-sm">
                                {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
                                <button
                                    type="button"
                                    onClick={toggleMode}
                                    className="text-white font-medium hover:text-primary hover:underline transition-colors focus:outline-none disabled:opacity-50"
                                    disabled={isLoading}
                                >
                                    {isRegistering ? 'Sign In' : 'Create Account'}
                                </button>
                            </p>
                        </div>
                    </form>
                </div>
            </div>

            {/* Footer Copyright */}
            <div className="absolute bottom-4 text-center">
                <p className="text-[#a4b89d]/40 text-xs">© 2024 Finance Dashboard Inc. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Login;
