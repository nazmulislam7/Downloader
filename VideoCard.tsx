
import React from 'react';
import { VideoMetadata } from '../types';

interface VideoCardProps {
  metadata: VideoMetadata;
  onDownload: (url: string, quality: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ metadata, onDownload }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-video lg:aspect-auto">
          <img 
            src={metadata.thumbnail} 
            alt={metadata.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <div>
              <span className="px-2 py-1 text-xs font-bold bg-sky-500 rounded text-white uppercase tracking-wider">
                {metadata.platform}
              </span>
              <p className="mt-1 text-sm font-medium text-white/80">{metadata.author}</p>
            </div>
            <span className="px-2 py-1 text-xs font-mono bg-black/60 rounded text-white backdrop-blur-sm">
              {metadata.duration}
            </span>
          </div>
        </div>

        <div className="p-6 lg:p-8 flex flex-col">
          <h2 className="text-2xl font-bold leading-tight mb-4">{metadata.title}</h2>
          
          <div className="flex-1 space-y-3">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Available Formats</h3>
            <div className="space-y-2">
              {metadata.formats.map((format, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/50 transition-all group">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-slate-700/50 text-sky-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-100">{format.quality} ({format.resolution})</p>
                      <p className="text-xs text-slate-400">{format.ext.toUpperCase()} • {format.size}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => onDownload(format.url, format.quality)}
                    className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-bold transition-all shadow-lg shadow-sky-500/20 active:scale-95"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <p className="mt-6 text-xs text-slate-500 text-center italic">
            By downloading, you agree to our Terms of Service. StreamX respects content creators' rights.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
