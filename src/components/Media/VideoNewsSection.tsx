import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { VideoNews } from '../../types';
import { toBengaliNumber } from '../../utils/bengaliUtils';
import { Play, Video, X, Eye } from 'lucide-react';

export const VideoNewsSection: React.FC = () => {
  const { videos } = useNews();
  const [selectedVideo, setSelectedVideo] = useState<VideoNews | null>(null);

  if (videos.length === 0) return null;

  return (
    <section id="video-news-section" className="my-8 p-5 md:p-6 rounded-2xl bg-stone-900 text-white shadow-lg border border-stone-800">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-stone-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-red-700 text-white">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-serif-bn text-white">
              ভিডিও সংবাদ ও বিশেষ প্রতিবেদন
            </h2>
            <p className="text-xs text-stone-400">
              সখিপুর ও দেশ-বিদেশের চিত্র প্রতিবেদন
            </p>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((vid) => (
          <div
            key={vid.id}
            onClick={() => setSelectedVideo(vid)}
            className="group cursor-pointer bg-stone-800/80 rounded-xl overflow-hidden border border-stone-700/60 hover:border-red-600 transition-all hover:scale-[1.02]"
          >
            {/* Thumbnail with Play Icon */}
            <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-950">
              <img
                src={vid.thumbnailUrl || `https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600`}
                alt={vid.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                <div className="w-12 h-12 rounded-full bg-red-700 group-hover:bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>

              {vid.duration && (
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  {vid.duration}
                </span>
              )}
            </div>

            <div className="p-3.5">
              <span className="text-[10px] font-semibold text-red-400 uppercase tracking-wider block mb-1">
                {vid.category || 'ভিডিও'}
              </span>
              <h3 className="text-xs sm:text-sm font-bold font-serif-bn text-stone-100 group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                {vid.title}
              </h3>
              {vid.views && (
                <div className="flex items-center gap-1 mt-2 text-[10px] text-stone-400">
                  <Eye className="w-3 h-3" />
                  <span>{toBengaliNumber(vid.views)} বার দেখা হয়েছে</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
            <div className="flex items-center justify-between p-3.5 border-b border-stone-800">
              <h4 className="text-sm font-bold font-serif-bn text-stone-200 line-clamp-1">
                {selectedVideo.title}
              </h4>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-1 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
