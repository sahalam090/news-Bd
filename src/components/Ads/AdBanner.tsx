import React from 'react';
import { useNews } from '../../context/NewsContext';
import { AdConfiguration } from '../../types';
import { AdsterraCodeSlot } from './AdsterraCodeSlot';

interface AdBannerProps {
  placement: AdConfiguration['placement'];
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({ placement, className = '' }) => {
  const { ads, adsterraScripts, updateAdConfig, showAdminPanel } = useNews();

  // Never display ads inside the Admin Panel
  if (showAdminPanel) return null;

  const ad = ads.find((a) => a.placement === placement && a.isActive);

  // Check if a dedicated Adsterra banner/native code is active for this placement
  if (placement === 'header_top') {
    const has728 = adsterraScripts.banner728x90Enabled && adsterraScripts.banner728x90Code.trim();
    const has320 = adsterraScripts.banner320x50Enabled && adsterraScripts.banner320x50Code.trim();
    if (has728 || has320) {
      return (
        <>
          {has728 && (
            <AdsterraCodeSlot
              code={adsterraScripts.banner728x90Code}
              className={`hidden md:flex ${className}`}
            />
          )}
          {has320 && (
            <AdsterraCodeSlot
              code={adsterraScripts.banner320x50Code}
              className={`flex md:hidden ${className}`}
            />
          )}
          {!has320 && has728 && (
            <AdsterraCodeSlot
              code={adsterraScripts.banner728x90Code}
              className={`flex md:hidden ${className}`}
            />
          )}
        </>
      );
    }
  }

  if (placement === 'in_article') {
    const hasNative = adsterraScripts.nativeBannerEnabled && adsterraScripts.nativeBannerCode.trim();
    const has468 = adsterraScripts.banner468x60Enabled && adsterraScripts.banner468x60Code.trim();
    if (hasNative || has468) {
      return (
        <div className={className}>
          {hasNative && <AdsterraCodeSlot code={adsterraScripts.nativeBannerCode} />}
          {has468 && <AdsterraCodeSlot code={adsterraScripts.banner468x60Code} />}
        </div>
      );
    }
  }

  if (placement === 'sidebar_square') {
    const has300 = adsterraScripts.banner300x250Enabled && adsterraScripts.banner300x250Code.trim();
    if (has300) {
      return (
        <AdsterraCodeSlot
          code={adsterraScripts.banner300x250Code}
          className={className}
        />
      );
    }
  }

  if (placement === 'footer_banner') {
    const has728 = adsterraScripts.banner728x90Enabled && adsterraScripts.banner728x90Code.trim();
    const has320 = adsterraScripts.banner320x50Enabled && adsterraScripts.banner320x50Code.trim();
    if (has320 || has728) {
      return (
        <>
          {has728 && (
            <AdsterraCodeSlot
              code={adsterraScripts.banner728x90Code}
              className={`hidden md:flex ${className}`}
            />
          )}
          {has320 && (
            <AdsterraCodeSlot
              code={adsterraScripts.banner320x50Code}
              className={`flex md:hidden ${className}`}
            />
          )}
        </>
      );
    }
  }

  if (!ad) return null;

  if ((ad.type === 'html_code' || ad.type === 'adsterra_banner') && ad.customHtml?.trim()) {
    return <AdsterraCodeSlot code={ad.customHtml} className={className} />;
  }

  const handleAdClick = () => {
    updateAdConfig(ad.id, { clicks: ad.clicks + 1 });
  };

  return (
    <div
      id={`ad-zone-${placement}`}
      className={`my-4 flex flex-col items-center justify-center overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800/60 p-2 text-center text-xs text-stone-400 border border-stone-200 dark:border-stone-800 transition-colors ad-zone ${className}`}
    >
      <div className="mb-1 text-[10px] tracking-wider uppercase text-stone-400 dark:text-stone-500 font-medium">
        — বিজ্ঞাপন —
      </div>

      {ad.type === 'image_link' && ad.imageUrl && (
        <a
          href={ad.targetUrl || '#'}
          target="_blank"
          rel="noopener noreferrer sponsored"
          onClick={handleAdClick}
          className="block w-full max-w-full overflow-hidden rounded-lg group"
        >
          <img
            src={ad.imageUrl}
            alt={ad.title || 'বিজ্ঞাপন'}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-28 sm:max-h-36 md:max-h-44 w-auto object-cover rounded shadow-sm group-hover:opacity-95 transition-opacity"
            loading="lazy"
          />
        </a>
      )}
    </div>
  );
};
