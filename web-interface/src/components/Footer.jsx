import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full border-t border-border-light bg-background-light py-10 px-10 flex justify-between items-center dark:bg-background-dark dark:border-[#1e3a29]">
            <div className="flex items-center gap-2 text-text-dark dark:text-white opacity-80">
                <div className="size-5 text-primary">
                    <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C12.5 7 15.5 11.5 19 13C15.5 14.5 12 19 12 22C12 19 8.5 14.5 5 13C8.5 11.5 11.5 7 12 2Z"></path>
                    </svg>
                </div>
                <span className="font-bold text-sm">MongoDB Assistant</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">© 2024 MongoDB Assistant. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
