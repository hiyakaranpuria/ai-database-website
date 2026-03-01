import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light bg-background-light/95 backdrop-blur px-10 py-3 dark:bg-background-dark/95 dark:border-[#1e3a29]">
            <div className="flex items-center gap-4 text-text-dark dark:text-white">
                <div className="size-6 text-primary">
                    <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C12.5 7 15.5 11.5 19 13C15.5 14.5 12 19 12 22C12 19 8.5 14.5 5 13C8.5 11.5 11.5 7 12 2Z"></path>
                    </svg>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">MongoDB Assistant</h2>
            </div>
            <div className="hidden md:flex flex-1 justify-end gap-8">
                <nav className="flex items-center gap-9">
                    <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors text-text-dark dark:text-white" to="/">Home</Link>
                    <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors text-text-dark dark:text-white" to="/get-started">Features</Link>
                    <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors text-text-dark dark:text-white" to="/get-started#demo">Demo</Link>
                    <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors text-text-dark dark:text-white" to="/pricing">Pricing</Link>
                </nav>
                <div className="flex gap-2">
                    <Link to="/auth" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-primary text-background-dark text-sm font-bold leading-normal tracking-[0.015em] hover:brightness-110 transition-all">
                        <span className="truncate">Sign Up</span>
                    </Link>
                    <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-4 bg-white border border-border-light text-text-dark text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-50 transition-all dark:bg-transparent dark:text-white dark:border-[#2a4d36] dark:hover:bg-[#1a3324]">
                        <span className="truncate">Login</span>
                    </Link>
                </div>
            </div>
            <div className="md:hidden flex items-center">
                <span className="material-symbols-outlined text-text-dark dark:text-white">menu</span>
            </div>
        </header>
    );
};

export default Navbar;
