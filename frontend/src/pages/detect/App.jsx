import React, { useState, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import AnalysisWorkspace from './components/AnalysisWorkspace';
import SettingsModal from './components/SettingsModal';
import { analyzeImage } from './services/detection';
import { Sparkles } from 'lucide-react';

function App() {
  const [imageFile, setImageFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    // Load API key from .env first (preferred), then session storage
    const envKey = import.meta.env.VITE_GEMINI_API_KEY;
    const storedKey = sessionStorage.getItem('geminiApiKey');

    if (envKey && envKey !== 'your_gemini_api_key_here') {
      setApiKey(envKey);
    } else if (storedKey) {
      setApiKey(storedKey);
    }
    // Do NOT auto-open the modal — user can open it manually via header if needed
  }, []);

  const handleSaveSettings = (key) => {
    setApiKey(key);
    sessionStorage.setItem('geminiApiKey', key);
    setIsSettingsOpen(false);
  };

  const handleImageSelect = (file) => {
    setImageFile(file);
    setAnalysisResult(null); // Clear previous results
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setAnalysisResult(null);
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;
    
    if (!apiKey) {
      setIsSettingsOpen(true);
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeImage(imageFile, apiKey);
      setAnalysisResult(result);
    } catch (error) {
      setAnalysisResult({ error: error.message + " - If this is an API key error, please click 'API Settings' in the top right and update your key." });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gray-50 flex flex-col pt-10 relative">
      <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1628595351029-c2bf17511435?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}></div>
      
      {/* Top Control Bar for Settings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-end mb-4 relative z-10">
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-primary transition bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100"
        >
          <Sparkles size={16} /> API Settings
        </button>
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 relative z-10">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Functional<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-brand-primary">Detect</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Image-based early detection system for common conditions — directly from photos using on-device AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Upload */}
          <div className="flex flex-col gap-4">
            <ImageUploader 
              imageFile={imageFile} 
              onImageSelect={handleImageSelect}
              onRemove={handleRemoveImage}
            />
            
            <button 
              className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition shadow-soft ${
                !imageFile || isAnalyzing 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-brand-primary text-white hover:bg-brand-dark hover:-translate-y-1"
              }`}
              onClick={handleAnalyze} 
              disabled={!imageFile || isAnalyzing}
            >
              <Sparkles size={24} />
              {isAnalyzing ? "Analyzing Image..." : "Analyze Image"}
            </button>
          </div>

          {/* Right Column: Results */}
          <div className="flex flex-col h-full min-h-[400px]">
            <AnalysisWorkspace 
              isAnalyzing={isAnalyzing} 
              analysisResult={analysisResult} 
            />
          </div>

        </div>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        apiKey={apiKey}
        onSave={handleSaveSettings}
      />
    </div>
  );
}

export default App;
