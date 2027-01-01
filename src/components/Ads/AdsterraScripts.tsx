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
  const { adsterraScripts, showAdminPanel } = useNews();

  // Hide any third-party floating ad overlays appended directly to body while Admin Panel is open
  useEffect(() => {
    const rootEl = document.getElementById('root');
    const hiddenNodes: Array<{ el: HTMLElement; prevDisplay: string }> = [];

    if (showAdminPanel) {
      document.body.setAttribute('data-admin-open', 'true');
      document.querySelectorAll('script[data-adsterra-role]').forEach((s) => s.remove());

      Array.from(document.body.children).forEach((child) => {
        if (child === rootEl || child.tagName === 'SCRIPT' || child.tagName === 'STYLE') return;
        const el = child as HTMLElement;
        hiddenNodes.push({ el, prevDisplay: el.style.display });
        el.style.display = 'none';
      });
    } else {
      document.body.removeAttribute('data-admin-open');
    }

    return () => {
      document.body.removeAttribute('data-admin-open');
      hiddenNodes.forEach(({ el, prevDisplay }) => {
        el.style.display = prevDisplay;
      });
    };
  }, [showAdminPanel]);

  useEffect(() => {
    if (showAdminPanel) return;

    const popunderScripts = adsterraScripts.popunderEnabled
      ? injectAdsterraScripts('popunder', adsterraScripts.popunderCode)
      : [];

    return () => {
      popunderScripts.forEach((s) => s.remove());
    };
  }, [showAdminPanel, adsterraScripts.popunderEnabled, adsterraScripts.popunderCode]);

  useEffect(() => {
    if (showAdminPanel) return;

    const socialBarScripts = adsterraScripts.socialBarEnabled
      ? injectAdsterraScripts('social-bar', adsterraScripts.socialBarCode)
      : [];

    return () => {
      socialBarScripts.forEach((s) => s.remove());
    };
  }, [showAdminPanel, adsterraScripts.socialBarEnabled, adsterraScripts.socialBarCode]);

  return null;
};
