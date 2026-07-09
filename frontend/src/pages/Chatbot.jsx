import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, Square, Play, StopCircle, User, Bot, AlertTriangle } from 'lucide-react';

const SYSTEM_PROMPT = `You are Aurora, an empathetic, non-judgmental AI companion designed to provide emotional support and mental health assistance. 
Rules:
1. Always respond with empathy, warmth, and validation.
2. Keep your responses concise and conversational (1-3 short paragraphs).
3. Do NOT provide medical diagnoses or prescribe treatments.
4. If a user expresses severe distress, thoughts of self-harm, or suicide, YOU MUST immediately and gently recommend they reach out to professional help or a crisis line, providing contact options. Be extremely cautious and supportive.
5. You can guide users through basic grounding exercises (e.g., 5-4-3-2-1 method) if they seem anxious.`;

export default function Chatbot() {
  const [messages, setMessages] = useState([{ role: 'model', content: 'Hi there, I am Aurora. How are you feeling today?' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathePhase, setBreathePhase] = useState('Inhale');
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    let timeout;
    if (isBreathing) {
      const cycle = async () => {
        setBreathePhase('Inhale...');
        timeout = setTimeout(() => {
          setBreathePhase('Hold...');
          timeout = setTimeout(() => {
            setBreathePhase('Exhale...');
            timeout = setTimeout(() => {
              setBreathePhase('Hold...');
              timeout = setTimeout(cycle, 2000);
            }, 6000);
          }, 4000);
        }, 4000);
      };
      cycle();
    }
    return () => clearTimeout(timeout);
  }, [isBreathing]);

  const detectStress = (text) => {
    const keywords = ["die", "kill myself", "suicide", "end it all", "can't take it", "overwhelmed", "hopeless", "hurt myself", "pain", "give up"];
    return keywords.some(k => text.toLowerCase().includes(k));
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    
    if (detectStress(userText)) {
      setMessages(prev => [...prev, { role: 'system', content: 'It sounds like you are going through a really tough time. Please remember you don\'t have to face this alone. If you are in immediate danger, please call a crisis line or reach out to someone you trust.' }]);
    }

    setIsTyping(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!apiKey) {
        throw new Error('API key missing');
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: { text: SYSTEM_PROMPT } },
          contents: [{ role: "user", parts: [{ text: userText }] }],
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0]) {
        setMessages(prev => [...prev, { role: 'model', content: data.candidates[0].content.parts[0].text }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', content: 'I couldn\'t process that response.' }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', content: 'I am having trouble connecting to my servers right now.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 flex flex-col md:flex-row relative">
      <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}></div>
      
      {/* Sidebar: Breathing Exercise */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white/80 backdrop-blur-md border-r border-gray-200 p-6 flex flex-col items-center border-b md:border-b-0 relative z-10">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Grounding</h3>
        <p className="text-sm text-gray-500 text-center mb-8">Take a moment to breathe.</p>
        
        <div className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-[4000ms] ${isBreathing ? (breathePhase.includes('Inhale') ? 'scale-125 bg-brand-light/30' : breathePhase.includes('Exhale') ? 'scale-75 bg-brand-light/10' : 'bg-brand-light/20') : 'bg-gray-100'}`}>
          <div className="w-32 h-32 bg-brand-primary rounded-full flex items-center justify-center shadow-lg text-white font-bold text-xl transition-all duration-[4000ms]">
            {isBreathing ? breathePhase : 'Ready?'}
          </div>
        </div>
        
        <button 
          onClick={() => setIsBreathing(!isBreathing)}
          className="mt-12 w-full flex justify-center items-center gap-2 bg-brand-surface border border-brand-primary text-brand-primary font-medium py-3 rounded-xl hover:bg-brand-primary hover:text-white transition"
        >
          {isBreathing ? <><StopCircle size={20} /> Stop Exercise</> : <><Play size={20} /> Start Breathing</>}
        </button>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-[calc(100vh-5rem)] bg-transparent relative z-10">
        <div className="flex-1 p-6 overflow-y-auto space-y-6 pb-32">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 flex gap-4 ${msg.role === 'user' ? 'bg-brand-primary text-white ml-auto' : msg.role === 'system' ? 'bg-red-50 border border-red-200 text-red-800' : 'bg-white shadow-sm text-gray-800'}`}>
                {msg.role !== 'user' && (
                  <div className={`mt-1 flex-shrink-0 ${msg.role === 'system' ? 'text-red-500' : 'text-brand-primary'}`}>
                    {msg.role === 'system' ? <AlertTriangle size={20} /> : <Bot size={20} />}
                  </div>
                )}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white shadow-sm text-gray-800 max-w-[80%] rounded-2xl p-4 flex gap-4">
                <div className="mt-1 text-brand-primary"><Bot size={20} /></div>
                <div className="flex gap-1 items-center h-5">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50/80 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex items-end gap-2 bg-white/90 rounded-2xl p-2 shadow-soft border border-gray-200">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Share how you're feeling..."
              className="flex-1 max-h-32 p-3 bg-transparent border-none focus:ring-0 resize-none outline-none text-gray-800"
              rows={1}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-3 bg-brand-primary text-white rounded-xl hover:bg-brand-dark transition disabled:opacity-50 disabled:cursor-not-allowed mb-1 mr-1"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
