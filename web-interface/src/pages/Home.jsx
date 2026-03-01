import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
            <main className="flex flex-col items-center w-full">
                {/* Hero Section */}
                <section className="w-full max-w-[1280px] px-4 py-12 md:py-20 flex flex-col items-center">
                    <div className="flex flex-col gap-8 md:gap-12 lg:flex-row items-center">
                        <div className="flex flex-col gap-6 max-w-[600px] text-center lg:text-left">
                            <div className="flex flex-col gap-4">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-[-0.033em] text-text-dark dark:text-white">
                                    AI-Powered MongoDB <span className="text-primary">Database Assistant</span>
                                </h1>
                                <h2 className="text-base md:text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-300">
                                    Optimize your database performance, clean data effortlessly, and gain actionable insights with our advanced AI tools designed for modern developers.
                                </h2>
                            </div>
                            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                <Link to="/get-started" className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-full h-12 px-6 bg-primary text-background-dark text-base font-bold transition-transform hover:scale-105">
                                    <span className="truncate">Get Started Free</span>
                                </Link>
                                <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-full h-12 px-6 bg-white border border-border-light text-text-dark text-base font-bold hover:bg-slate-50 transition-colors dark:bg-transparent dark:text-white dark:border-[#2a4d36] dark:hover:bg-[#1a3324]">
                                    <span className="truncate">Watch Demo</span>
                                </button>
                            </div>
                            {/* Trust Badges */}
                            <div className="pt-4 flex flex-col gap-3 items-center lg:items-start">
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">Trusted by developers at</p>
                                <div className="flex gap-6 opacity-60 grayscale transition-all hover:grayscale-0">
                                    <div className="h-6 w-20 bg-slate-800 rounded opacity-20 dark:bg-white"></div>
                                    <div className="h-6 w-20 bg-slate-800 rounded opacity-20 dark:bg-white"></div>
                                    <div className="h-6 w-20 bg-slate-800 rounded opacity-20 dark:bg-white"></div>
                                    <div className="h-6 w-20 bg-slate-800 rounded opacity-20 dark:bg-white"></div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#0f2317] to-[#1a422b] relative overflow-hidden shadow-2xl border border-border-light dark:border-[#2a4d36]">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-efc5e66cdc2f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
                            {/* Abstract UI Representation */}
                            <div className="absolute inset-0 flex items-center justify-center p-8">
                                <div className="w-full h-full bg-background-light/10 backdrop-blur-md rounded-xl border border-white/10 p-6 flex flex-col gap-4 shadow-inner">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex gap-4 h-full">
                                        <div className="w-1/3 h-full bg-black/20 rounded-lg p-3 space-y-2">
                                            <div className="h-2 w-1/2 bg-white/20 rounded"></div>
                                            <div className="h-2 w-3/4 bg-white/10 rounded"></div>
                                            <div className="h-2 w-2/3 bg-white/10 rounded"></div>
                                        </div>
                                        <div className="flex-1 h-full flex flex-col gap-3">
                                            <div className="h-32 bg-primary/20 rounded-lg border border-primary/30 flex items-center justify-center relative overflow-hidden group">
                                                <span className="material-symbols-outlined text-4xl text-primary animate-pulse">auto_fix_high</span>
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                                            </div>
                                            <div className="flex-1 bg-black/20 rounded-lg p-3 space-y-2">
                                                <div className="h-2 w-full bg-white/10 rounded"></div>
                                                <div className="h-2 w-full bg-white/10 rounded"></div>
                                                <div className="h-2 w-2/3 bg-white/10 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="w-full bg-white py-20 px-4 dark:bg-[#142b1f]" id="features">
                    <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
                        <div className="flex flex-col gap-4 text-center items-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-text-dark dark:text-white max-w-[720px]">
                                Why Choose MongoDB Assistant?
                            </h2>
                            <p className="text-base text-slate-600 dark:text-slate-300 max-w-[720px]">
                                Unlock the full potential of your data with our suite of AI-driven features designed for modern developers.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Feature 1 */}
                            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-background-light border border-border-light hover:border-primary/50 transition-colors group dark:bg-background-dark dark:border-[#2a4d36]">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                    <span className="material-symbols-outlined text-[28px]">cleaning_services</span>
                                </div>
                                <h3 className="text-xl font-bold text-text-dark dark:text-white">AI Database Cleaning</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    Automatically detect and remove duplicate or inconsistent records to maintain data integrity without manual intervention.
                                </p>
                            </div>
                            {/* Feature 2 */}
                            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-background-light border border-border-light hover:border-primary/50 transition-colors group dark:bg-background-dark dark:border-[#2a4d36]">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                    <span className="material-symbols-outlined text-[28px]">chat</span>
                                </div>
                                <h3 className="text-xl font-bold text-text-dark dark:text-white">AI Chat with Database</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    Interact with your database using natural language queries. Ask questions like "Show me users from last week" and get instant JSON results.
                                </p>
                            </div>
                            {/* Feature 3 */}
                            <div className="flex flex-col gap-4 p-8 rounded-2xl bg-background-light border border-border-light hover:border-primary/50 transition-colors group dark:bg-background-dark dark:border-[#2a4d36]">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-2 group-hover:bg-primary group-hover:text-background-dark transition-colors">
                                    <span className="material-symbols-outlined text-[28px]">ssid_chart</span>
                                </div>
                                <h3 className="text-xl font-bold text-text-dark dark:text-white">AI Data Insights</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    Visualize trends and get predictive analytics. Our AI analyzes your schema and data distribution to suggest performance indexes.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="w-full bg-[#142b1f] py-20 px-4 mt-10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
                    <div className="max-w-[720px] mx-auto text-center flex flex-col gap-8 relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-white">
                            Ready to Optimize Your Database?
                        </h2>
                        <p className="text-lg text-slate-300">
                            Join thousands of developers using MongoDB Assistant to streamline their workflow and boost application performance today.
                        </p>
                        <div className="flex justify-center pt-4">
                            <Link to="/get-started" className="flex min-w-[200px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-primary text-background-dark text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-105 transition-all">
                                Get Started Free
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default Home;
