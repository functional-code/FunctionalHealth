import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Plus, Hash } from 'lucide-react';

function generateRoomId() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    if (i < 2) result += '-';
  }
  return result; // e.g. "ab3x-9kqz-7mnr"
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [roomInput, setRoomInput] = useState('');
  const [error, setError] = useState('');

  const handleJoin = (e) => {
    e.preventDefault();
    const id = roomInput.trim().toLowerCase();
    if (!id) {
      setError('Please enter a room ID.');
      return;
    }
    navigate(`/access/room/${id}`);
  };

  const handleCreate = () => {
    const newId = generateRoomId();
    navigate(`/access/room/${newId}`);
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex flex-col items-center justify-center">
      
      {/* Branding */}
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Functional<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-brand-primary">Access</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
          Real-time Sign Language & Speech-to-Text communication for everyone.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl animate-fade-in-up">
        
        {/* Join a Room */}
        <div className="bg-white p-8 rounded-3xl shadow-soft border border-gray-100 flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 border border-blue-100">
              <LogIn size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Join a Room</h2>
              <p className="text-sm text-gray-500">Enter an existing room ID</p>
            </div>
          </div>

          <form onSubmit={handleJoin} className="flex flex-col gap-4 mt-auto">
            <div className="relative">
              <Hash size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="e.g. ab3x-9kqz-7mnr"
                value={roomInput}
                onChange={(e) => { setRoomInput(e.target.value); setError(''); }}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:bg-white transition"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
            
            <button type="submit" className="w-full bg-brand-primary hover:bg-brand-dark text-white font-bold py-3 rounded-xl transition hover:-translate-y-0.5 shadow-sm">
              Join Room
            </button>
          </form>
        </div>

        {/* Create a Room */}
        <div className="bg-white p-8 rounded-3xl shadow-soft border border-gray-100 flex flex-col gap-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-500 border border-green-100">
              <Plus size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Create a Room</h2>
              <p className="text-sm text-gray-500">Start a new meeting instantly</p>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">
            A unique room ID will be generated for you. Share it with others so they can join your session.
          </p>

          <button
            onClick={handleCreate}
            className="w-full mt-auto bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition hover:-translate-y-0.5 shadow-sm flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Create New Room
          </button>
        </div>
        
      </div>
    </div>
  );
}
