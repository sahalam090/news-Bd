import React, { useEffect } from 'react';
import { useNews } from '../../context/NewsContext';

const injectAdsterraScripts = (role: string, rawCode: string): HTMLScriptElement[] => {
  const injected: HTMLScriptElement[] = [];
  const trimmed = rawCode.trim();
  if (!trimmed) return injected;

  try {
    const template = document.createElement('template');
    template.innerHTML = trimmed;
    const scripts = template.content.querySelectorAll('script');
    scripts.forEach((oldScript) => {
      const s = document.createElement('script');
      Array.from(oldScript.attributes).forEach((attr) => {
        s.setAttribute(attr.name, attr.value);
      });
      s.setAttribute('data-adsterra-role', role);
      if (!oldScript.src) {
        s.textContent = oldScript.textContent || '';
      } else {
        s.async = true;
      }
      document.body.appendChild(s);
      injected.push(s);
    });
  } catch (e) {
    console.warn(`Adsterra ${role} runner note:`, e);
  }

  return injected;
};

export const AdsterraScripts: React.FC = () => {
  const { adsterraScripts } = useNews();

  useEffect(() => {
    const popunderScripts = adsterraScripts.popunderEnabled
      ? injectAdsterraScripts('popunder', adsterraScripts.popunderCode)
      : [];

    return () => {
      popunderScripts.forEach((s) => s.remove());
    };
  }, [adsterraScripts.popunderEnabled, adsterraScripts.popunderCode]);

  useEffect(() => {
    const socialBarScripts = adsterraScripts.socialBarEnabled
      ? injectAdsterraScripts('social-bar', adsterraScripts.socialBarCode)
      : [];

    return () => {
      socialBarScripts.forEach((s) => s.remove());
    };
  }, [adsterraScripts.socialBarEnabled, adsterraScripts.socialBarCode]);

  return null;
};
