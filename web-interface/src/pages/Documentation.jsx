import { useState } from "react";
import { Link } from "react-router-dom";

const Documentation = () => {
  const [activeTab, setActiveTab] = useState("prerequisites");
  const [activeSection, setActiveSection] = useState("installation");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-emerald-600/30 rounded-2xl flex items-center justify-center transform rotate-12">
              <span className="material-symbols-outlined text-5xl">
                menu_book
              </span>
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Documentation</h1>
          <p className="text-xl text-emerald-100 mb-8">
            Everything you need to get started with MongoDB Database Assistant
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
                search
              </span>
              <input
                type="text"
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-300 outline-none text-base"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 sticky top-24">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Contents
              </h3>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveSection("installation")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "installation"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  Installation
                </button>
                <div
                  className={`ml-6 space-y-1 ${activeSection === "installation" ? "block" : "hidden"}`}
                >
                  <button className="w-full text-left px-3 py-1 text-sm text-slate-500 dark:text-slate-400 hover:text-primary">
                    Prerequisites
                  </button>
                  <button className="w-full text-left px-3 py-1 text-sm text-slate-500 dark:text-slate-400 hover:text-primary">
                    Configuration
                  </button>
                  <button className="w-full text-left px-3 py-1 text-sm text-slate-500 dark:text-slate-400 hover:text-primary">
                    Troubleshooting
                  </button>
                </div>

                <button
                  onClick={() => setActiveSection("getting-started")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "getting-started"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    play_circle
                  </span>
                  Getting Started
                </button>

                <button
                  onClick={() => setActiveSection("api-reference")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "api-reference"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    code
                  </span>
                  API Reference
                </button>

                <button
                  onClick={() => setActiveSection("best-practices")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "best-practices"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    verified
                  </span>
                  Best Practices
                </button>

                <button
                  onClick={() => setActiveSection("faq")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "faq"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    help
                  </span>
                  FAQ
                </button>

                <button
                  onClick={() => setActiveSection("video-tutorials")}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                    activeSection === "video-tutorials"
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    play_arrow
                  </span>
                  Video Tutorials
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-3">
            {/* Installation Section */}
            {activeSection === "installation" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    download
                  </span>
                  <h2 className="text-3xl font-bold">
                    Installation Instructions
                  </h2>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-slate-800">
                  <button
                    onClick={() => setActiveTab("prerequisites")}
                    className={`px-6 py-3 font-semibold transition-colors ${
                      activeTab === "prerequisites"
                        ? "bg-primary text-slate-900 rounded-t-lg"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Prerequisites
                  </button>
                  <button
                    onClick={() => setActiveTab("configuration")}
                    className={`px-6 py-3 font-semibold transition-colors ${
                      activeTab === "configuration"
                        ? "bg-primary text-slate-900 rounded-t-lg"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Configuration
                  </button>
                  <button
                    onClick={() => setActiveTab("troubleshooting")}
                    className={`px-6 py-3 font-semibold transition-colors ${
                      activeTab === "troubleshooting"
                        ? "bg-primary text-slate-900 rounded-t-lg"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Troubleshooting
                  </button>
                </div>

                {/* Prerequisites Tab */}
                {activeTab === "prerequisites" && (
                  <div className="space-y-8">
                    {/* Docker Version Requirements */}
                    <div>
                      <h3 className="text-2xl font-bold mb-4">
                        Docker Version Requirements
                      </h3>
                      <div className="bg-slate-900 dark:bg-black rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-primary text-sm font-bold">
                            Check Docker Version
                          </span>
                          <button className="text-primary hover:text-emerald-400 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">
                              content_copy
                            </span>
                          </button>
                        </div>
                        <code className="text-primary font-mono text-sm">
                          docker --version
                        </code>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                          <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">
                            check_circle
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            Docker Engine 20.10 or higher
                          </span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                          <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">
                            check_circle
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            Docker Compose 2.0+ (optional but recommended)
                          </span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                          <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">
                            check_circle
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">
                            Minimum 2GB RAM available for container
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* MongoDB Setup */}
                    <div>
                      <h3 className="text-2xl font-bold mb-4">MongoDB Setup</h3>
                      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 mt-0.5">
                            info
                          </span>
                          <div>
                            <p className="text-blue-900 dark:text-blue-100 font-semibold mb-1">
                              You need a running MongoDB instance (version 4.4
                              or later)
                            </p>
                            <code className="text-sm text-blue-700 dark:text-blue-300">
                              mongodb://localhost:27017/mydb
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* System Requirements */}
                    <div>
                      <h3 className="text-2xl font-bold mb-4">
                        System Requirements
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-primary">
                              computer
                            </span>
                            <h4 className="font-bold">Operating System</h4>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Linux, macOS, Windows 10+
                          </p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-primary">
                              memory
                            </span>
                            <h4 className="font-bold">Processor</h4>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm">
                            2+ cores recommended
                          </p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-primary">
                              storage
                            </span>
                            <h4 className="font-bold">RAM</h4>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm">
                            4GB minimum, 8GB recommended
                          </p>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="material-symbols-outlined text-primary">
                              hard_drive
                            </span>
                            <h4 className="font-bold">Storage</h4>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 text-sm">
                            10GB free space
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Configuration Tab */}
                {activeTab === "configuration" && (
                  <div className="space-y-6">
                    <p className="text-slate-600 dark:text-slate-400">
                      Configure your MongoDB Assistant with these settings...
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold mb-3">Environment Variables</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                          <code className="text-primary">IDENTITY_KEY</code>
                          <span className="text-slate-600 dark:text-slate-400">
                            Your API key
                          </span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-700">
                          <code className="text-primary">MONGODB_URI</code>
                          <span className="text-slate-600 dark:text-slate-400">
                            Database connection string
                          </span>
                        </div>
                        <div className="flex justify-between py-2">
                          <code className="text-primary">PORT</code>
                          <span className="text-slate-600 dark:text-slate-400">
                            Container port (default: 27017)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Troubleshooting Tab */}
                {activeTab === "troubleshooting" && (
                  <div className="space-y-6">
                    <p className="text-slate-600 dark:text-slate-400">
                      Common issues and their solutions...
                    </p>
                    <div className="space-y-4">
                      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold mb-2">
                          Container won't start
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                          Check if the port is already in use or if Docker has
                          sufficient resources.
                        </p>
                        <code className="text-xs bg-slate-900 dark:bg-black text-primary p-2 rounded block">
                          docker logs mongo-assistant
                        </code>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                        <h4 className="font-bold mb-2">Connection refused</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          Verify your MongoDB URI and ensure the database is
                          accessible.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Getting Started Section */}
            {activeSection === "getting-started" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    play_circle
                  </span>
                  <h2 className="text-3xl font-bold">Getting Started Guide</h2>
                </div>

                <div className="space-y-8">
                  {/* Step 1 */}
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                      1
                    </div>
                    <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-primary/30"></div>
                    <h3 className="text-xl font-bold mb-3">Create Account</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Sign up for a free account to get your API credentials
                    </p>
                    <img
                      src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop"
                      alt="Create Account"
                      className="rounded-xl w-full max-w-2xl"
                    />
                  </div>

                  {/* Step 2 */}
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                      2
                    </div>
                    <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-primary/30"></div>
                    <h3 className="text-xl font-bold mb-3">Generate API Key</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Copy your unique API key from the dashboard
                    </p>
                    <div className="bg-slate-900 dark:bg-black rounded-xl p-4 max-w-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-primary text-sm font-bold">
                          Your API Key
                        </span>
                        <button className="text-primary hover:text-emerald-400 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">
                            content_copy
                          </span>
                        </button>
                      </div>
                      <code className="text-primary font-mono text-sm">
                        mdb_live_sk_3f8a9b2c1d4e5f6a7b8c9d0e1f2a3b4c
                      </code>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                      3
                    </div>
                    <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-primary/30"></div>
                    <h3 className="text-xl font-bold mb-3">
                      Download Docker Image
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Pull the latest version of our Docker container
                    </p>
                    <div className="bg-slate-900 dark:bg-black rounded-xl p-4 max-w-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-primary text-sm font-bold">
                          Pull Docker Image
                        </span>
                        <button className="text-primary hover:text-emerald-400 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">
                            content_copy
                          </span>
                        </button>
                      </div>
                      <code className="text-primary font-mono text-sm">
                        docker pull mongodbassistant/ai-db:latest
                      </code>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                      4
                    </div>
                    <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-primary/30"></div>
                    <h3 className="text-xl font-bold mb-3">Configure & Run</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Start the container with your credentials
                    </p>
                    <div className="bg-slate-900 dark:bg-black rounded-xl p-4 max-w-2xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-primary text-sm font-bold">
                          Run Container
                        </span>
                        <button className="text-primary hover:text-emerald-400 transition-colors">
                          <span className="material-symbols-outlined text-[20px]">
                            content_copy
                          </span>
                        </button>
                      </div>
                      <code className="text-primary font-mono text-sm">
                        docker run -e API_KEY=your_key mongodbassistant/ai-db
                      </code>
                    </div>
                  </div>

                  {/* Step 5 */}
                  <div className="relative pl-12">
                    <div className="absolute left-0 top-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-slate-900 font-bold text-lg">
                      5
                    </div>
                    <h3 className="text-xl font-bold mb-3">
                      Verify Installation
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      Check that your container is running successfully
                    </p>
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400">
                          check_circle
                        </span>
                        <span className="text-emerald-900 dark:text-emerald-100 font-semibold">
                          Container running successfully!
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Best Practices Section */}
            {activeSection === "best-practices" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    verified
                  </span>
                  <h2 className="text-3xl font-bold">Best Practices</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Security */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-2xl text-emerald-600">
                        shield
                      </span>
                      <h3 className="text-xl font-bold">Security</h3>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Use environment variables
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Enable encryption
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Rotate API keys regularly
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Implement access controls
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Performance */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-2xl text-blue-600">
                        speed
                      </span>
                      <h3 className="text-xl font-bold">Performance</h3>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Optimize query patterns
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Create proper indexes
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Monitor resource usage
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Use connection pooling
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Monitoring */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-2xl text-purple-600">
                        monitoring
                      </span>
                      <h3 className="text-xl font-bold">Monitoring</h3>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Set up logging
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Configure alerts
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Track metrics
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Regular health checks
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Backup */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-2xl text-orange-600">
                        backup
                      </span>
                      <h3 className="text-xl font-bold">Backup</h3>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Automated backups
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Test restore procedures
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Off-site storage
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
                          chevron_right
                        </span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Version control configs
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* API Reference Section */}
            {activeSection === "api-reference" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    code
                  </span>
                  <h2 className="text-3xl font-bold">API Reference</h2>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Complete API documentation for MongoDB Assistant
                </p>
                <div className="space-y-4">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold">Authentication</h3>
                      <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded-full">
                        POST
                      </span>
                    </div>
                    <code className="text-sm text-slate-600 dark:text-slate-400">
                      /api/auth/login
                    </code>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold">Query Database</h3>
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-full">
                        GET
                      </span>
                    </div>
                    <code className="text-sm text-slate-600 dark:text-slate-400">
                      /api/query
                    </code>
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Section */}
            {activeSection === "faq" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    help
                  </span>
                  <h2 className="text-3xl font-bold">
                    Frequently Asked Questions
                  </h2>
                </div>
                <div className="space-y-4">
                  <details className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <summary className="font-bold cursor-pointer">
                      How do I get started?
                    </summary>
                    <p className="mt-3 text-slate-600 dark:text-slate-400">
                      Sign up for an account, get your API key, and follow our
                      getting started guide.
                    </p>
                  </details>
                  <details className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <summary className="font-bold cursor-pointer">
                      What MongoDB versions are supported?
                    </summary>
                    <p className="mt-3 text-slate-600 dark:text-slate-400">
                      We support MongoDB 4.4 and higher.
                    </p>
                  </details>
                  <details className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <summary className="font-bold cursor-pointer">
                      Is my data secure?
                    </summary>
                    <p className="mt-3 text-slate-600 dark:text-slate-400">
                      Yes, we use industry-standard encryption and security
                      practices.
                    </p>
                  </details>
                </div>
              </div>
            )}

            {/* Video Tutorials Section */}
            {activeSection === "video-tutorials" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    play_arrow
                  </span>
                  <h2 className="text-3xl font-bold">Video Tutorials</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                    <div className="aspect-video bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-slate-400">
                        play_circle
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">
                        Getting Started Tutorial
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Learn the basics in 5 minutes
                      </p>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                    <div className="aspect-video bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-slate-400">
                        play_circle
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold mb-2">Advanced Configuration</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Deep dive into settings
                      </p>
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

export default Documentation;
