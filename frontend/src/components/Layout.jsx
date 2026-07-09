import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Hexagon } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-brand-surface font-sans">
      {/* Navbar */}
      <nav className={`w-full z-50 transition-colors duration-300 ${isHome ? 'bg-transparent absolute top-0 text-gray-800' : 'bg-white shadow-sm text-gray-800 relative'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <Hexagon className="w-8 h-8 text-brand-primary" fill="currentColor" />
              <span className="text-2xl font-bold tracking-tight">FunctionalCare</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex space-x-8 text-sm font-medium">
              <Link to="/" className="hover:text-brand-light transition">Home</Link>
              <Link to="/dashboard" className="hover:text-brand-light transition">Dashboard</Link>
              <Link to="/chatbot" className="hover:text-brand-light transition">AI Chatbot</Link>
              <Link to="/detect" className="hover:text-brand-light transition">FunctionalDetect</Link>
              <Link to="/access" className="hover:text-brand-light transition">FunctionalAccess</Link>
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <Link to="/login" className="bg-brand-primary hover:bg-brand-dark text-white px-6 py-2.5 rounded-full font-medium transition shadow-soft">
                Get Started
              </Link>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Hexagon className="w-6 h-6 text-brand-primary" fill="currentColor" />
            <span className="text-xl font-bold">FunctionalCare</span>
          </div>
          <p className="text-gray-400">AI for Accessibility, Healthcare & Well-Being</p>
          <div className="mt-8 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} FunctionalCare Hackathon. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
