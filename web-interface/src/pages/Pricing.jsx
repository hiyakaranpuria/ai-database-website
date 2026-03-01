import React from 'react';
import { Link } from 'react-router-dom';

const PricingPage = () => {
    return (
        <section className="w-full max-w-[1280px] mx-auto px-4 py-20" id="pricing">
            <div className="flex flex-col gap-12">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-text-dark dark:text-white mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-slate-600 dark:text-slate-300">Start for free, scale as you grow.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Starter Plan */}
                    <div className="flex flex-col gap-6 rounded-2xl border border-solid border-border-light bg-white p-8 dark:bg-[#142b1f] dark:border-[#2a4d36]">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-text-dark dark:text-white">Starter</h3>
                                <span className="text-xs font-bold text-background-dark bg-primary px-3 py-1 rounded-full">Free Forever</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-black text-text-dark dark:text-white">$0</span>
                                <span className="text-slate-500 font-medium">/month</span>
                            </div>
                        </div>
                        <button className="w-full py-3 rounded-full bg-background-light text-text-dark font-bold hover:bg-slate-200 transition-colors dark:bg-[#1e3a29] dark:text-white dark:hover:bg-[#2a4d36]">
                            Get Started Free
                        </button>
                        <div className="flex flex-col gap-3">
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Basic AI Cleaning
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                50 AI Queries/mo
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Community Support
                            </div>
                        </div>
                    </div>

                    {/* Pro Plan */}
                    <div className="relative flex flex-col gap-6 rounded-2xl border-2 border-primary bg-white p-8 shadow-xl dark:bg-[#142b1f]">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-background-dark px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                            Most Popular
                        </div>
                        <div className="flex flex-col gap-2 mt-2">
                            <h3 className="text-lg font-bold text-text-dark dark:text-white">Pro</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-black text-text-dark dark:text-white">$49</span>
                                <span className="text-slate-500 font-medium">/month</span>
                            </div>
                        </div>
                        <button className="w-full py-3 rounded-full bg-primary text-background-dark font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20">
                            Start Free Trial
                        </button>
                        <div className="flex flex-col gap-3">
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Advanced Cleaning
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Unlimited AI Queries
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Priority Support
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Custom Insights
                            </div>
                        </div>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="flex flex-col gap-6 rounded-2xl border border-solid border-border-light bg-white p-8 dark:bg-[#142b1f] dark:border-[#2a4d36]">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-text-dark dark:text-white">Enterprise</h3>
                                <span className="text-xs font-bold text-background-dark bg-primary px-3 py-1 rounded-full">Best Value</span>
                            </div>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-black text-text-dark dark:text-white">$199</span>
                                <span className="text-slate-500 font-medium">/month</span>
                            </div>
                        </div>
                        <button className="w-full py-3 rounded-full bg-background-light text-text-dark font-bold hover:bg-slate-200 transition-colors dark:bg-[#1e3a29] dark:text-white dark:hover:bg-[#2a4d36]">
                            Contact Sales
                        </button>
                        <div className="flex flex-col gap-3">
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Dedicated Server
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                SLA Agreement
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                24/7 Phone Support
                            </div>
                            <div className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[20px] text-primary">check</span>
                                Custom Integrations
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingPage;
