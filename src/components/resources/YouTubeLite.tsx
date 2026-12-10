import React, { useState } from 'react';
import { Play, Video } from 'lucide-react';

interface YouTubeLiteProps {
  youtubeId?: string;
  title: string;
}

export const YouTubeLite: React.FC<YouTubeLiteProps> = ({ youtubeId, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!youtubeId) {
    return (
      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 border border-slate-800 flex flex-col items-center justify-center text-center px-6">
        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4">
          <Video className="w-7 h-7 text-blue-200" aria-hidden="true" />
        </div>
        <p className="text-base font-bold text-white mb-1">Video coming soon</p>
        <p className="text-sm text-blue-100 max-w-md">
          This walkthrough is scheduled for recording. Review the chapters and transcript summary below in the meantime.
        </p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-sm relative">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      ) : (
        <div className="relative w-full h-full">
          <img
            src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play video"
              onClick={() => setIsPlaying(true)}
              className="min-w-[64px] min-h-[64px] w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <Play className="w-7 h-7 fill-white ml-1" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
