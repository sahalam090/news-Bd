import React from 'react';
import { useNews } from '../../context/NewsContext';
import { DEFAULT_LOGO_URL, SAKHIPUR_UNION_LABELS } from '../../data/initialData';
import { PWAInstallButton } from '../PWA/PWAInstallButton';
import { InfoPageId } from '../../types';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Youtube, 
  Send, 
  Instagram, 
  ShieldCheck, 
  ArrowUp,
  Info,
  Shield,
  Lock,
  ScrollText
} from 'lucide-react';

const FOOTER_INFO_LINKS: Array<{
  id: InfoPageId;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'about-us', label: 'আমাদের সম্পর্কে', href: '/about-us', icon: Info },
  { id: 'privacy-policy', label: 'প্রাইভেসি পলিসি', href: '/privacy-policy', icon: Shield },
  { id: 'confidentiality-policy', label: 'গোপনীয় নীতি', href: '/confidentiality-policy', icon: Lock },
  { id: 'terms-and-conditions', label: 'টার্মস & কন্ডিশনস', href: '/terms-and-conditions', icon: ScrollText }
];

export const Footer: React.FC = () => {
  const { settings, categories, setActiveCategory, setActiveArticle, setActiveInfoPage, setSelectedUnion, setShowAdminPanel, isAdminLoggedIn } = useNews();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="mt-16 bg-stone-900 text-stone-300 pt-12 pb-6 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-stone-800">
          {/* Brand & Editorial Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-md ring-2 ring-stone-700 shrink-0">
                <img
                  src={settings.logoUrl || DEFAULT_LOGO_URL}
                  alt="BD NEWS লোগো"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif-bn text-white">
                  {settings.siteTitle || 'BD NEWS'}
                </h3>
                <p className="text-[11px] text-stone-400">
                  {settings.siteSubtitle || 'সঠিক খবর, সবার আগে'}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              সখিপুর উপজেলা, টাঙ্গাইল জেলা এবং দেশ-বিদেশের বস্তুনিষ্ঠ, নিরপেক্ষ ও তথ্যবহুল সংবাদের বিশ্বস্ত অনলাইন ঠিকানা।
            </p>

            <div className="p-3.5 rounded-xl bg-stone-800/80 border border-stone-700/60 text-xs space-y-1.5">
              <div className="text-stone-300 font-semibold">
                <span className="text-amber-400 font-bold">সম্পাদক ও প্রকাশক:</span> {settings.editorName}
              </div>
              <div className="text-[11px] text-stone-400">
                {settings.publisherName}
              </div>
              <div className="text-[11px] text-stone-400">
                {settings.registrationNumber}
              </div>
            </div>
          </div>

          {/* Quick Categories Navigation (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold font-serif-bn text-white uppercase tracking-wider mb-4 pb-1 border-b border-red-700/60 inline-block">
              গুরুত্বপূর্ণ বিভাগসমূহ
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {categories.slice(0, 10).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.slug);
                    setActiveArticle(null);
                    scrollToTop();
                  }}
                  className="text-left py-1 text-stone-400 hover:text-red-400 transition-colors"
                >
                  • {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sakhipur Union Coverage (2 Cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold font-serif-bn text-white uppercase tracking-wider mb-4 pb-1 border-b border-red-700/60 inline-block">
              সখিপুর ইউনিয়ন
            </h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs text-stone-400">
              {SAKHIPUR_UNION_LABELS.map((unionLabel) => (
                <li
                  key={unionLabel}
                  className="hover:text-amber-400 cursor-pointer truncate"
                  title={unionLabel}
                  onClick={() => {
                    setActiveCategory('sakhipur');
                    setSelectedUnion(unionLabel);
                    setActiveArticle(null);
                    scrollToTop();
                  }}
                >
                  • {unionLabel.replace(' ইউনিয়ন', '')}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold font-serif-bn text-white uppercase tracking-wider mb-4 pb-1 border-b border-red-700/60 inline-block">
              যোগাযোগ ও কার্যালয়
            </h4>
            <div className="text-xs text-stone-400 space-y-2.5">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-stone-300 font-medium">{settings.contactAddress}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-1.5">
                  {settings.contactPhone.split('/').map((phonePart, idx, arr) => {
                    const clean = phonePart.trim();
                    const engNumber = clean.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString()).replace(/[^\d+]/g, '');
                    return (
                      <React.Fragment key={idx}>
                        <a 
                          href={`tel:${engNumber}`} 
                          className="hover:text-amber-400 text-stone-300 font-medium transition-colors"
                          title="কল করতে ক্লিক করুন"
                        >
                          {clean}
                        </a>
                        {idx < arr.length - 1 && <span className="text-stone-500">/</span>}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-1 sm:gap-1.5">
                  {settings.contactEmail.split(',').map((emailPart, idx, arr) => {
                    const cleanEmail = emailPart.trim();
                    return (
                      <React.Fragment key={idx}>
                        <a 
                          href={`mailto:${cleanEmail}`} 
                          className="hover:text-amber-400 text-stone-300 font-medium transition-colors break-all"
                          title="ইমেইল পাঠাতে ক্লিক করুন"
                        >
                          {cleanEmail}
                        </a>
                        {idx < arr.length - 1 && <span className="hidden sm:inline text-stone-500">,</span>}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-blue-600 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={settings.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-red-600 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={settings.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-sky-500 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-pink-600 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <PWAInstallButton variant="footer" />
            </div>
          </div>
        </div>

        {/* Policy & About Links Bar */}
        <div className="py-5 border-b border-stone-800 flex flex-wrap items-center justify-center sm:justify-between gap-4">
          <div className="text-xs font-semibold text-stone-400">
            প্রতিষ্ঠান ও নীতিমালা:
          </div>
          <nav aria-label="নীতিমালা ও তথ্য" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {FOOTER_INFO_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveInfoPage(link.id);
                    scrollToTop();
                  }}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800/80 hover:bg-red-700 text-stone-200 hover:text-white border border-stone-700/70 hover:border-red-600 text-xs font-medium transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-red-400 group-hover:text-white transition-colors" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center flex-wrap gap-3 text-center sm:text-left">
            <span>© ২০২৬ {settings.siteTitle || 'BD NEWS'} | সর্বস্বত্ব সংরক্ষিত</span>
            <span>•</span>
            <button
              onClick={() => setShowAdminPanel(true)}
              className="text-stone-400 hover:text-white flex items-center gap-1 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              <span>{isAdminLoggedIn ? 'এডমিন ড্যাশবোর্ড' : 'এডমিন লগইন'}</span>
            </button>
            <span>•</span>
            <span className="text-stone-600">Netlify Deployment Ready</span>
          </div>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-stone-800 hover:bg-red-700 text-stone-300 hover:text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
          >
            <span>উপরে যান</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
