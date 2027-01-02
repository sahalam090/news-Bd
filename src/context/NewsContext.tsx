import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  NewsArticle, 
  Category, 
  BreakingNews, 
  Comment, 
  VideoNews, 
  PhotoStory, 
  AdConfiguration, 
  AdsterraScripts, 
  SiteSettings, 
  OpinionPoll,
  AdminUser,
  InfoPageId
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_BREAKING_NEWS,
  INITIAL_NEWS,
  INITIAL_VIDEOS,
  INITIAL_PHOTOS,
  INITIAL_ADS,
  INITIAL_ADSTERRA_SCRIPTS,
  INITIAL_SETTINGS,
  INITIAL_POLL,
  DEFAULT_LOGO_URL,
  SITE_THEMES
} from '../data/initialData';
import { getInfoPageFromPathname, getInfoPages } from '../data/infoPagesData';
import {
  applyArticleSeo,
  applyCategorySeo,
  applyHomeSeo,
  applyInfoPageSeo,
  getArticlePath,
  getRouteSlugFromPath
} from '../utils/seoUtils';
import { db, auth } from '../lib/firebase';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { 
  collection, 
  getDocs, 
  getDoc,
  setDoc, 
  doc, 
  deleteDoc, 
  updateDoc, 
  increment 
} from 'firebase/firestore';

interface NewsContextType {
  news: NewsArticle[];
  categories: Category[];
  breakingNews: BreakingNews[];
  videos: VideoNews[];
  photos: PhotoStory[];
  ads: AdConfiguration[];
  adsterraScripts: AdsterraScripts;
  settings: SiteSettings;
  activePoll: OpinionPoll;
  comments: Comment[];
  
  // Navigation & View state
  activeCategory: string;
  setActiveCategory: (catId: string) => void;
  activeArticle: NewsArticle | null;
  setActiveArticle: (article: NewsArticle | null) => void;
  activeInfoPage: InfoPageId | null;
  setActiveInfoPage: (page: InfoPageId | null) => void;
  selectedUnion: string | null;
  setSelectedUnion: (union: string | null) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isBookmarksOpen: boolean;
  setIsBookmarksOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  
  // Theme & Bookmarks
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  bookmarks: string[];
  toggleBookmark: (articleId: string) => void;
  
  // Notifications & PWA
  notificationsEnabled: boolean;
  enableNotifications: () => Promise<boolean>;
  breakingAlert: BreakingNews | null;
  dismissBreakingAlert: () => void;
  
  // Admin & Auth state
  isAdminLoggedIn: boolean;
  currentUser: AdminUser | null;
  adminLogin: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  adminLogout: () => Promise<void>;
  showAdminPanel: boolean;
  setShowAdminPanel: (show: boolean) => void;
  
  // Admin Operations
  createArticle: (article: Omit<NewsArticle, 'id' | 'views' | 'publishedAt'>) => Promise<NewsArticle>;
  updateArticle: (id: string, article: Partial<NewsArticle>) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  incrementArticleViews: (id: string) => void;
  
  createBreakingNews: (title: string, articleId?: string) => Promise<void>;
  toggleBreakingNews: (id: string) => Promise<void>;
  deleteBreakingNews: (id: string) => Promise<void>;
  
  createCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (id: string, data: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  
  addVideoNews: (video: Omit<VideoNews, 'id' | 'publishedAt'>) => Promise<void>;
  deleteVideoNews: (id: string) => Promise<void>;
  
  addPhotoStory: (photo: Omit<PhotoStory, 'id' | 'publishedAt'>) => Promise<void>;
  deletePhotoStory: (id: string) => Promise<void>;
  
  updateAdConfig: (id: string, data: Partial<AdConfiguration>) => Promise<void>;
  updateAdsterraScripts: (scripts: Partial<AdsterraScripts>) => Promise<void>;
  updateSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  
  // Interactions
  addComment: (articleId: string, name: string, email: string, text: string) => Promise<void>;
  likeComment: (commentId: string) => void;
  votePoll: (optionIndex: number) => Promise<void>;
}

const NewsContext = createContext<NewsContextType | undefined>(undefined);

export const NewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Main state with localStorage-backed initial values
  const [news, setNews] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_articles');
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [breakingNews, setBreakingNews] = useState<BreakingNews[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_breaking');
    return saved ? JSON.parse(saved) : INITIAL_BREAKING_NEWS;
  });

  const [videos, setVideos] = useState<VideoNews[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });

  const [photos, setPhotos] = useState<PhotoStory[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_photos');
    return saved ? JSON.parse(saved) : INITIAL_PHOTOS;
  });

  const [ads, setAds] = useState<AdConfiguration[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_ads');
    return saved ? JSON.parse(saved) : INITIAL_ADS;
  });

  const [adsterraScripts, setAdsterraScripts] = useState<AdsterraScripts>(() => {
    const saved = localStorage.getItem('sakhipur_news_adsterra');
    if (saved) {
      try {
        return { ...INITIAL_ADSTERRA_SCRIPTS, ...JSON.parse(saved) };
      } catch {
        return INITIAL_ADSTERRA_SCRIPTS;
      }
    }
    return INITIAL_ADSTERRA_SCRIPTS;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('sakhipur_news_settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        let changed = false;
        if (
          !parsed.contactAddress ||
          parsed.contactAddress.includes('ডাকবাংলো') ||
          parsed.contactPhone?.includes('০০০০০০')
        ) {
          parsed.contactAddress = INITIAL_SETTINGS.contactAddress;
          parsed.contactPhone = INITIAL_SETTINGS.contactPhone;
          parsed.contactEmail = INITIAL_SETTINGS.contactEmail;
          changed = true;
        }
        const legacyLogo = '/assets/aistudio/file_00000000a5b481f886cfd06af1d621da_5cc48492.png';
        if (!parsed.logoUrl || parsed.logoUrl === legacyLogo) {
          parsed.logoUrl = DEFAULT_LOGO_URL;
          changed = true;
        }
        if (!parsed.siteTitle || parsed.siteTitle.includes('সখিপুর নিউজ')) {
          parsed.siteTitle = INITIAL_SETTINGS.siteTitle;
          parsed.siteSubtitle = INITIAL_SETTINGS.siteSubtitle;
          changed = true;
        }
        if (changed) {
          localStorage.setItem('sakhipur_news_settings', JSON.stringify({ ...INITIAL_SETTINGS, ...parsed }));
        }
        return { ...INITIAL_SETTINGS, ...parsed };
      } catch {
        return INITIAL_SETTINGS;
      }
    }
    return INITIAL_SETTINGS;
  });

  const [activePoll, setActivePoll] = useState<OpinionPoll>(() => {
    const saved = localStorage.getItem('sakhipur_news_poll');
    return saved ? JSON.parse(saved) : INITIAL_POLL;
  });

  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_comments');
    return saved ? JSON.parse(saved) : [
      {
        id: 'comm-1',
        articleId: 'sakhipur-pineapple-bumper-harvest',
        userName: 'মো. হাবিবুর রহমান',
        userEmail: 'habib@example.com',
        commentText: 'সখিপুরের আনারস সত্যিই অসাধারণ সুস্বাদু! কৃষকদের উপযুক্ত দাম নিশ্চিত করার জন্য সখিপুর নিউজকে ধন্যবাদ।',
        createdAt: '2026-09-01T07:45:00.000Z',
        likes: 12,
        status: 'approved'
      },
      {
        id: 'comm-2',
        articleId: 'sakhipur-tangail-highway-expansion',
        userName: 'প্রকৌশলী মনিরুজ্জামান',
        userEmail: 'monir@example.com',
        commentText: 'রাস্তাটির কাজ সম্পূর্ণ হলে সখিপুরের সার্বিক অর্থনৈতিক চেহারা বদলে যাবে। অতি দ্রুত কাজ সমাপ্তির অনুরোধ রইল।',
        createdAt: '2026-09-01T07:20:00.000Z',
        likes: 8,
        status: 'approved'
      }
    ];
  });

  // UI state (initialized from current URL path for shareable deep links & SEO)
  const [activeCategory, setActiveCategoryState] = useState<string>(() => {
    if (typeof window === 'undefined') return 'home';
    const route = getRouteSlugFromPath(window.location.pathname);
    if (route?.type === 'category') return route.value;
    return 'home';
  });
  const [activeArticle, setActiveArticleState] = useState<NewsArticle | null>(() => {
    if (typeof window === 'undefined') return null;
    const route = getRouteSlugFromPath(window.location.pathname);
    if (route?.type === 'article') {
      return news.find((n) => n.slug === route.value || n.id === route.value) || null;
    }
    return null;
  });
  const [activeInfoPage, setActiveInfoPageState] = useState<InfoPageId | null>(() => {
    if (typeof window === 'undefined') return null;
    return getInfoPageFromPathname(window.location.pathname);
  });
  const [selectedUnion, setSelectedUnion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') || '';
  });
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(new URLSearchParams(window.location.search).get('q'));
  });
  const [isBookmarksOpen, setIsBookmarksOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [showAdminPanel, setShowAdminPanel] = useState<boolean>(false);

  const setActiveCategory = (catId: string) => {
    setActiveCategoryState(catId);
    setActiveInfoPageState(null);
    if (typeof window !== 'undefined') {
      const targetPath = catId && catId !== 'home' && catId !== 'all'
        ? `/category/${encodeURIComponent(catId)}`
        : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
  };

  const setActiveArticle = (article: NewsArticle | null) => {
    setActiveArticleState(article);
    if (article) {
      setActiveInfoPageState(null);
      if (typeof window !== 'undefined') {
        const targetPath = getArticlePath(article);
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
      }
    } else if (typeof window !== 'undefined' && window.location.pathname.startsWith('/news/')) {
      const fallbackPath =
        activeCategory && activeCategory !== 'home' && activeCategory !== 'all'
          ? `/category/${encodeURIComponent(activeCategory)}`
          : '/';
      window.history.pushState({}, '', fallbackPath);
    }
  };

  const setActiveInfoPage = (page: InfoPageId | null) => {
    setActiveInfoPageState(page);
    if (page) {
      setActiveArticleState(null);
    }
    if (typeof window !== 'undefined') {
      const targetPath = page ? `/${page}` : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const pathname = window.location.pathname;
      const infoPage = getInfoPageFromPathname(pathname);
      if (infoPage) {
        setActiveInfoPageState(infoPage);
        setActiveArticleState(null);
        return;
      }
      setActiveInfoPageState(null);
      const route = getRouteSlugFromPath(pathname);
      if (route?.type === 'article') {
        const match = news.find((n) => n.slug === route.value || n.id === route.value) || null;
        setActiveArticleState(match);
        return;
      }
      setActiveArticleState(null);
      if (route?.type === 'category') {
        setActiveCategoryState(route.value);
      } else {
        setActiveCategoryState('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [news]);

  // Resolve deep-linked /news/<slug> article once Firestore news finishes loading
  useEffect(() => {
    if (typeof window === 'undefined' || activeArticle) return;
    const route = getRouteSlugFromPath(window.location.pathname);
    if (route?.type === 'article') {
      const match = news.find((n) => n.slug === route.value || n.id === route.value);
      if (match) {
        setActiveArticleState(match);
      }
    }
  }, [news, activeArticle]);

  // Centralized dynamic SEO meta tags, canonical URL & Schema.org JSON-LD
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (activeInfoPage) {
      const pages = getInfoPages(settings);
      applyInfoPageSeo(pages[activeInfoPage], settings);
    } else if (activeArticle) {
      const cat = categories.find((c) => c.slug === activeArticle.category);
      applyArticleSeo(activeArticle, cat?.name || activeArticle.category, settings);
    } else if (activeCategory && activeCategory !== 'home' && activeCategory !== 'all') {
      const cat = categories.find((c) => c.slug === activeCategory);
      applyCategorySeo(cat, activeCategory, settings);
    } else {
      applyHomeSeo(settings);
    }
  }, [activeInfoPage, activeArticle, activeCategory, categories, settings]);

  // Bookmarks
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('sakhipur_news_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Dark Mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('sakhipur_news_theme');
    if (saved) return saved === 'dark';
    return false;
  });

  // Notifications
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() => {
    return localStorage.getItem('sakhipur_news_push_enabled') === 'true';
  });
  const [breakingAlert, setBreakingAlert] = useState<BreakingNews | null>(null);

  // Admin Auth (backed solely by Firebase Auth session)
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    // Clear legacy client-side demo admin flags if present
    localStorage.removeItem('sakhipur_news_admin_logged_in');
    localStorage.removeItem('sakhipur_news_admin_user');

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setIsAdminLoggedIn(true);
        setCurrentUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || 'প্রধান সম্পাদক',
          role: 'admin'
        });
      } else {
        setIsAdminLoggedIn(false);
        setCurrentUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // Synchronize Dark Mode to HTML document class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('sakhipur_news_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('sakhipur_news_theme', 'light');
    }
  }, [isDarkMode]);

  // Synchronize selected site color theme to document root & mobile status bar
  useEffect(() => {
    const themeId = settings.themeId || 'classic-red';
    document.documentElement.dataset.theme = themeId;
    const themeMeta = SITE_THEMES.find((t) => t.id === themeId);
    const metaTag = document.querySelector('meta[name="theme-color"]');
    if (metaTag && themeMeta) {
      metaTag.setAttribute('content', themeMeta.themeColor);
    }
  }, [settings.themeId]);

  // Persist bookmarks
  useEffect(() => {
    localStorage.setItem('sakhipur_news_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Persist comments
  useEffect(() => {
    localStorage.setItem('sakhipur_news_comments', JSON.stringify(comments));
  }, [comments]);

  // Persist news
  useEffect(() => {
    try {
      localStorage.setItem('sakhipur_news_articles', JSON.stringify(news));
    } catch {
      // Ignore browser localStorage quota limits when articles include embedded images
    }
  }, [news]);

  // Sync to Firestore on mount (fetch if remote exists)
  useEffect(() => {
    const fetchFromFirestore = async () => {
      try {
        const articlesCol = collection(db, 'articles');
        const snapshot = await getDocs(articlesCol);
        if (!snapshot.empty) {
          const remoteNews: NewsArticle[] = [];
          snapshot.forEach(docSnap => {
            remoteNews.push({ id: docSnap.id, ...docSnap.data() } as NewsArticle);
          });
          if (remoteNews.length > 0) {
            setNews(remoteNews);
          }
        }

        // Fetch settings if available
        try {
          const settingsSnap = await getDoc(doc(db, 'settings', 'site_config'));
          if (settingsSnap.exists()) {
            const remoteSettings = settingsSnap.data() as SiteSettings;
            const legacyLogo = '/assets/aistudio/file_00000000a5b481f886cfd06af1d621da_5cc48492.png';
            const nextLogo =
              !remoteSettings.logoUrl || remoteSettings.logoUrl === legacyLogo
                ? DEFAULT_LOGO_URL
                : remoteSettings.logoUrl;
            const nextTitle =
              !remoteSettings.siteTitle || remoteSettings.siteTitle.includes('সখিপুর নিউজ')
                ? INITIAL_SETTINGS.siteTitle
                : remoteSettings.siteTitle;
            const nextSubtitle =
              !remoteSettings.siteTitle || remoteSettings.siteTitle.includes('সখিপুর নিউজ')
                ? INITIAL_SETTINGS.siteSubtitle
                : remoteSettings.siteSubtitle;
            setSettings(prev => ({
              ...prev,
              ...remoteSettings,
              siteTitle: nextTitle,
              siteSubtitle: nextSubtitle,
              logoUrl: nextLogo
            }));
          }
        } catch {
          // ignore error
        }

        // Fetch Adsterra configuration if available
        try {
          const adsterraSnap = await getDoc(doc(db, 'settings', 'adsterra_config'));
          if (adsterraSnap.exists()) {
            const remoteAdsterra = adsterraSnap.data() as Partial<AdsterraScripts>;
            setAdsterraScripts(prev => {
              const merged = { ...INITIAL_ADSTERRA_SCRIPTS, ...prev, ...remoteAdsterra };
              try {
                localStorage.setItem('sakhipur_news_adsterra', JSON.stringify(merged));
              } catch {
                // ignore quota errors
              }
              return merged;
            });
          }
        } catch {
          // ignore error
        }

        // Fetch ad slot configurations if available
        try {
          const adsSnap = await getDocs(collection(db, 'ads'));
          if (!adsSnap.empty) {
            const remoteAdsMap = new Map<string, Partial<AdConfiguration>>();
            adsSnap.forEach(docSnap => {
              remoteAdsMap.set(docSnap.id, docSnap.data() as Partial<AdConfiguration>);
            });
            setAds(prev => {
              const merged = prev.map(ad => {
                const remote = remoteAdsMap.get(ad.id);
                return remote ? { ...ad, ...remote, id: ad.id } : ad;
              });
              try {
                localStorage.setItem('sakhipur_news_ads', JSON.stringify(merged));
              } catch {
                // ignore quota errors
              }
              return merged;
            });
          }
        } catch {
          // ignore error
        }
      } catch (err) {
        console.warn('Firestore initial fetch note (using local cache):', err);
      }
    };
    fetchFromFirestore();
  }, []);

  // Show breaking alert banner if a top breaking item exists
  useEffect(() => {
    const topBreaking = breakingNews.find(b => b.isActive);
    if (topBreaking) {
      const dismissed = sessionStorage.getItem(`dismissed_breaking_${topBreaking.id}`);
      if (!dismissed) {
        setBreakingAlert(topBreaking);
      }
    }
  }, [breakingNews]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const toggleBookmark = (articleId: string) => {
    setBookmarks(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const dismissBreakingAlert = () => {
    if (breakingAlert) {
      sessionStorage.setItem(`dismissed_breaking_${breakingAlert.id}`, 'true');
    }
    setBreakingAlert(null);
  };

  const enableNotifications = async (): Promise<boolean> => {
    if ('Notification' in window) {
      try {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setNotificationsEnabled(true);
          localStorage.setItem('sakhipur_news_push_enabled', 'true');
          new Notification('BD NEWS', {
            body: 'পুশ নোটিফিকেশন সফলভাবে চালু হয়েছে! গুরুত্বপূর্ণ তাজা খবর আপনি সবার আগে পাবেন।',
            icon: settings.logoUrl || DEFAULT_LOGO_URL
          });
          return true;
        }
      } catch (e) {
        console.error('Notification permission error:', e);
      }
    }
    return false;
  };

  const adminLogin = async (email: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !pass) {
      return { success: false, message: 'ইমেইল ও পাসওয়ার্ড প্রদান করুন।' };
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, trimmedEmail, pass);
      const firebaseUser = credential.user;
      setIsAdminLoggedIn(true);
      setCurrentUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email || trimmedEmail,
        displayName: firebaseUser.displayName || 'প্রধান সম্পাদক',
        role: 'admin'
      });
      return { success: true };
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/operation-not-allowed') {
        return {
          success: false,
          message: 'Firebase Console > Authentication > Sign-in method থেকে Email/Password লগইন চালু করুন।'
        };
      }
      if (code === 'auth/invalid-email') {
        return { success: false, message: 'সঠিক ইমেইল ঠিকানা লিখুন।' };
      }
      if (code === 'auth/too-many-requests') {
        return {
          success: false,
          message: 'অতিরিক্ত ভুল চেষ্টার কারণে লগইন সাময়িকভাবে বন্ধ রাখা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'
        };
      }
      return { success: false, message: 'ইমেইল বা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে পুনরায় চেষ্টা করুন।' };
    }
  };

  const adminLogout = async () => {
    try {
      await signOut(auth);
    } catch {
      // Proceed to clear local React session state
    }
    setIsAdminLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('sakhipur_news_admin_logged_in');
    localStorage.removeItem('sakhipur_news_admin_user');
    setShowAdminPanel(false);
  };

  // Remove undefined properties so Firestore setDoc/updateDoc never rejects optional fields
  const stripUndefined = <T,>(obj: T): T => {
    if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
      return obj;
    }
    const cleaned: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      if (value !== undefined) {
        cleaned[key] =
          value && typeof value === 'object' && !Array.isArray(value)
            ? stripUndefined(value)
            : value;
      }
    }
    return cleaned as T;
  };

  // Article Operations
  const createArticle = async (articleData: Omit<NewsArticle, 'id' | 'views' | 'publishedAt'>): Promise<NewsArticle> => {
    const id = `news-${Date.now()}`;
    const newArticle: NewsArticle = {
      ...articleData,
      id,
      views: 0,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setNews(prev => [newArticle, ...prev]);

    // Save to Firestore if available
    try {
      await setDoc(doc(db, 'articles', id), stripUndefined(newArticle));
    } catch (err) {
      console.warn('Firestore write fallback:', err);
    }

    return newArticle;
  };

  const updateArticle = async (id: string, updatedFields: Partial<NewsArticle>) => {
    const updatedAt = new Date().toISOString();
    setNews(prev => prev.map(item => item.id === id ? { ...item, ...updatedFields, updatedAt } : item));
    if (activeArticle && activeArticle.id === id) {
      setActiveArticleState(prev => prev ? { ...prev, ...updatedFields, updatedAt } : null);
    }

    try {
      await setDoc(
        doc(db, 'articles', id),
        stripUndefined({
          ...updatedFields,
          updatedAt
        }),
        { merge: true }
      );
    } catch (err) {
      console.warn('Firestore update fallback:', err);
    }
  };

  const deleteArticle = async (id: string) => {
    setNews(prev => prev.filter(item => item.id !== id));
    if (activeArticle && activeArticle.id === id) {
      setActiveArticle(null);
    }

    try {
      await deleteDoc(doc(db, 'articles', id));
    } catch (err) {
      console.warn('Firestore delete fallback:', err);
    }
  };

  const incrementArticleViews = (id: string) => {
    setNews(prev => prev.map(item => item.id === id ? { ...item, views: item.views + 1 } : item));
    if (activeArticle && activeArticle.id === id) {
      setActiveArticleState(prev => prev ? { ...prev, views: prev.views + 1 } : null);
    }

    updateDoc(doc(db, 'articles', id), {
      views: increment(1)
    }).catch((err: unknown) => {
      const code = (err as { code?: string })?.code || '';
      if (code === 'not-found') {
        // Article only exists locally or has not been synced to Firestore yet
        return;
      }
      console.warn('Firestore view count update skipped:', err);
    });
  };

  // Breaking News
  const createBreakingNews = async (title: string, articleId?: string) => {
    const newItem: BreakingNews = {
      id: `brk-${Date.now()}`,
      title,
      articleId,
      createdAt: new Date().toISOString(),
      isActive: true,
      priority: breakingNews.length + 1
    };
    const updated = [newItem, ...breakingNews];
    setBreakingNews(updated);
    localStorage.setItem('sakhipur_news_breaking', JSON.stringify(updated));

    try {
      await setDoc(doc(db, 'breakingNews', newItem.id), stripUndefined(newItem));
    } catch {
      // ignore
    }
  };

  const toggleBreakingNews = async (id: string) => {
    const updated = breakingNews.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b);
    setBreakingNews(updated);
    localStorage.setItem('sakhipur_news_breaking', JSON.stringify(updated));
  };

  const deleteBreakingNews = async (id: string) => {
    const updated = breakingNews.filter(b => b.id !== id);
    setBreakingNews(updated);
    localStorage.setItem('sakhipur_news_breaking', JSON.stringify(updated));
  };

  // Category
  const createCategory = async (catData: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...catData,
      id: `cat-${Date.now()}`
    };
    const updated = [...categories, newCat];
    setCategories(updated);
    localStorage.setItem('sakhipur_news_categories', JSON.stringify(updated));
  };

  const updateCategory = async (id: string, data: Partial<Category>) => {
    const updated = categories.map(c => c.id === id ? { ...c, ...data } : c);
    setCategories(updated);
    localStorage.setItem('sakhipur_news_categories', JSON.stringify(updated));
  };

  const deleteCategory = async (id: string) => {
    const updated = categories.filter(c => c.id !== id);
    setCategories(updated);
    localStorage.setItem('sakhipur_news_categories', JSON.stringify(updated));
  };

  // Videos
  const addVideoNews = async (videoData: Omit<VideoNews, 'id' | 'publishedAt'>) => {
    const newVid: VideoNews = {
      ...videoData,
      id: `vid-${Date.now()}`,
      publishedAt: new Date().toISOString(),
      views: 0
    };
    const updated = [newVid, ...videos];
    setVideos(updated);
    localStorage.setItem('sakhipur_news_videos', JSON.stringify(updated));
  };

  const deleteVideoNews = async (id: string) => {
    const updated = videos.filter(v => v.id !== id);
    setVideos(updated);
    localStorage.setItem('sakhipur_news_videos', JSON.stringify(updated));
  };

  // Photos
  const addPhotoStory = async (photoData: Omit<PhotoStory, 'id' | 'publishedAt'>) => {
    const newPhoto: PhotoStory = {
      ...photoData,
      id: `photo-${Date.now()}`,
      publishedAt: new Date().toISOString()
    };
    const updated = [newPhoto, ...photos];
    setPhotos(updated);
    try {
      localStorage.setItem('sakhipur_news_photos', JSON.stringify(updated));
    } catch {
      // Ignore browser localStorage quota limits
    }
  };

  const deletePhotoStory = async (id: string) => {
    const updated = photos.filter(p => p.id !== id);
    setPhotos(updated);
    localStorage.setItem('sakhipur_news_photos', JSON.stringify(updated));
  };

  // Ads & Settings
  const updateAdConfig = async (id: string, data: Partial<AdConfiguration>) => {
    const existing = ads.find(a => a.id === id);
    const updatedItem = existing ? { ...existing, ...data } : undefined;
    const updated = ads.map(a => a.id === id ? { ...a, ...data } : a);
    setAds(updated);
    try {
      localStorage.setItem('sakhipur_news_ads', JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }
    if (updatedItem) {
      try {
        await setDoc(doc(db, 'ads', id), stripUndefined(updatedItem), { merge: true });
      } catch {
        // Local cache fallback
      }
    }
  };

  const updateAdsterraScripts = async (scripts: Partial<AdsterraScripts>) => {
    const updated = { ...adsterraScripts, ...scripts };
    setAdsterraScripts(updated);
    try {
      localStorage.setItem('sakhipur_news_adsterra', JSON.stringify(updated));
    } catch {
      // ignore quota errors
    }
    try {
      await setDoc(doc(db, 'settings', 'adsterra_config'), stripUndefined(updated), { merge: true });
    } catch {
      // Local cache fallback
    }
  };

  const updateSettings = async (newSettings: Partial<SiteSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem('sakhipur_news_settings', JSON.stringify(updated));
    try {
      await setDoc(doc(db, 'settings', 'site_config'), updated, { merge: true });
    } catch {
      // Local cache fallback
    }
  };

  // Comments
  const addComment = async (articleId: string, userName: string, userEmail: string, commentText: string) => {
    const newComment: Comment = {
      id: `comm-${Date.now()}`,
      articleId,
      userName,
      userEmail,
      commentText,
      createdAt: new Date().toISOString(),
      likes: 0,
      status: 'approved'
    };
    setComments(prev => [newComment, ...prev]);

    try {
      await setDoc(doc(db, 'comments', newComment.id), newComment);
    } catch {
      // fallback to local state
    }
  };

  const likeComment = (commentId: string) => {
    setComments(prev => prev.map(c => c.id === commentId ? { ...c, likes: c.likes + 1 } : c));
  };

  // Poll voting
  const votePoll = async (optionIndex: number) => {
    if (!activePoll || optionIndex < 0 || optionIndex >= activePoll.options.length) return;
    
    const votedPollKey = `voted_poll_${activePoll.id}`;
    if (localStorage.getItem(votedPollKey)) {
      alert('আপনি ইতিমধ্যে এই জরিপে আপনার মতামত প্রদান করেছেন!');
      return;
    }

    const updatedOptions = activePoll.options.map((opt, idx) => 
      idx === optionIndex ? { ...opt, votes: opt.votes + 1 } : opt
    );

    const updatedPoll: OpinionPoll = {
      ...activePoll,
      options: updatedOptions,
      totalVotes: activePoll.totalVotes + 1
    };

    setActivePoll(updatedPoll);
    localStorage.setItem('sakhipur_news_poll', JSON.stringify(updatedPoll));
    localStorage.setItem(votedPollKey, 'true');
  };

  return (
    <NewsContext.Provider
      value={{
        news,
        categories,
        breakingNews,
        videos,
        photos,
        ads,
        adsterraScripts,
        settings,
        activePoll,
        comments,
        
        activeCategory,
        setActiveCategory,
        activeArticle,
        setActiveArticle,
        activeInfoPage,
        setActiveInfoPage,
        selectedUnion,
        setSelectedUnion,
        
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        isBookmarksOpen,
        setIsBookmarksOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        
        isDarkMode,
        toggleDarkMode,
        bookmarks,
        toggleBookmark,
        
        notificationsEnabled,
        enableNotifications,
        breakingAlert,
        dismissBreakingAlert,
        
        isAdminLoggedIn,
        currentUser,
        adminLogin,
        adminLogout,
        showAdminPanel,
        setShowAdminPanel,
        
        createArticle,
        updateArticle,
        deleteArticle,
        incrementArticleViews,
        
        createBreakingNews,
        toggleBreakingNews,
        deleteBreakingNews,
        
        createCategory,
        updateCategory,
        deleteCategory,
        
        addVideoNews,
        deleteVideoNews,
        
        addPhotoStory,
        deletePhotoStory,
        
        updateAdConfig,
        updateAdsterraScripts,
        updateSettings,
        
        addComment,
        likeComment,
        votePoll
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within a NewsProvider');
  }
  return context;
};
