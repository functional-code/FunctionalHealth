import React, { useState } from 'react';
import { X, Key } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose, apiKey, onSave }) {
  const [keyInput, setKeyInput] = useState(apiKey || '');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(keyInput);
  };

  return (
    <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl border border-gray-100" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Key size={20} className="text-brand-primary" /> API Settings
          </h3>
          <button className="text-gray-400 hover:text-gray-800 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="apiKey" className="block text-sm font-bold text-gray-700 mb-2">Google Gemini API Key</label>
            <input
              id="apiKey"
              type="password"
              className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition"
              placeholder="AIzaSy..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              required
            />
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Your key is stored locally in your browser session and is not sent anywhere except directly to Google's API.
            </p>
          </div>
          
          <button type="submit" className="w-full bg-brand-primary hover:bg-brand-dark text-white font-bold py-3 px-4 rounded-xl shadow-soft transition hover:-translate-y-0.5">
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}
