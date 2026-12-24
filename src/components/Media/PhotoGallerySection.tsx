import React, { useState } from 'react';
import { useNews } from '../../context/NewsContext';
import { PhotoStory } from '../../types';
import { Camera, X, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';

export const PhotoGallerySection: React.FC = () => {
  const { photos } = useNews();
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const currentPhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;

  return (
    <section id="photo-gallery-section" className="my-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-5 border-b-2 border-amber-600">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-600 text-white">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
              ছবিতে সখিপুর ও বাংলাদেশ
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              ফটোগ্রাফারদের ক্যামেরায় বিশেষ মুহূর্ত
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            onClick={() => setActivePhotoIndex(index)}
            className="group cursor-pointer relative h-56 rounded-xl overflow-hidden bg-stone-900 shadow-sm hover:shadow-md transition-all"
          >
            <img
              src={photo.imageUrl}
              alt={photo.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover news-img-hover group-hover:scale-105 transition-transform duration-500 brightness-95"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent"></div>

            <div className="absolute bottom-0 inset-x-0 p-3 text-white">
              <h3 className="text-xs sm:text-sm font-bold font-serif-bn line-clamp-2 mb-1 group-hover:text-amber-300 transition-colors leading-snug">
                {photo.title}
              </h3>
              <div className="flex items-center justify-between text-[10px] text-stone-300 pt-1 border-t border-white/20">
                <span className="truncate">{photo.photographer}</span>
                {photo.location && (
                  <span className="flex items-center gap-0.5 text-amber-300">
                    <MapPin className="w-2.5 h-2.5" />
                    {photo.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {currentPhoto && activePhotoIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-stone-950 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl flex flex-col">
            {/* Top Bar */}
            <div className="flex items-center justify-between p-3.5 border-b border-stone-800 text-white">
              <span className="text-xs font-medium text-stone-400">
                ছবি {activePhotoIndex + 1} / {photos.length}
              </span>
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo Container */}
            <div className="relative flex items-center justify-center bg-black min-h-[300px] max-h-[70vh] overflow-hidden">
              <img
                src={currentPhoto.imageUrl}
                alt={currentPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto max-w-full object-contain mx-auto"
              />

              {/* Prev / Next Nav */}
              <button
                onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % photos.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Photo Caption & Info */}
            <div className="p-4 bg-stone-900 text-white">
              <h4 className="text-base font-bold font-serif-bn text-amber-400 mb-1">
                {currentPhoto.title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 mb-2">
                {currentPhoto.caption}
              </p>
              <div className="flex items-center gap-4 text-xs text-stone-400">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-stone-500" />
                  ছবি: {currentPhoto.photographer}
                </span>
                {currentPhoto.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    {currentPhoto.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
