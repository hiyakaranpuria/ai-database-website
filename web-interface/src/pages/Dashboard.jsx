import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [showKey, setShowKey] = useState(false);
    const [activeSection, setActiveSection] = useState('profile');

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (!token || !userData) {
            navigate('/login');
            return;
        }

        try {
            setUser(JSON.parse(userData));
        } catch (error) {
            console.error('Error parsing user data:', error);
            navigate('/login');
        }
    }, [navigate]);

    const handleCopyKey = () => {
        if (user?.identityKey) {
            navigator.clipboard.writeText(user.identityKey);
            alert('Identity key copied to clipboard!');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) {
        return (
            <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
                <div className="text-slate-500 dark:text-slate-400">Loading...</div>
            </div>
        );
    }

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pt-20">
            <div className="relative flex h-screen w-full flex-row overflow-hidden">
                {/* Sidebar */}
                <div className="w-72 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark hidden lg:flex flex-col justify-between p-6">
                    <div className="flex flex-col gap-8">
                        <div className="flex gap-3 items-center">
                            <div className="bg-primary/20 bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0 border-2 border-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">person</span>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-slate-900 dark:text-white text-base font-bold leading-normal">Mongo Assistant</h1>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-normal">Pro Plan</p>
                            </div>
                        </div>
                        <nav className="flex flex-col gap-2">
                            <button 
                                onClick={() => setActiveSection('profile')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group ${activeSection === 'profile' ? 'bg-primary/10 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                            >
                                <span className={`material-symbols-outlined ${activeSection === 'profile' ? 'text-primary fill-1' : 'text-slate-400 group-hover:text-primary'} transition-colors`}>person</span>
                                <p className={`text-sm ${activeSection === 'profile' ? 'font-bold' : 'font-medium'} leading-normal`}>Profile</p>
                            </button>
                            <button 
                                onClick={() => setActiveSection('keys')}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group ${activeSection === 'keys' ? 'bg-primary/10 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                            >
                                <span className={`material-symbols-outlined ${activeSection === 'keys' ? 'text-primary fill-1' : 'text-slate-400 group-hover:text-primary'} transition-colors`}>key</span>
                                <p className={`text-sm ${activeSection === 'keys' ? 'font-bold' : 'font-medium'} leading-normal`}>Identity Keys</p>
                            </button>
                            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">bar_chart</span>
                                <p className="text-sm font-medium leading-normal">Usage Stats</p>
                            </button>
                            <button 
                                onClick={() => navigate('/documentation')}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                            >
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">menu_book</span>
                                <p className="text-sm font-medium leading-normal">Documentation</p>
                            </button>
                            <div className="my-2 border-t border-slate-200 dark:border-slate-800"></div>
                            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">settings</span>
                                <p className="text-sm font-medium leading-normal">Settings</p>
                            </button>
                            <button 
                                onClick={handleLogout}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group"
                            >
                                <span className="material-symbols-outlined">logout</span>
                                <p className="text-sm font-medium leading-normal">Logout</p>
                            </button>
                        </nav>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-primary">cloud_done</span>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">System Status</p>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-700 dark:text-slate-300">API Operational</span>
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col h-full overflow-y-auto bg-white dark:bg-[#0f2317]">
                    <main className="flex-1 p-6 lg:p-12 max-w-7xl mx-auto w-full">
                        {activeSection === 'profile' && (
                            <div>
                                <div className="mb-10">
                                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl lg:text-4xl font-bold leading-tight mb-2">
                                        Hello, {user.fullName}!
                                    </h1>
                                    <p className="text-slate-500 dark:text-slate-400 text-lg">Welcome to your MongoDB Assistant dashboard.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-8">
                                    {/* Profile Information */}
                                    <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 lg:p-8 border border-slate-200 dark:border-slate-700">
                                        <h2 className="text-slate-900 dark:text-white text-xl font-bold mb-6">Your Profile</h2>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-slate-500 dark:text-slate-400 text-sm font-medium">Full Name</label>
                                                <p className="text-slate-900 dark:text-white text-lg font-semibold mt-1">{user.fullName}</p>
                                            </div>
                                            <div>
                                                <label className="text-slate-500 dark:text-slate-400 text-sm font-medium">Email Address</label>
                                                <p className="text-slate-900 dark:text-white text-lg font-semibold mt-1">{user.email}</p>
                                            </div>
                                            <div>
                                                <label className="text-slate-500 dark:text-slate-400 text-sm font-medium">Your Identity Key</label>
                                                <div className="mt-2 flex items-center gap-3">
                                                    <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-4 font-mono text-sm text-slate-600 dark:text-slate-300">
                                                        {user.identityKey}
                                                    </div>
                                                    <button 
                                                        onClick={handleCopyKey}
                                                        className="flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-slate-900 text-sm font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-primary/20"
                                                    >
                                                        <span className="material-symbols-outlined text-[20px]">content_copy</span>
                                                        Copy
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'keys' && (
                            <div>
                                <div className="mb-10">
                                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl lg:text-4xl font-bold leading-tight mb-2">Identity Key Management</h1>
                                    <p className="text-slate-500 dark:text-slate-400 text-lg">Manage your API keys and secure access tokens for your instances.</p>
                                </div>
                                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                                    {/* Left Column: Key Management & Usage */}
                                    <div className="xl:col-span-2 flex flex-col gap-8">
                                        {/* Key Input Section */}
                                        <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-6 lg:p-8 border border-slate-200 dark:border-slate-700">
                                            <label className="flex flex-col w-full mb-6">
                                                <span className="text-slate-900 dark:text-white text-base font-semibold mb-3 flex items-center gap-2">
                                                    Your Identity Key
                                                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase">Active</span>
                                                </span>
                                                <div className="relative flex items-center">
                                                    <input 
                                                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-4 pr-14 text-slate-600 dark:text-slate-300 font-mono text-base focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" 
                                                        readOnly 
                                                        type={showKey ? "text" : "password"}
                                                        value={user.identityKey}
                                                    />
                                                    <button 
                                                        onClick={() => setShowKey(!showKey)}
                                                        className="absolute right-4 text-slate-400 hover:text-primary transition-colors"
                                                    >
                                                        <span className="material-symbols-outlined">{showKey ? 'visibility_off' : 'visibility'}</span>
                                                    </button>
                                                </div>
                                            </label>
                                            <div className="flex flex-wrap gap-4">
                                                <button 
                                                    onClick={handleCopyKey}
                                                    className="flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-primary text-slate-900 text-sm font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-primary/20"
                                                >
                                                    <span className="material-symbols-outlined text-[20px]">content_copy</span>
                                                    Copy Key
                                                </button>
                                                <button className="flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]">refresh</span>
                                                    Regenerate
                                                </button>
                                            </div>
                                        </div>

                                        {/* Usage Statistics Cards */}
                                        <div>
                                            <h2 className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight mb-6 flex items-center gap-2">
                                                Usage Statistics
                                                <span className="text-xs font-normal text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">Last 30 Days</span>
                                            </h2>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                {/* Stat 1 */}
                                                <div className="p-5 rounded-2xl bg-background-light dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex flex-col justify-between h-40">
                                                    <div className="flex justify-between items-start">
                                                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                                                            <span className="material-symbols-outlined">dns</span>
                                                        </div>
                                                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 12%
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">4</p>
                                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Containers</p>
                                                    </div>
                                                </div>
                                                {/* Stat 2 */}
                                                <div className="p-5 rounded-2xl bg-background-light dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex flex-col justify-between h-40">
                                                    <div className="flex justify-between items-start">
                                                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                                                            <span className="material-symbols-outlined">query_stats</span>
                                                        </div>
                                                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                                                            <span className="material-symbols-outlined text-[16px]">arrow_upward</span> 5%
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">1.2M</p>
                                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Queries Processed</p>
                                                    </div>
                                                </div>
                                                {/* Stat 3 */}
                                                <div className="p-5 rounded-2xl bg-background-light dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 flex flex-col justify-between h-40">
                                                    <div className="flex justify-between items-start">
                                                        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                                                            <span className="material-symbols-outlined">cleaning_services</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">85k</p>
                                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Records Cleaned</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column: Quick Start */}
                                    <div className="xl:col-span-1">
                                        <div className="bg-slate-900 dark:bg-black rounded-3xl p-6 lg:p-8 text-white relative overflow-hidden group h-full flex flex-col">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                                            <div className="relative z-10 mb-8">
                                                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-primary">rocket_launch</span>
                                                    Quick Start
                                                </h3>
                                                <p className="text-slate-400 text-sm leading-relaxed">
                                                    Get your MongoDB container up and running instantly. We've pre-filled your unique identity key.
                                                </p>
                                            </div>
                                            <div className="relative z-10 bg-black/50 dark:bg-slate-800/50 rounded-xl border border-slate-700 dark:border-slate-700 p-4 font-mono text-xs text-slate-300 overflow-x-auto mb-6 flex-1">
                                                <div className="flex justify-between items-center mb-2 border-b border-slate-700 pb-2">
                                                    <span className="text-slate-500">BASH</span>
                                                    <button 
                                                        onClick={() => {
                                                            const command = `docker run -d \\\n  --name mongo-assistant \\\n  -e IDENTITY_KEY=${user.identityKey} \\\n  -p 27017:27017 \\\n  mongo/assistant:latest`;
                                                            navigator.clipboard.writeText(command);
                                                            alert('Command copied to clipboard!');
                                                        }}
                                                        className="text-primary hover:text-white transition-colors text-xs font-bold uppercase tracking-wider"
                                                    >
                                                        Copy
                                                    </button>
                                                </div>
                                                <code className="block whitespace-pre-wrap break-all">
                                                    {`docker run -d \\\n  --name mongo-assistant \\\n  -e IDENTITY_KEY=`}
                                                    <span className="text-primary">{user.identityKey.substring(0, 15)}...</span>
                                                    {` \\\n  -p 27017:27017 \\\n  mongo/assistant:latest`}
                                                </code>
                                            </div>
                                            <div className="relative z-10 mt-auto">
                                                <button 
                                                    onClick={() => navigate('/documentation')}
                                                    className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors border border-white/10 flex items-center justify-center gap-2"
                                                >
                                                    <span className="material-symbols-outlined text-[18px]">menu_book</span>
                                                    View Full Documentation
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
