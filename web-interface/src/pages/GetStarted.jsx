import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const GetStarted = () => {
    const location = useLocation();

    useEffect(() => {
        // Scroll to demo section if hash is present
        if (location.hash === '#demo') {
            const demoSection = document.getElementById('demo');
            if (demoSection) {
                demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }, [location]);

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen">
            <main className="flex-grow">
                <div className="max-w-[1024px] mx-auto px-6 py-12 md:py-20">
                    {/* Hero Section */}
                    <div className="flex flex-col gap-6 mb-16 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary w-fit mx-auto md:mx-0">
                            <span className="material-symbols-outlined !text-lg">rocket_launch</span>
                            <span className="text-xs font-bold uppercase tracking-wider">Quick Start Guide</span>
                        </div>
                        <h1 className="text-text-dark dark:text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                            Deploy in minutes,<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-700">query forever.</span>
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto md:mx-0">
                            Follow these simple steps to install and configure your AI-powered database assistant.
                        </p>
                    </div>

                    {/* Process Steps with Interactive Code */}
                    <div className="grid lg:grid-cols-[minmax(300px,400px)_1fr] gap-8 lg:gap-12 xl:gap-20 mb-20">
                        {/* Left: Timeline Steps */}
                        <div className="relative min-w-0">
                            {/* Connecting Line */}
                            <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/30 via-primary/30 to-transparent hidden lg:block"></div>
                            
                            {/* Step 1 */}
                            <div className="relative flex gap-6 mb-12 group">
                                <div className="relative z-10 flex-shrink-0 size-10 rounded-full bg-white dark:bg-background-dark border-2 border-primary flex items-center justify-center shadow-lg shadow-primary/10">
                                    <span className="material-symbols-outlined text-primary !text-xl">person_add</span>
                                </div>
                                <div className="pt-1">
                                    <h3 className="text-text-dark dark:text-white text-lg font-bold mb-1 group-hover:text-primary transition-colors">Sign Up for an Account</h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        Create your account and generate an API key in the dashboard. You'll need this for authentication.
                                    </p>
                                    <Link to="/dashboard" className="inline-flex items-center gap-1 text-primary text-sm font-bold mt-2 hover:underline">
                                        Go to Dashboard <span className="material-symbols-outlined !text-sm">arrow_forward</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="relative flex gap-6 mb-12 group">
                                <div className="relative z-10 flex-shrink-0 size-10 rounded-full bg-white dark:bg-background-dark border-2 border-primary flex items-center justify-center shadow-lg shadow-primary/10">
                                    <span className="material-symbols-outlined text-primary !text-xl">cloud_download</span>
                                </div>
                                <div className="pt-1">
                                    <h3 className="text-text-dark dark:text-white text-lg font-bold mb-1 group-hover:text-primary transition-colors">Pull Docker Container</h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">
                                        Get the latest stable image from Docker Hub. Ensure you have Docker installed and running.
                                    </p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="relative flex gap-6 group">
                                <div className="relative z-10 flex-shrink-0 size-10 rounded-full bg-white dark:bg-background-dark border-2 border-primary flex items-center justify-center shadow-lg shadow-primary/10">
                                    <span className="material-symbols-outlined text-primary !text-xl">terminal</span>
                                </div>
                                <div className="pt-1">
                                    <h3 className="text-text-dark dark:text-white text-lg font-bold mb-1 group-hover:text-primary transition-colors">Run with Credentials</h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        Launch the container. Replace <code className="bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded text-xs text-gray-800 dark:text-gray-200 font-mono">YOUR_API_KEY</code> with the key you generated in step 1.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Code Interaction Area */}
                        <div className="flex flex-col gap-6 self-start lg:sticky lg:top-28 min-w-0 overflow-hidden">
                            {/* Step 2 Code Block */}
                            <div className="bg-white dark:bg-background-dark rounded-xl border border-border-light dark:border-primary/20 overflow-hidden shadow-xl">
                                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-border-light dark:border-primary/10">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="flex gap-1.5 flex-shrink-0">
                                            <div className="size-2.5 rounded-full bg-red-400"></div>
                                            <div className="size-2.5 rounded-full bg-yellow-400"></div>
                                            <div className="size-2.5 rounded-full bg-green-400"></div>
                                        </div>
                                        <span className="text-xs font-mono text-gray-500 ml-2 truncate">Terminal — Pull Image</span>
                                    </div>
                                    <button className="text-xs font-semibold text-primary hover:text-green-700 flex items-center gap-1 transition-colors flex-shrink-0">
                                        <span className="material-symbols-outlined !text-sm">content_copy</span> <span className="hidden sm:inline">Copy</span>
                                    </button>
                                </div>
                                <div className="bg-[#0c1510] p-4 overflow-x-auto">
                                    <pre className="font-mono text-xs sm:text-sm text-gray-300 whitespace-pre"><code><span className="text-primary">$</span> docker pull mongodb/assistant:latest</code></pre>
                                </div>
                            </div>

                            {/* Step 3 Code Block */}
                            <div className="bg-white dark:bg-background-dark rounded-xl border border-border-light dark:border-primary/20 overflow-hidden shadow-xl">
                                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-border-light dark:border-primary/10">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="flex gap-1.5 flex-shrink-0">
                                            <div className="size-2.5 rounded-full bg-red-400"></div>
                                            <div className="size-2.5 rounded-full bg-yellow-400"></div>
                                            <div className="size-2.5 rounded-full bg-green-400"></div>
                                        </div>
                                        <span className="text-xs font-mono text-gray-500 ml-2 truncate">Terminal — Run Container</span>
                                    </div>
                                    <button className="text-xs font-semibold text-primary hover:text-green-700 flex items-center gap-1 transition-colors flex-shrink-0">
                                        <span className="material-symbols-outlined !text-sm">content_copy</span> <span className="hidden sm:inline">Copy</span>
                                    </button>
                                </div>
                                <div className="bg-[#0c1510] p-4 overflow-x-auto">
                                    <pre className="font-mono text-xs sm:text-sm text-gray-300 leading-relaxed whitespace-pre"><code><span className="text-primary">$</span> docker run -d \
  -p 3000:3000 \
  -e MONGO_URI=<span className="text-yellow-200">"mongodb://host.docker.internal:27017"</span> \
  -e API_KEY=<span className="text-yellow-200">"YOUR_API_KEY"</span> \
  mongodb/assistant:latest</code></pre>
                                </div>
                            </div>

                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 flex gap-3">
                                <span className="material-symbols-outlined text-primary flex-shrink-0">info</span>
                                <p className="text-xs sm:text-sm text-text-dark dark:text-white">
                                    <strong>Note:</strong> If you are running on Linux, add <code className="text-xs bg-white/50 dark:bg-black/50 px-1 py-0.5 rounded whitespace-nowrap">--add-host=host.docker.internal:host-gateway</code> to allow the container to access your local MongoDB instance.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Demo Video Section */}
                    <div id="demo" className="mb-20 scroll-mt-20">
                        <h2 className="text-2xl font-bold text-text-dark dark:text-white mb-8 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">play_circle</span>
                            Watch Demo Video
                        </h2>
                        <div className="bg-white dark:bg-background-dark rounded-2xl border border-border-light dark:border-primary/20 overflow-hidden shadow-xl">
                            <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 relative group cursor-pointer">
                                {/* Video Placeholder */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all group-hover:scale-110">
                                        <span className="material-symbols-outlined text-primary text-5xl">play_arrow</span>
                                    </div>
                                    <p className="text-white text-lg font-semibold mb-2">MongoDB Assistant Demo</p>
                                    <p className="text-slate-400 text-sm">Click to upload or drag video here (Max 5 minutes, 16:9 ratio)</p>
                                    <div className="mt-4 flex items-center gap-2 text-slate-500 text-xs">
                                        <span className="material-symbols-outlined !text-sm">videocam</span>
                                        <span>Supported formats: MP4, WebM, OGG</span>
                                    </div>
                                </div>
                                
                                {/* Decorative Grid Pattern */}
                                <div className="absolute inset-0 opacity-10">
                                    <div className="absolute inset-0" style={{
                                        backgroundImage: 'linear-gradient(rgba(0, 235, 98, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 235, 98, 0.1) 1px, transparent 1px)',
                                        backgroundSize: '50px 50px'
                                    }}></div>
                                </div>

                                {/* Hidden File Input */}
                                <input 
                                    type="file" 
                                    accept="video/mp4,video/webm,video/ogg"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            // Check file size (5 minutes at average bitrate ~10MB)
                                            const maxSize = 50 * 1024 * 1024; // 50MB
                                            if (file.size > maxSize) {
                                                alert('Video file is too large. Please upload a video under 5 minutes.');
                                                return;
                                            }
                                            console.log('Video uploaded:', file.name);
                                            // Handle video upload here
                                        }
                                    }}
                                />
                            </div>
                            <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-border-light dark:border-gray-700">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                        <span className="material-symbols-outlined !text-lg">info</span>
                                        <span>Upload a demo video to showcase MongoDB Assistant features</span>
                                    </div>
                                    <button className="text-primary hover:text-green-700 font-semibold flex items-center gap-1">
                                        <span className="material-symbols-outlined !text-lg">upload</span>
                                        Upload Video
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Documentation Accordion */}
                    <div className="mt-24">
                        <h2 className="text-2xl font-bold text-text-dark dark:text-white mb-8 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">menu_book</span>
                            Detailed Documentation
                        </h2>
                        <div className="flex flex-col gap-4">
                            {/* Accordion Item 1 */}
                            <details className="group border border-border-light dark:border-primary/20 rounded-xl bg-white dark:bg-background-dark overflow-hidden hover:shadow-md transition-shadow">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none text-text-dark dark:text-white font-bold select-none">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-primary">
                                            <span className="material-symbols-outlined">check_circle</span>
                                        </div>
                                        <span>System Prerequisites</span>
                                    </div>
                                    <span className="material-symbols-outlined transform group-open:rotate-180 transition-transform text-gray-400">expand_more</span>
                                </summary>
                                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 border-t border-gray-100 dark:border-gray-800 pt-4">
                                    <ul className="space-y-2 list-disc list-inside ml-2">
                                        <li>Docker Engine 20.10.0 or higher installed.</li>
                                        <li>At least 4GB of RAM allocated to Docker.</li>
                                        <li>A running MongoDB instance (version 4.4+) accessible via network.</li>
                                        <li>Outbound internet access for the container to reach LLM APIs.</li>
                                    </ul>
                                </div>
                            </details>

                            {/* Accordion Item 2 */}
                            <details className="group border border-border-light dark:border-primary/20 rounded-xl bg-white dark:bg-background-dark overflow-hidden hover:shadow-md transition-shadow" open>
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none text-text-dark dark:text-white font-bold select-none">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-primary">
                                            <span className="material-symbols-outlined">settings</span>
                                        </div>
                                        <span>Environment Configuration</span>
                                    </div>
                                    <span className="material-symbols-outlined transform group-open:rotate-180 transition-transform text-gray-400">expand_more</span>
                                </summary>
                                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 border-t border-gray-100 dark:border-gray-800 pt-4">
                                    <p className="mb-4 text-sm">Configure the assistant behavior using these environment variables:</p>
                                    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                                        <table className="w-full text-sm text-left">
                                            <thead className="bg-gray-50 dark:bg-gray-800 text-text-dark dark:text-white font-semibold uppercase text-xs">
                                                <tr>
                                                    <th className="px-4 py-3">Variable</th>
                                                    <th className="px-4 py-3">Required</th>
                                                    <th className="px-4 py-3">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                                <tr className="bg-white dark:bg-background-dark">
                                                    <td className="px-4 py-3 font-mono text-purple-700 dark:text-purple-400">MONGO_URI</td>
                                                    <td className="px-4 py-3"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Yes</span></td>
                                                    <td className="px-4 py-3">Connection string for your target MongoDB database.</td>
                                                </tr>
                                                <tr className="bg-gray-50/50 dark:bg-gray-800/50">
                                                    <td className="px-4 py-3 font-mono text-purple-700 dark:text-purple-400">API_KEY</td>
                                                    <td className="px-4 py-3"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Yes</span></td>
                                                    <td className="px-4 py-3">Your unique license key from the dashboard.</td>
                                                </tr>
                                                <tr className="bg-white dark:bg-background-dark">
                                                    <td className="px-4 py-3 font-mono text-purple-700 dark:text-purple-400">LOG_LEVEL</td>
                                                    <td className="px-4 py-3"><span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">No</span></td>
                                                    <td className="px-4 py-3">Logging verbosity (debug, info, warn, error). Default: info.</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </details>

                            {/* Accordion Item 3 */}
                            <details className="group border border-border-light dark:border-primary/20 rounded-xl bg-white dark:bg-background-dark overflow-hidden hover:shadow-md transition-shadow">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none text-text-dark dark:text-white font-bold select-none">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg text-primary">
                                            <span className="material-symbols-outlined">build</span>
                                        </div>
                                        <span>Troubleshooting</span>
                                    </div>
                                    <span className="material-symbols-outlined transform group-open:rotate-180 transition-transform text-gray-400">expand_more</span>
                                </summary>
                                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 border-t border-gray-100 dark:border-gray-800 pt-4">
                                    <div className="space-y-4">
                                        <div>
                                            <h4 className="text-text-dark dark:text-white font-bold text-sm">Container exits immediately</h4>
                                            <p className="text-sm mt-1">Check logs using <code className="bg-gray-200 dark:bg-gray-700 px-1 py-0.5 rounded text-xs">docker logs &lt;container_id&gt;</code>. Usually indicates an invalid MONGO_URI or API_KEY.</p>
                                        </div>
                                        <div>
                                            <h4 className="text-text-dark dark:text-white font-bold text-sm">Connection Refused</h4>
                                            <p className="text-sm mt-1">Ensure your MongoDB instance allows connections from non-localhost IPs. Check `bindIp` in `mongod.conf`.</p>
                                        </div>
                                    </div>
                                </div>
                            </details>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default GetStarted;
