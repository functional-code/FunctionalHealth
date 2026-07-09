import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, MessageCircle, Heart, Zap, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-brand-surface overflow-hidden relative">
      <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}></div>
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary/20 blur-[100px] rounded-full mix-blend-multiply"></div>
          <div className="absolute top-40 -left-40 w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full mix-blend-multiply"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm mb-6 border border-brand-primary/20">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
              Welcome to the Future of Healthcare
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
              AI-Powered <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-purple-500">
                Accessible Health
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              FunctionalCare unifies diagnostic tools, real-time ASL translation, and mental health support into one seamless, privacy-first platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/login" className="bg-brand-primary hover:bg-brand-dark text-white font-bold py-4 px-8 rounded-full shadow-lg transition hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/dashboard" className="bg-white hover:bg-gray-50 text-gray-800 font-bold py-4 px-8 rounded-full shadow-sm border border-gray-200 transition hover:-translate-y-1 text-lg flex items-center justify-center text-center">
                View Dashboard
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500"/> No credit card required</span>
              <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-green-500"/> HIPPA Compliant</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* We will swap this with the generated image once ready */}
            <div className="w-full aspect-square md:aspect-[4/3] bg-gradient-to-br from-brand-primary/10 to-purple-500/10 rounded-[40px] border border-white shadow-2xl relative overflow-hidden flex items-center justify-center group">
              <img src="https://images.unsplash.com/photo-1576091160550-2173ff3a52ed?auto=format&fit=crop&w=1200&q=80" alt="Platform Dashboard" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }} />
              <div className="absolute inset-0 hidden flex-col items-center justify-center text-brand-primary">
                 <Activity size={64} className="mb-4 opacity-50" />
                 <p className="font-bold opacity-50">Illustration Placeholder</p>
              </div>
            </div>
            
            {/* Floating UI Elements for depth */}
            <div className="absolute -left-8 top-12 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Diagnosis</p>
                <p className="text-sm font-bold text-gray-900">Low Risk Found</p>
              </div>
            </div>

            <div className="absolute -right-4 bottom-12 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase">ASL Translator</p>
                <p className="text-sm font-bold text-gray-900">Live Translation Active</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners/Social Proof */}
      <section className="border-y border-gray-100 bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Trusted by innovative healthcare providers</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale">
             {/* Fake logos */}
             <div className="flex items-center gap-2 font-bold text-xl"><Activity /> HealthCore</div>
             <div className="flex items-center gap-2 font-bold text-xl"><Heart /> CarePlus</div>
             <div className="flex items-center gap-2 font-bold text-xl"><Zap /> NovaMed</div>
             <div className="flex items-center gap-2 font-bold text-xl"><ShieldCheck /> SecureLife</div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Everything you need to provide inclusive care.</h2>
          <p className="text-lg text-gray-600">Our suite of AI tools is designed to break down barriers in healthcare, providing instant diagnostics and real-time accessibility solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group flex flex-col overflow-hidden">
            <div className="w-full h-48 bg-gray-100 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80" alt="FunctionalDetect" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 pt-6 flex-1 flex flex-col relative">
              <div className="absolute -top-10 left-8 w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-md border-4 border-white group-hover:scale-110 transition-transform">
                <Activity size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-2">FunctionalDetect</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                Upload images for instant AI-driven preliminary diagnostics. Identify skin conditions, eye abnormalities, and more with high accuracy using our on-device models.
              </p>
              <Link to="/detect" className="text-brand-primary font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto">Try it now <ArrowRight size={16} /></Link>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group flex flex-col overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 z-0">
               <MessageCircle size={150} />
            </div>
            <div className="w-full h-48 bg-gray-100 overflow-hidden relative z-10">
              <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80" alt="FunctionalAccess" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 pt-6 flex-1 flex flex-col relative z-10">
              <div className="absolute -top-10 left-8 w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-md border-4 border-white group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-2">FunctionalAccess</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                Host secure video rooms with real-time American Sign Language (ASL) translation and speech-to-text live captioning. Break down communication barriers instantly.
              </p>
              <Link to="/access" className="text-purple-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto">Start a room <ArrowRight size={16} /></Link>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 group flex flex-col overflow-hidden">
            <div className="w-full h-48 bg-gray-100 overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80" alt="AI Therapist" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 pt-6 flex-1 flex flex-col relative">
              <div className="absolute -top-10 left-8 w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center shadow-md border-4 border-white group-hover:scale-110 transition-transform">
                <Heart size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-2">AI Therapist</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-1">
                A compassionate, non-judgmental AI chatbot for mental health support. Features built-in breathing exercises and context-aware therapeutic responses.
              </p>
              <Link to="/chatbot" className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto">Chat now <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works (Split Section) */}
      <section className="bg-white border-y border-gray-100">
        <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Privacy first, by design.</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We understand that healthcare data is incredibly sensitive. That's why our AI models run locally on your device whenever possible, ensuring your data never leaves your browser.
            </p>
            
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-brand-surface border border-gray-100 flex items-center justify-center text-brand-primary">
                  <Lock size={20} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">End-to-end Encryption</h4>
                  <p className="text-gray-600">All FunctionalAccess video rooms are encrypted. Your video and audio streams are completely secure.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full bg-brand-surface border border-gray-100 flex items-center justify-center text-brand-primary">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">No Data Retention</h4>
                  <p className="text-gray-600">Images uploaded to FunctionalDetect are analyzed in memory and immediately discarded.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-50 rounded-[40px] p-8 md:p-12 relative overflow-hidden border border-gray-100">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl"></div>
             
             {/* Abstract UI representation of privacy */}
             <div className="bg-white rounded-2xl shadow-xl p-6 relative z-10 border border-gray-100 max-w-sm mx-auto">
               <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <Lock size={16} className="text-green-500" />
               </div>
               <div className="space-y-4">
                 <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                 <div className="h-4 bg-gray-100 rounded w-full"></div>
                 <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                 <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-100 flex items-center gap-3 text-green-700 font-bold text-sm">
                   <ShieldCheck size={24} className="text-green-500" /> Connection Secure
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-gray-900 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/30 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px]"></div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">Ready to transform your care?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto relative z-10">Join thousands of healthcare professionals and individuals using FunctionalCare to break down barriers today.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
             <Link to="/login" className="bg-brand-primary hover:bg-brand-light text-white font-bold py-4 px-10 rounded-full text-lg transition shadow-lg hover:shadow-brand-primary/30 hover:-translate-y-1">
               Create Free Account
             </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
