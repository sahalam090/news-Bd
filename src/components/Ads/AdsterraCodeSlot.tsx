import React, { useEffect, useRef } from 'react';
import { useNews } from '../../context/NewsContext';

interface AdsterraCodeSlotProps {
  code: string;
  label?: string;
  className?: string;
}

/**
 * Safely mounts an admin-configured Adsterra HTML/JS snippet (including paired
 * inline `atOptions` config scripts and external `invoke.js` tags), preserving
 * all script attributes and cleaning up on update or unmount.
 */
export const AdsterraCodeSlot: React.FC<AdsterraCodeSlotProps> = ({
  code,
  label = 'বিজ্ঞাপন',
  className = ''
}) => {
  const { showAdminPanel } = useNews();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    if (showAdminPanel) return;

    const trimmed = code.trim();
    if (!trimmed) return;

    try {
      const template = document.createElement('template');
      template.innerHTML = trimmed;

      const nodes = Array.from(template.content.childNodes);
      nodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === 'SCRIPT') {
          const oldScript = node as HTMLScriptElement;
          const newScript = document.createElement('script');
          Array.from(oldScript.attributes).forEach((attr) => {
            newScript.setAttribute(attr.name, attr.value);
          });
          if (!oldScript.src) {
            newScript.textContent = oldScript.textContent || '';
          }
          container.appendChild(newScript);
        } else {
          container.appendChild(node.cloneNode(true));
        }
      });
    } catch (err) {
      console.warn('Adsterra slot render note:', err);
    }

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [code, showAdminPanel]);

  if (showAdminPanel || !code.trim()) return null;

  return (
    <div
      className={`my-4 flex flex-col items-center justify-center overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800/60 p-2 text-center text-xs text-stone-400 border border-stone-200 dark:border-stone-800 transition-colors ad-zone ${className}`}
    >
      <div className="mb-1 text-[10px] tracking-wider uppercase text-stone-400 dark:text-stone-500 font-medium">
        — {label} —
      </div>
      <div
        ref={containerRef}
        className="w-full flex flex-col items-center justify-center overflow-x-auto"
      />
    </div>
  );
};
