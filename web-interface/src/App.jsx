import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import GetStarted from './pages/GetStarted';
import Auth from './pages/Auth';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Documentation from './pages/Documentation';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-background-light dark:bg-background-dark text-text-dark dark:text-white">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/get-started" element={<GetStarted />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/documentation" element={<Documentation />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
