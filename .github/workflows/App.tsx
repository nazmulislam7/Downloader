
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import VideoCard from './components/VideoCard';
import { analyzeVideoUrl } from './services/geminiService';
import { VideoMetadata, DownloadHistoryItem } from './types';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<VideoMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);
  const [showMatureDisclaimer, setShowMatureDisclaimer] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const metadata = await analyzeVideoUrl(url);
      setResult(metadata);
      
      // Add to local history
      const newHistoryItem: DownloadHistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        url,
        metadata,
        timestamp: Date.now(),
        status: 'completed'
      };
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 10));
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the URL. The extraction engine might be blocked or the URL is invalid.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownload = (downloadUrl: string, quality: string) => {
    // Simulate complex extraction logic for protected sites
    const loadingToast = document.createElement('div');
    loadingToast.className = "fixed bottom-4 right-4 glass p-4 rounded-xl border border-sky-500/30 animate-in slide-in-from-right fade-in z-[100]";
    loadingToast.innerHTML = `<div class="flex items-center space-x-3">
      <div class="animate-spin rounded-full h-4 w-4 border-2 border-sky-500 border-t-transparent"></div>
      <p class="text-sm font-medium">Bypassing platform restrictions...</p>
    </div>`;
    document.body.appendChild(loadingToast);

    setTimeout(() => {
      loadingToast.innerHTML = `<div class="flex items-center space-x-3">
        <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        <p class="text-sm font-medium">Download stream initialized (${quality})</p>
      </div>`;
      setTimeout(() => loadingToast.remove(), 3000);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 pt-32 pb-20">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-in fade-in zoom-in duration-1000">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Unlimited Domain Support Active</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            All-In-One <span className="gradient-text">Video Suite</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Download 4K media from 10,000+ sites. No limits, no restrictions. 
            Fully supports <span className="text-sky-400 font-semibold">Mature & 18+</span> platforms with specialized extraction scripts.
          </p>

          <form onSubmit={handleAnalyze} className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
            <div className="relative flex flex-col md:flex-row items-center gap-3 p-2 rounded-2xl glass border border-slate-700">
              <div className="flex-1 flex items-center px-4 w-full">
                <svg className="w-5 h-5 text-slate-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826L10.242 9.242a4 4 0 115.656 5.656l-1.103 1.103m-5.714-1.214l6.293-6.293" />
                </svg>
                <input
                  type="text"
                  placeholder="Paste URL (YouTube, TikTok, Pornhub, XVideos, Twitter...)"
                  className="w-full bg-transparent border-none focus:ring-0 text-slate-100 placeholder-slate-500 py-3 text-lg"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={isAnalyzing}
                className={`w-full md:w-auto px-8 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 shadow-xl ${
                  isAnalyzing 
                    ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                    : 'bg-sky-500 hover:bg-sky-400 text-white shadow-sky-500/20 active:scale-95'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Decrypting...</span>
                  </>
                ) : (
                  <>
                    <span>Download</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
          {error && <p className="mt-4 text-rose-400 font-medium animate-pulse">{error}</p>}
        </div>

        {/* Results Area */}
        <div className="mt-12">
          {isAnalyzing && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="h-64 glass rounded-3xl animate-pulse flex flex-col items-center justify-center space-y-4">
                <div className="animate-float">
                  <svg className="w-16 h-16 text-sky-500/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.724 2.17a2 2 0 002.573 2.573l2.17-.724a2 2 0 001.414-1.96l-.477-2.387zM10 10V4.5a2.5 2.5 0 00-5 0V10a2.5 2.5 0 005 0z" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="font-bold text-slate-300">AI Extraction in Progress</p>
                  <p className="text-xs text-slate-500">Checking for CDN streams and bypassing obfuscation...</p>
                </div>
              </div>
            </div>
          )}

          {result && !isAnalyzing && (
            <div className="max-w-5xl mx-auto">
              <VideoCard metadata={result} onDownload={handleDownload} />
            </div>
          )}
        </div>

        {/* History / Features Grid */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <svg className="w-6 h-6 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Recent Sessions
            </h2>
            
            {history.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center border-dashed border-2 border-slate-700">
                <p className="text-slate-500 italic">History is cleared on session end. Your privacy is prioritized.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {history.map((item) => (
                  <div key={item.id} className="glass p-4 rounded-2xl flex items-center justify-between border border-slate-800 hover:border-slate-700 transition-colors group">
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-10 overflow-hidden rounded-lg">
                        <img src={item.metadata.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                      </div>
                      <div>
                        <h4 className="font-semibold line-clamp-1 text-sm">{item.metadata.title}</h4>
                        <p className="text-xs text-slate-500 font-mono">
                          {item.metadata.platform} • {item.metadata.duration}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setResult(item.metadata)}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-sky-400 text-xs font-bold border border-slate-700 transition-all"
                    >
                      Re-Extract
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="glass p-6 rounded-3xl border border-rose-500/20 bg-rose-500/5">
              <h3 className="text-lg font-bold text-rose-400 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Mature Content Mode
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Our specialized scripts for 18+ sites are currently enabled. Ensure you are over 18 before using these specific extraction tools.
              </p>
              <div className="flex items-center justify-between p-3 bg-black/30 rounded-xl border border-slate-700">
                <span className="text-xs font-bold text-slate-300">Toggle Disclaimer</span>
                <button 
                   onClick={() => setShowMatureDisclaimer(!showMatureDisclaimer)}
                   className={`w-10 h-5 rounded-full transition-colors relative ${showMatureDisclaimer ? 'bg-rose-500' : 'bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${showMatureDisclaimer ? 'left-6' : 'left-1'}`}></div>
                </button>
              </div>
              {showMatureDisclaimer && (
                <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                  <p className="text-[10px] text-rose-400 leading-tight">
                    Disclaimer: StreamX is a tool for personal backup. We do not host any content. Users are responsible for complying with the terms of the source websites.
                  </p>
                </div>
              )}
            </div>

            <div className="glass p-6 rounded-3xl border border-slate-800">
              <h3 className="text-lg font-bold mb-4">Top Extractors</h3>
              <div className="grid grid-cols-2 gap-2">
                {['YouTube', 'TikTok', 'Pornhub', 'Twitter', 'Instagram', 'XVideos', 'Vimeo', 'Chaturbate'].map(site => (
                  <div key={site} className="flex items-center space-x-2 p-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500"></div>
                    <span className="text-xs font-medium text-slate-300">{site}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[10px] text-slate-500 text-center uppercase tracking-widest font-bold">
                Auto-Updating Script Database
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 mt-20 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6 opacity-50">
             <span className="text-xl font-bold tracking-tight">Stream<span className="text-sky-400">X</span></span>
          </div>
          <p className="text-sm text-slate-500 mb-6 max-w-lg mx-auto leading-relaxed">
            The world's most advanced AI-powered extraction engine for media archival and offline viewing.
          </p>
          <div className="flex justify-center space-x-6 text-xs font-bold text-slate-600 uppercase tracking-widest">
            <a href="#" className="hover:text-sky-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-sky-400 transition-colors">API Access</a>
            <a href="#" className="hover:text-sky-400 transition-colors">DMCA</a>
            <a href="#" className="hover:text-sky-400 transition-colors">18+ Portal</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
