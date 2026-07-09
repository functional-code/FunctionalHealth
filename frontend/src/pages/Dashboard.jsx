import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, syncUserToSupabase } from '../lib/firebase';
import { useNavigate, Link } from 'react-router-dom';
import { Activity, MessageSquare, LayoutDashboard, LogOut } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        navigate('/login');
      } else {
        setUser(u);
        await syncUserToSupabase(u);
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/login');
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
            <p className="mt-2 text-gray-600">Welcome back, {user.displayName?.split(' ')[0] || 'User'}! Choose a service below.</p>
          </div>
          <button onClick={handleSignOut} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* FunctionalAccess */}
          <Link to="/access" className="bg-white rounded-2xl p-8 shadow-soft hover:-translate-y-1 transition duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <LayoutDashboard className="w-7 h-7" />
            </div>
            <span className="text-xs font-semibold text-brand-primary uppercase tracking-wider mb-2 block">Service 01</span>
            <h2 className="text-xl font-bold text-gray-900 mb-3">FunctionalAccess</h2>
            <p className="text-gray-600 mb-6 line-clamp-3">Real-time sign language & speech-to-text translation app for accessibility in education and public services.</p>
            <div className="flex items-center text-sm font-medium text-green-600">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> Active
            </div>
          </Link>

          {/* FunctionalTherapy (Aurora Chatbot) */}
          <Link to="/chatbot" className="bg-white rounded-2xl p-8 shadow-soft hover:-translate-y-1 transition duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-brand-accent/10 text-brand-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <MessageSquare className="w-7 h-7" />
            </div>
            <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider mb-2 block">Service 02</span>
            <h2 className="text-xl font-bold text-gray-900 mb-3">FunctionalTherapy</h2>
            <p className="text-gray-600 mb-6 line-clamp-3">AI chatbot & voice analysis tool for early stress and mental health risk detection, paired with personalized support.</p>
            <div className="flex items-center text-sm font-medium text-brand-accent">
              <span className="w-2 h-2 rounded-full bg-brand-accent mr-2"></span> Active
            </div>
          </Link>

          {/* FunctionalDetect */}
          <Link to="/detect" className="bg-white rounded-2xl p-8 shadow-soft hover:-translate-y-1 transition duration-300 border border-gray-100 group">
            <div className="w-14 h-14 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <Activity className="w-7 h-7" />
            </div>
            <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-2 block">Service 03</span>
            <h2 className="text-xl font-bold text-gray-900 mb-3">FunctionalDetect</h2>
            <p className="text-gray-600 mb-6 line-clamp-3">Image-based early detection system for common conditions directly from phone photos using on-device AI.</p>
            <div className="flex items-center text-sm font-medium text-yellow-500">
              <span className="w-2 h-2 rounded-full bg-yellow-400 mr-2"></span> Active
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
