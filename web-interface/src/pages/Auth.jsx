import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

const Auth = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user starts typing
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.signup(formData);
            
            if (response.success) {
                // Show success message and redirect to login
                alert('🎉 Account created successfully! Now please sign in with your credentials.');
                navigate('/login');
            }
        } catch (err) {
            setError(err.message || 'Failed to create account. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col pt-20">
            <div className="relative flex min-h-screen w-full flex-col">
                <div className="layout-container flex h-full grow flex-col">
                    <div className="flex flex-1 justify-center py-5 px-4 sm:px-10 lg:px-20 xl:px-40 h-full items-center">
                        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1 w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden">
                            <div className="flex flex-col lg:flex-row h-full min-h-[700px]">
                                <div className="hidden lg:flex w-1/2 bg-slate-50 dark:bg-slate-800 relative flex-col justify-between p-12">
                                    <div className="absolute inset-0 bg-cover bg-center opacity-90" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqnXjVKGKto8ZMl8W6Sl4FiK0BliUvw6U_YtB3I7epj4SZ4wlMlloGmexdlfelBktYREucKMvVQzzS46i95fxq-WbdNnRItPdF39lywQxoGu6zH2tFWwljJwIv77snRzeFxZ6HA9Z_JDnCCVsLKpVZLI539MDoZ24SmUFdOCEnPdf05ETmDSvBtqITn2cNy5i-efk3AwYykpTU8IaqgqXvwmbAFsWue0UjltQPw5U5M4RY5g5GYkceE1XJOxSgS5HZ9FXC29-hTM0")'}}></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-8">
                                            <div className="text-primary">
                                                <span className="material-symbols-outlined text-4xl">database</span>
                                            </div>
                                            <span className="text-white text-xl font-bold tracking-tight">MongoAI</span>
                                        </div>
                                    </div>
                                    <div className="relative z-10 max-w-md">
                                        <h2 className="text-primary text-sm font-bold uppercase tracking-widest mb-4">AI-Powered Optimization</h2>
                                        <h1 className="text-white text-4xl font-black leading-tight tracking-tight mb-6">
                                            Clean, query, and optimize your databases effortlessly.
                                        </h1>
                                        <p className="text-slate-300 text-lg leading-relaxed">
                                            Join thousands of developers who are saving hours every week by letting our AI handle the complex queries and data cleaning.
                                        </p>
                                    </div>
                                    <div className="relative z-10 flex gap-2 mt-8">
                                        <div className="h-1.5 w-12 bg-primary rounded-full"></div>
                                        <div className="h-1.5 w-2 bg-slate-600 rounded-full"></div>
                                        <div className="h-1.5 w-2 bg-slate-600 rounded-full"></div>
                                    </div>
                                </div>

                                <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-white dark:bg-[#0c1d13]">
                                    <div className="max-w-[480px] w-full mx-auto">
                                        <div className="mb-10 text-center lg:text-left">
                                            <h1 className="text-slate-900 dark:text-white text-3xl font-bold leading-tight mb-2">Create your account</h1>
                                            <p className="text-slate-500 dark:text-slate-400">Start optimizing your MongoDB clusters today.</p>
                                        </div>
                                        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                                            {error && (
                                                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                                                    <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                                                </div>
                                            )}
                                            
                                            <label className="flex flex-col gap-1.5">
                                                <span className="text-slate-900 dark:text-slate-200 text-sm font-bold">Full Name</span>
                                                <div className="relative flex items-center">
                                                    <input 
                                                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-3.5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                                                        placeholder="e.g. John Doe" 
                                                        type="text"
                                                        name="fullName"
                                                        value={formData.fullName}
                                                        onChange={handleChange}
                                                        required
                                                        disabled={loading}
                                                    />
                                                    <span className="material-symbols-outlined absolute right-4 text-slate-400">person</span>
                                                </div>
                                            </label>

                                            <label className="flex flex-col gap-1.5">
                                                <span className="text-slate-900 dark:text-slate-200 text-sm font-bold">Email Address</span>
                                                <div className="relative flex items-center">
                                                    <input 
                                                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-3.5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                                                        placeholder="name@company.com" 
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        required
                                                        disabled={loading}
                                                    />
                                                    <span className="material-symbols-outlined absolute right-4 text-slate-400">mail</span>
                                                </div>
                                            </label>

                                            <label className="flex flex-col gap-1.5">
                                                <span className="text-slate-900 dark:text-slate-200 text-sm font-bold">Password</span>
                                                <div className="relative flex items-center">
                                                    <input 
                                                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-3.5 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pr-12" 
                                                        placeholder="Create a strong password" 
                                                        type={showPassword ? "text" : "password"}
                                                        name="password"
                                                        value={formData.password}
                                                        onChange={handleChange}
                                                        required
                                                        minLength={6}
                                                        disabled={loading}
                                                    />
                                                    <button 
                                                        className="absolute right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 focus:outline-none" 
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                    >
                                                        <span className="material-symbols-outlined">
                                                            {showPassword ? 'visibility' : 'visibility_off'}
                                                        </span>
                                                    </button>
                                                </div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="flex-1 h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                        <div className={`h-full transition-all ${
                                                            formData.password.length === 0 ? 'w-0' :
                                                            formData.password.length < 6 ? 'w-1/3 bg-red-400' :
                                                            formData.password.length < 10 ? 'w-2/3 bg-yellow-400' :
                                                            'w-full bg-green-400'
                                                        }`}></div>
                                                    </div>
                                                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                                        {formData.password.length === 0 ? '' :
                                                         formData.password.length < 6 ? 'Weak' :
                                                         formData.password.length < 10 ? 'Medium' : 'Strong'}
                                                    </span>
                                                </div>
                                            </label>

                                            <div className="flex items-start gap-3 mt-2">
                                                <div className="flex items-center h-5">
                                                    <input 
                                                        className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary bg-slate-50 dark:bg-slate-800 cursor-pointer" 
                                                        id="terms" 
                                                        type="checkbox"
                                                        required
                                                        disabled={loading}
                                                    />
                                                </div>
                                                <label className="text-sm text-slate-500 dark:text-slate-400 cursor-pointer select-none leading-tight" htmlFor="terms">
                                                    I agree to the <a className="text-primary hover:text-green-500 font-medium hover:underline" href="#">Terms of Service</a> and <a className="text-primary hover:text-green-500 font-medium hover:underline" href="#">Privacy Policy</a>.
                                                </label>
                                            </div>

                                            <button 
                                                type="submit"
                                                className="flex w-full items-center justify-center rounded-full bg-primary hover:bg-green-400 py-4 text-slate-900 text-base font-bold shadow-sm shadow-green-500/20 transition-all hover:shadow-green-500/40 mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <>
                                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                        </svg>
                                                        Creating Account...
                                                    </>
                                                ) : 'Sign Up'}
                                            </button>

                                            <div className="relative flex items-center py-2">
                                                <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                                                <span className="flex-shrink-0 mx-4 text-slate-400 dark:text-slate-500 text-sm">or sign up with</span>
                                                <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors" type="button">
                                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"></path>
                                                    </svg>
                                                    Google
                                                </button>
                                                <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors" type="button">
                                                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
                                                    </svg>
                                                    GitHub
                                                </button>
                                            </div>
                                        </form>
                                        <div className="mt-8 text-center">
                                            <p className="text-slate-500 dark:text-slate-400 text-sm">
                                                Already have an account? 
                                                <Link to="/login" className="text-primary hover:text-green-500 font-bold hover:underline ml-1">Log in</Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
