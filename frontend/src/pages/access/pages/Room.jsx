import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Video, Mic, MessageSquare, Hand, PhoneOff, Settings, MicOff, VideoOff, User, Users, Globe, X } from 'lucide-react';
import SpeechToText from '../components/SpeechToText';
import SignLanguageTranslator from '../components/SignLanguageTranslator';
import { useRoomSocket } from '../hooks/useRoomSocket';

export default function Room() {
  const navigate = useNavigate();
  const { id: roomId } = useParams();

  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [isSignLanguageOn, setIsSignLanguageOn] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  // "transcript" | "participants"
  const [sidebarTab, setSidebarTab] = useState('transcript');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const [localTranscripts, setLocalTranscripts] = useState([]);
  const [interimText, setInterimText] = useState('');

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Translation Preferences
  const [isLiveTranslationOn, setIsLiveTranslationOn] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState('es');
  const translationPrefsRef = useRef({ isLiveTranslationOn, targetLanguage });

  useEffect(() => {
    translationPrefsRef.current = { isLiveTranslationOn, targetLanguage };
  }, [isLiveTranslationOn, targetLanguage]);

  // Room connectivity
  const { participants, remoteTranscripts, sendTranscript, connected, displayName, rename } = useRoomSocket(roomId, translationPrefsRef);

  // Merge and sort local + remote transcripts by id (timestamp-based)
  const allTranscripts = [...localTranscripts, ...remoteTranscripts].sort((a, b) => a.id - b.id);

  // Initialize Media Devices
  useEffect(() => {
    const startMedia = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error('Error accessing media devices.', err);
      }
    };
    startMedia();
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    };
  }, []);

  // Toggle Tracks
  useEffect(() => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach(track => { track.enabled = isMicOn; });
      streamRef.current.getVideoTracks().forEach(track => { track.enabled = isCamOn; });
    }
  }, [isMicOn, isCamOn]);

  // Auto-scroll transcript
  useEffect(() => {
    if (chatBottomRef.current) chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [allTranscripts, interimText]);

  const handleSpeechResult = (finalText, interim) => {
    if (finalText) {
      const entry = { id: Date.now(), text: finalText, kind: 'speech', sender: displayName, local: true };
      
      if (translationPrefsRef.current?.isLiveTranslationOn && translationPrefsRef.current?.targetLanguage) {
        entry.translatedText = `${finalText} (Translating...)`;
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        fetch(`${apiUrl}/api/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: finalText, target_lang: translationPrefsRef.current.targetLanguage })
        }).then(res => res.json()).then(result => {
          setLocalTranscripts(prev => prev.map(t => t.id === entry.id ? { ...t, translatedText: result.translatedText } : t));
        }).catch(console.error);
      }

      setLocalTranscripts(prev => [...prev, entry]);
      setInterimText('');
      sendTranscript(finalText, 'speech', null);
    } else {
      setInterimText(interim);
    }
  };

  const handleSignTranslation = (text, confidence) => {
    if (text) {
      const entry = { id: Date.now(), text, kind: 'sign', sender: displayName, confidence, local: true };

      if (translationPrefsRef.current?.isLiveTranslationOn && translationPrefsRef.current?.targetLanguage) {
        entry.translatedText = `${text} (Translating...)`;
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        fetch(`${apiUrl}/api/translate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, target_lang: translationPrefsRef.current.targetLanguage })
        }).then(res => res.json()).then(result => {
          setLocalTranscripts(prev => prev.map(t => t.id === entry.id ? { ...t, translatedText: result.translatedText } : t));
        }).catch(console.error);
      }

      setLocalTranscripts(prev => [...prev, entry]);
      sendTranscript(text, 'sign', confidence);
    }
  };

  const lastVisible = allTranscripts[allTranscripts.length - 1];

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col bg-gray-50 overflow-hidden pt-4">

      {/* Hidden Logic Components */}
      <SpeechToText isMicOn={isMicOn} onTranscriptUpdate={handleSpeechResult} />
      <SignLanguageTranslator isActive={isSignLanguageOn && isCamOn} videoRef={videoRef} onTranslationUpdate={handleSignTranslation} />

      {/* Top Header */}
      <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm border-b border-gray-200 z-10 shrink-0">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          Room: <span className="text-brand-primary font-mono bg-brand-surface px-2 py-1 rounded-md">{roomId}</span>
        </h2>
        <div className="flex items-center gap-6">
          <span className="text-sm text-gray-500">
            You: <strong className="text-gray-800">{displayName}</strong>
          </span>
          <span className={`text-sm flex items-center gap-2 font-medium ${connected ? 'text-green-600' : 'text-red-500'}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
            {connected ? 'Connected' : 'Reconnecting…'}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden p-4 gap-4">

        {/* Video Stage */}
        <div className="flex-1 flex flex-col min-w-0 bg-black rounded-3xl overflow-hidden relative shadow-lg border border-gray-800">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover -scale-x-100 transition-opacity duration-300 ${isCamOn ? 'opacity-100' : 'opacity-0'}`}
          />
          {!isCamOn && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 shadow-inner">
                <User size={48} className="text-gray-500" />
              </div>
            </div>
          )}
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl flex items-center gap-3 border border-white/10 shadow-lg text-white">
            <span className="font-medium text-sm">{displayName} (You)</span>
            {!isMicOn && <MicOff size={16} className="text-red-400" />}
          </div>

          {/* Subtitle Overlay */}
          {(interimText || lastVisible?.text) && (
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl text-center max-w-[80%] border border-white/10 shadow-xl transition-all">
              <p className="text-lg md:text-xl text-white font-medium drop-shadow-md">
                {interimText ? interimText : lastVisible?.text}
              </p>
              {lastVisible?.kind === 'sign' && (
                <span className="text-xs text-brand-primary mt-1 font-bold tracking-wider uppercase flex justify-center">ASL Translated</span>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        {isSidebarOpen && (
          <div className="w-80 md:w-96 bg-white rounded-3xl shadow-soft border border-gray-200 flex flex-col overflow-hidden shrink-0">

            {/* Tab Bar */}
            <div className="flex border-b border-gray-100 bg-gray-50">
              {[
                { key: 'transcript', label: 'Transcript', icon: <MessageSquare size={16} /> },
                { key: 'translation', label: 'Translation', icon: <Globe size={16} /> },
                { key: 'participants', label: `People (${participants.length})`, icon: <Users size={16} /> },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setSidebarTab(tab.key)}
                  className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border-b-2 ${
                    sidebarTab === tab.key 
                      ? 'border-brand-primary text-brand-primary bg-white' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Transcript / Translation Tabs */}
            {(sidebarTab === 'transcript' || sidebarTab === 'translation') && (
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
                {allTranscripts.length === 0 && (
                  <div className="text-center text-gray-400 mt-10 px-4">
                    <MessageSquare size={32} className="mx-auto mb-3 opacity-20" />
                    <p className="text-sm">Transcripts will appear here once someone speaks or uses sign language.</p>
                  </div>
                )}
                {allTranscripts.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-2xl border ${
                      msg.local 
                        ? 'bg-blue-50 border-blue-100 rounded-tr-sm self-end max-w-[90%]' 
                        : 'bg-gray-50 border-gray-100 rounded-tl-sm self-start max-w-[90%]'
                    } ${msg.kind === 'sign' ? 'ring-1 ring-brand-primary/30 bg-brand-surface' : ''}`}
                  >
                    <div className="flex justify-between items-center mb-1.5 gap-4">
                      <span className={`font-bold text-xs ${msg.local ? 'text-brand-primary' : 'text-gray-500'}`}>
                        {msg.sender} {msg.kind === 'sign' && '✋'} {msg.local && '(You)'}
                      </span>
                      {msg.confidence && (
                        <span className="text-[10px] font-mono text-gray-400 bg-white px-1.5 py-0.5 rounded shadow-sm border border-gray-100">
                          {Math.round(msg.confidence * 100)}%
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-800 leading-relaxed font-medium">
                      {sidebarTab === 'translation' ? (msg.translatedText || msg.text) : msg.text}
                    </p>
                  </div>
                ))}
                {interimText && (
                  <div className="p-3 opacity-50 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    <p className="text-sm italic text-gray-500 ml-2">{interimText}</p>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>
            )}

            {/* Participants Tab */}
            {sidebarTab === 'participants' && (
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
                {participants.length === 0 && (
                  <p className="text-gray-400 text-sm text-center mt-10">
                    Connecting to room…
                  </p>
                )}
                {participants.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-purple-600 flex items-center justify-center font-bold text-white shadow-sm shrink-0">
                      {p.name[0]?.toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-gray-800 truncate">
                        {p.name}
                        {p.name === displayName && <span className="text-gray-400 font-normal ml-1">(You)</span>}
                      </p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 shadow-sm border-2 border-white" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="bg-white p-4 flex justify-center items-center gap-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] border-t border-gray-200 z-10 shrink-0">
        
        <button 
          className={`w-12 h-12 rounded-full flex items-center justify-center transition shadow-sm ${isMicOn ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-red-500 hover:bg-red-600 text-white'}`} 
          onClick={() => setIsMicOn(!isMicOn)} 
          title="Toggle Mic"
        >
          {isMicOn ? <Mic size={22} /> : <MicOff size={22} />}
        </button>

        <button 
          className={`w-12 h-12 rounded-full flex items-center justify-center transition shadow-sm ${isCamOn ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-red-500 hover:bg-red-600 text-white'}`} 
          onClick={() => setIsCamOn(!isCamOn)} 
          title="Toggle Camera"
        >
          {isCamOn ? <Video size={22} /> : <VideoOff size={22} />}
        </button>

        <div className="w-px h-8 bg-gray-200 mx-2" />

        <button
          className={`px-6 h-12 rounded-full flex items-center font-bold transition shadow-sm ${isSignLanguageOn ? 'bg-brand-primary hover:bg-brand-dark text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
          onClick={() => setIsSignLanguageOn(!isSignLanguageOn)}
        >
          <Hand size={20} className="mr-2" />
          {isSignLanguageOn ? 'ASL Active' : 'Enable ASL'}
        </button>

        <button
          className={`w-12 h-12 rounded-full flex items-center justify-center transition shadow-sm ${isSidebarOpen ? 'bg-brand-surface text-brand-primary border border-brand-primary/20' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          title="Toggle Sidebar"
        >
          <MessageSquare size={22} />
        </button>

        <div className="w-px h-8 bg-gray-200 mx-2" />

        <div className="relative">
          <button
            className={`w-12 h-12 rounded-full flex items-center justify-center transition shadow-sm ${isSettingsOpen ? 'bg-gray-200 text-gray-900' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
            title="Settings"
            onClick={() => { setNameInput(displayName); setIsSettingsOpen(o => !o); }}
          >
            <Settings size={22} />
          </button>

          {/* Settings popover */}
          {isSettingsOpen && (
            <div className="absolute bottom-full right-0 mb-4 bg-white border border-gray-100 rounded-3xl p-6 z-50 shadow-2xl w-80">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 text-lg">Room Settings</h3>
                <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-gray-700 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition">
                  <X size={16} />
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Display Name</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { rename(nameInput); setIsSettingsOpen(false); } }}
                  maxLength={30}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary transition"
                  autoFocus
                />
                <button
                  className="w-full mt-3 bg-brand-primary hover:bg-brand-dark text-white font-bold py-3 rounded-xl transition"
                  onClick={() => { rename(nameInput); setIsSettingsOpen(false); }}
                >
                  Save Name
                </button>
              </div>
              
              <div className="border-t border-gray-100 pt-6">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Live Translation</label>
                <div className="flex items-center justify-between mb-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="text-sm font-medium text-gray-700">Enable Translation</span>
                  <input 
                    type="checkbox" 
                    checked={isLiveTranslationOn} 
                    onChange={(e) => setIsLiveTranslationOn(e.target.checked)}
                    className="w-5 h-5 accent-brand-primary rounded cursor-pointer"
                  />
                </div>
                
                {isLiveTranslationOn && (
                  <div className="animate-fade-in-up">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Target Language</label>
                    <select 
                      value={targetLanguage}
                      onChange={(e) => setTargetLanguage(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary transition font-medium appearance-none"
                    >
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh-CN">Chinese</option>
                      <option value="hi">Hindi</option>
                      <option value="ar">Arabic</option>
                      <option value="ru">Russian</option>
                      <option value="pt">Portuguese</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <button
          className="ml-2 bg-red-500 hover:bg-red-600 text-white font-bold px-6 h-12 rounded-full flex items-center gap-2 transition shadow-soft"
          onClick={() => {
            if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
            navigate('/access');
          }}
        >
          <PhoneOff size={20} /> Leave
        </button>
      </div>
    </div>
  );
}
