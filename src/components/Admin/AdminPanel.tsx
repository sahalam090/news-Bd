import React, { useState, useEffect } from 'react';
import { useNews } from '../../context/NewsContext';
import { DEFAULT_LOGO_URL, SAKHIPUR_UNION_LABELS, SITE_THEMES } from '../../data/initialData';
import { getFirebaseStorage } from '../../lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { NewsArticle, Category, AdConfiguration, AdsterraScripts } from '../../types';
import { generateSlug, toBengaliNumber, formatNewsDate } from '../../utils/bengaliUtils';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  Zap, 
  FolderTree, 
  Video, 
  Camera, 
  DollarSign, 
  Settings, 
  Vote, 
  LogOut, 
  Eye, 
  EyeOff,
  Lock,
  Edit3, 
  Trash2, 
  Check,
  Palette, 
  X, 
  Image as ImageIcon,
  Save,
  Link,
  MessageSquare,
  Globe,
  TrendingUp,
  Share2,
  Upload,
  Code,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const AdminPanel: React.FC = () => {
  const { 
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
    isAdminLoggedIn, 
    currentUser, 
    adminLogin, 
    adminLogout, 
    setShowAdminPanel,
    createArticle,
    updateArticle,
    deleteArticle,
    createBreakingNews,
    toggleBreakingNews,
    deleteBreakingNews,
    createCategory,
    deleteCategory,
    addVideoNews,
    deleteVideoNews,
    addPhotoStory,
    deletePhotoStory,
    updateAdConfig,
    updateAdsterraScripts,
    updateSettings,
    votePoll
  } = useNews();

  // Navigation tab in Admin
  const [activeTab, setActiveTab] = useState<'dashboard' | 'news_list' | 'add_news' | 'breaking' | 'categories' | 'ads' | 'media' | 'settings' | 'poll'>('dashboard');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // News Editor state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsSlug, setNewsSlug] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsCategory, setNewsCategory] = useState('sakhipur');
  const [newsSubcategory, setNewsSubcategory] = useState('');
  const [newsUnion, setNewsUnion] = useState('');
  const [newsFeaturedImage, setNewsFeaturedImage] = useState('');
  const [newsImageCaption, setNewsImageCaption] = useState('');
  const [newsAuthorName, setNewsAuthorName] = useState('শাহ আলম শিকদার');
  const [newsAuthorRole, setNewsAuthorRole] = useState('স্টাফ রিপোর্টার');
  const [newsAuthorLocation, setNewsAuthorLocation] = useState('সখিপুর');
  const [newsTags, setNewsTags] = useState('সখিপুর, তাজা খবর');
  const [isBreaking, setIsBreaking] = useState(false);
  const [isFeatured, setIsFeatured] = useState(true);
  const [isHero, setIsHero] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [isEditorChoice, setIsEditorChoice] = useState(false);
  const [newsStatus, setNewsStatus] = useState<'published' | 'draft'>('published');
  const [saveSuccessMessage, setSaveSuccessMessage] = useState('');

  // AI News Writer state
  const [aiTopic, setAiTopic] = useState('');
  const [aiTone, setAiTone] = useState<'news' | 'breaking' | 'feature' | 'opinion'>('news');
  const [aiLength, setAiLength] = useState<'short' | 'medium' | 'long'>('medium');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiSuccess, setAiSuccess] = useState('');

  // Breaking News form state
  const [newBreakingTitle, setNewBreakingTitle] = useState('');

  // Category form state
  const [newCatName, setNewCatName] = useState('');
  const [newCatSlug, setNewCatSlug] = useState('');

  // Media form states
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoId, setNewVideoId] = useState('');
  const [newVideoCat, setNewVideoCat] = useState('ভিডিও সংবাদ');

  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [newPhotographer, setNewPhotographer] = useState('BD NEWS');
  const [newPhotoLocation, setNewPhotoLocation] = useState('সখিপুর');

  // Image upload & preview states
  const [uploadingFeatured, setUploadingFeatured] = useState(false);
  const [featuredUploadError, setFeaturedUploadError] = useState('');
  const [featuredPreviewError, setFeaturedPreviewError] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoUploadError, setPhotoUploadError] = useState('');
  const [photoPreviewError, setPhotoPreviewError] = useState(false);

  // Adsterra Form State (All Adsterra Formats)
  const [adsterraDraft, setAdsterraDraft] = useState<AdsterraScripts>(adsterraScripts);
  const [adsterraSuccess, setAdsterraSuccess] = useState(false);

  useEffect(() => {
    setAdsterraDraft(adsterraScripts);
  }, [adsterraScripts]);

  // Site Settings Form State
  const [editSettings, setEditSettings] = useState(settings);
  const [settingsSuccess, setSettingsSuccess] = useState(false);

  useEffect(() => {
    setEditSettings(settings);
  }, [settings]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    try {
      const result = await adminLogin(loginEmail, loginPass);
      if (!result.success) {
        setLoginError(result.message || 'ইমেইল বা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে পুনরায় চেষ্টা করুন।');
      }
      setLoginPass('');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const startNewArticle = () => {
    setEditingArticleId(null);
    setNewsTitle('');
    setNewsSlug('');
    setNewsSummary('');
    setNewsContent('');
    setNewsCategory('sakhipur');
    setNewsSubcategory('');
    setNewsUnion('সখিপুর পৌরসভা');
    setNewsFeaturedImage('https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&auto=format&fit=crop&q=80');
    setNewsImageCaption('');
    setNewsAuthorName(currentUser?.displayName || 'শাহ আলম শিকদার');
    setNewsAuthorRole('স্টাফ রিপোর্টার');
    setNewsAuthorLocation('সখিপুর');
    setNewsTags('সখিপুর, সংবাদ');
    setIsBreaking(false);
    setIsFeatured(true);
    setIsHero(false);
    setIsTrending(false);
    setIsEditorChoice(false);
    setNewsStatus('published');
    setActiveTab('add_news');
  };

  const startEditArticle = (art: NewsArticle) => {
    setEditingArticleId(art.id);
    setNewsTitle(art.title);
    setNewsSlug(art.slug);
    setNewsSummary(art.summary);
    setNewsContent(art.content);
    setNewsCategory(art.category);
    setNewsSubcategory(art.subcategory || '');
    setNewsUnion(art.union || '');
    setNewsFeaturedImage(art.featuredImage);
    setNewsImageCaption(art.imageCaption || '');
    setNewsAuthorName(art.author.name);
    setNewsAuthorRole(art.author.role);
    setNewsAuthorLocation(art.author.location || 'সখিপুর');
    setNewsTags(art.tags.join(', '));
    setIsBreaking(!!art.isBreaking);
    setIsFeatured(!!art.isFeatured);
    setIsHero(!!art.isHero);
    setIsTrending(!!art.isTrending);
    setIsEditorChoice(!!art.isEditorChoice);
    setNewsStatus(art.status);
    setActiveTab('add_news');
  };

  const handleTitleChange = (val: string) => {
    setNewsTitle(val);
    if (!editingArticleId) {
      setNewsSlug(generateSlug(val));
    }
  };

  const handleGenerateAiNews = async () => {
    const trimmed = aiTopic.trim();
    if (!trimmed || trimmed.length < 5) {
      setAiError('অনুগ্রহ করে সংবাদের বিষয় বা মূল তথ্য লিখুন (কমপক্ষে ৫ অক্ষর)।');
      setAiSuccess('');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setAiSuccess('');

    try {
      const selectedCatName = categories.find((c) => c.slug === newsCategory)?.name || newsCategory;
      const response = await fetch('/api/ai/generate-news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: trimmed,
          category: selectedCatName,
          union: newsUnion || undefined,
          tone: aiTone,
          length: aiLength
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setAiError(data?.error || 'AI সংবাদ তৈরিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
        return;
      }

      if (data.title) {
        setNewsTitle(data.title);
        if (!editingArticleId) {
          setNewsSlug(generateSlug(data.title));
        }
      }
      if (data.summary) setNewsSummary(data.summary);
      if (data.content) setNewsContent(data.content);
      if (Array.isArray(data.tags) && data.tags.length > 0) {
        setNewsTags(data.tags.join(', '));
      }
      if (data.suggestedImageCaption && !newsImageCaption.trim()) {
        setNewsImageCaption(data.suggestedImageCaption);
      }

      setAiSuccess('খসড়া তৈরি হয়েছে! প্রকাশের আগে নাম, তারিখ, স্থান ও তথ্যগুলো যাচাই ও প্রয়োজনমতো সম্পাদনা করে নিন।');
    } catch {
      setAiError('সার্ভারের সাথে সংযোগ করা যায়নি। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsContent.trim()) {
      alert('সংবাদের শিরোনাম ও বিস্তারিত বিবরণ পূরণ করুন।');
      return;
    }

    const tagArray = newsTags.split(',').map(t => t.trim()).filter(Boolean);

    const articlePayload = {
      title: newsTitle.trim(),
      slug: newsSlug.trim() || generateSlug(newsTitle),
      summary: newsSummary.trim() || newsContent.slice(0, 150) + '...',
      content: newsContent.trim(),
      category: newsCategory,
      subcategory: newsSubcategory || undefined,
      union: newsUnion || undefined,
      featuredImage: newsFeaturedImage.trim() || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200',
      imageCaption: newsImageCaption.trim() || undefined,
      author: {
        name: newsAuthorName.trim() || 'নিজস্ব প্রতিবেদক',
        role: newsAuthorRole.trim() || 'স্টাফ রিপোর্টার',
        location: newsAuthorLocation.trim() || 'সখিপুর'
      },
      tags: tagArray.length > 0 ? tagArray : ['সখিপুর'],
      status: newsStatus,
      isBreaking,
      isFeatured,
      isHero,
      isTrending,
      isEditorChoice
    };

    if (editingArticleId) {
      await updateArticle(editingArticleId, articlePayload);
      setSaveSuccessMessage('সংবাদটি সফলভাবে আপডেট হয়েছে!');
    } else {
      const created = await createArticle(articlePayload);
      if (isBreaking) {
        await createBreakingNews(created.title, created.id);
      }
      setSaveSuccessMessage('নতুন সংবাদটি সফলভাবে প্রকাশিত হয়েছে!');
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    setTimeout(() => {
      setSaveSuccessMessage('');
      setActiveTab('news_list');
    }, 1500);
  };

  const handleCreateBreaking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBreakingTitle.trim()) return;
    await createBreakingNews(newBreakingTitle.trim());
    setNewBreakingTitle('');
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    await createCategory({
      name: newCatName.trim(),
      nameEn: newCatSlug.trim() || generateSlug(newCatName),
      slug: newCatSlug.trim() || generateSlug(newCatName),
      order: categories.length + 1
    });
    setNewCatName('');
    setNewCatSlug('');
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideoTitle.trim() || !newVideoId.trim()) return;
    await addVideoNews({
      title: newVideoTitle.trim(),
      youtubeId: newVideoId.trim(),
      category: newVideoCat,
      thumbnailUrl: `https://img.youtube.com/vi/${newVideoId.trim()}/hqdefault.jpg`
    });
    setNewVideoTitle('');
    setNewVideoId('');
  };

  const loadImageElement = (file: File): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('ছবিটি পড়া যায়নি।'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('বৈধ ছবি ফাইল নির্বাচন করুন।'));
        img.onload = () => resolve(img);
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });

  const renderScaledCanvas = (img: HTMLImageElement, maxWidth: number): HTMLCanvasElement => {
    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('ছবি প্রসেস করা যায়নি।');
    ctx.drawImage(img, 0, 0, width, height);
    return canvas;
  };

  const compressImageToBlob = async (file: File): Promise<Blob> => {
    const img = await loadImageElement(file);
    const canvas = renderScaledCanvas(img, 1280);
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('ছবি কম্প্রেস করা যায়নি।'));
            return;
          }
          resolve(blob);
        },
        'image/jpeg',
        0.82
      );
    });
  };

  const compressImageToCompactDataUrl = async (file: File): Promise<string> => {
    const img = await loadImageElement(file);
    const attempts: Array<{ maxWidth: number; quality: number }> = [
      { maxWidth: 960, quality: 0.78 },
      { maxWidth: 800, quality: 0.65 },
      { maxWidth: 720, quality: 0.55 },
      { maxWidth: 600, quality: 0.45 },
    ];
    for (const attempt of attempts) {
      const canvas = renderScaledCanvas(img, attempt.maxWidth);
      const dataUrl = canvas.toDataURL('image/jpeg', attempt.quality);
      if (dataUrl.length <= 280000) {
        return dataUrl;
      }
    }
    const fallbackCanvas = renderScaledCanvas(img, 480);
    return fallbackCanvas.toDataURL('image/jpeg', 0.42);
  };

  const handleImageFileUpload = async (
    file: File | undefined,
    folder: 'news-images' | 'gallery-images',
    onSuccess: (url: string) => void,
    setUploading: (v: boolean) => void,
    setError: (msg: string) => void,
    setPreviewError: (v: boolean) => void
  ) => {
    if (!file) return;
    setError('');
    if (!file.type.startsWith('image/')) {
      setError('শুধুমাত্র ছবি ফাইল (JPG, PNG, WebP) নির্বাচন করুন।');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('ছবির সাইজ ১৫ MB-এর কম হতে হবে।');
      return;
    }

    setUploading(true);
    try {
      const storage = getFirebaseStorage();
      if (storage) {
        try {
          const compressedBlob = await compressImageToBlob(file);
          const safeName = file.name.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'image';
          const storageRef = ref(storage, `${folder}/${Date.now()}-${safeName}.jpg`);
          const uploadPromise = (async () => {
            await uploadBytes(storageRef, compressedBlob, { contentType: 'image/jpeg' });
            return getDownloadURL(storageRef);
          })();
          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('storage-timeout')), 4500)
          );
          const downloadUrl = await Promise.race([uploadPromise, timeoutPromise]);
          onSuccess(downloadUrl);
          setPreviewError(false);
          return;
        } catch {
          // Firebase Storage bucket is not enabled (404) or unauthorized; fall back to compact embedded JPEG
        }
      }

      const compactDataUrl = await compressImageToCompactDataUrl(file);
      if (compactDataUrl.length > 350000) {
        setError('ছবিটি অনেক বড়। দয়া করে ছোট সাইজের ছবি দিন অথবা ImgBB/Postimages থেকে লিংক পেস্ট করুন।');
        return;
      }
      onSuccess(compactDataUrl);
      setPreviewError(false);
    } catch {
      setError('ছবিটি প্রসেস করা যায়নি। দয়া করে অন্য একটি JPG বা PNG ছবি চেষ্টা করুন।');
    } finally {
      setUploading(false);
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoTitle.trim() || !newPhotoUrl.trim()) return;
    await addPhotoStory({
      title: newPhotoTitle.trim(),
      imageUrl: newPhotoUrl.trim(),
      caption: newPhotoCaption.trim() || newPhotoTitle.trim(),
      photographer: newPhotographer.trim(),
      location: newPhotoLocation.trim()
    });
    setNewPhotoTitle('');
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    setPhotoPreviewError(false);
    setPhotoUploadError('');
  };

  const handleSaveAdsterra = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await updateAdsterraScripts(adsterraDraft);
    setAdsterraSuccess(true);
    setTimeout(() => setAdsterraSuccess(false), 4000);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(editSettings);
    setSettingsSuccess(true);
    setTimeout(() => setSettingsSuccess(false), 4000);
  };

  // If not logged in, show Secure Login Screen
  if (!isAdminLoggedIn) {
    return (
      <div className="fixed inset-0 z-[9999] bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-white dark:bg-stone-900 w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-stone-200 dark:border-stone-800 relative">
          <button
            onClick={() => setShowAdminPanel(false)}
            className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-3 shadow-md ring-2 ring-red-100 dark:ring-stone-700 overflow-hidden">
              <img
                src={settings.logoUrl || DEFAULT_LOGO_URL}
                alt="BD NEWS লোগো"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
              BD NEWS এডমিন প্যানেল
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              নিরাপদ লগইন ও কন্টেন্ট ম্যানেজমেন্ট সিস্টেম
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                এডমিন ইমেইল
              </label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="ইমেইল ঠিকানা লিখুন"
                autoComplete="username"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                পাসওয়ার্ড
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
                  aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-2.5 bg-red-700 hover:bg-red-800 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl font-bold text-sm shadow-md transition-colors"
            >
              {isLoggingIn ? 'যাচাই করা হচ্ছে...' : 'এডমিন লগইন করুন'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
            <Lock className="w-3.5 h-3.5 text-red-600 shrink-0" />
            <span>শুধুমাত্র অনুমোদিত এডমিনের জন্য সংরক্ষিত</span>
          </div>
        </div>
      </div>
    );
  }

  // Calculate totals
  const totalViews = news.reduce((acc, curr) => acc + curr.views, 0);

  return (
    <div className="fixed inset-0 z-[9999] bg-stone-100 dark:bg-stone-950 flex flex-col overflow-hidden text-stone-900 dark:text-stone-100 font-hind">
      {/* Top Navbar */}
      <header className="bg-stone-900 text-white px-4 py-3 border-b border-stone-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm shrink-0">
            <img
              src={settings.logoUrl || DEFAULT_LOGO_URL}
              alt="BD NEWS লোগো"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-base font-bold font-serif-bn text-white flex items-center gap-2">
              <span>BD NEWS কন্ট্রোল প্যানেল</span>
              <span className="bg-red-800/80 text-red-200 text-[10px] px-2 py-0.5 rounded font-mono">
                ADMIN v3.0
              </span>
            </h1>
            <p className="text-[11px] text-stone-400">
              লগইন আছেন: <span className="text-amber-400 font-semibold">{currentUser?.displayName || currentUser?.email}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAdminPanel(false)}
            className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-emerald-400" />
            <span>লাইভ ওয়েবসাইট দেখুন</span>
          </button>

          <button
            onClick={adminLogout}
            className="px-3 py-1.5 rounded-lg bg-red-900/60 hover:bg-red-800 text-red-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>লগআউট</span>
          </button>
        </div>
      </header>

      {/* Main Admin Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar Menu */}
        <aside className="w-60 bg-stone-900 text-stone-300 border-r border-stone-800 flex flex-col justify-between shrink-0 overflow-y-auto p-3">
          <div className="space-y-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'dashboard' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>ড্যাশবোর্ড ওভারভিউ</span>
            </button>

            <button
              onClick={() => setActiveTab('news_list')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'news_list' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>সকল সংবাদ ({toBengaliNumber(news.length)})</span>
            </button>

            <button
              onClick={startNewArticle}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'add_news' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white text-amber-300'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>নতুন সংবাদ লিখুন</span>
            </button>

            <button
              onClick={() => setActiveTab('breaking')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'breaking' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>ব্রেকিং নিউজ লাইভ নিয়ন্ত্রণ</span>
            </button>

            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'categories' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <FolderTree className="w-4 h-4" />
              <span>বিভাগ ব্যবস্থাপনা</span>
            </button>

            <button
              onClick={() => setActiveTab('ads')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'ads' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>বিজ্ঞাপন (Adsterra)</span>
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'media' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4 text-sky-400" />
              <span>ভিডিও ও ফটো গ্যালারি</span>
            </button>

            <button
              onClick={() => setActiveTab('poll')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'poll' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <Vote className="w-4 h-4 text-pink-400" />
              <span>পাঠক মতামত জরিপ</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'settings' ? 'bg-red-700 text-white' : 'hover:bg-stone-800 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4 text-stone-400" />
              <span>পোর্টাল ও এসইও সেটিংস</span>
            </button>
          </div>

          {/* Quick Info Box */}
          <div className="p-3 bg-stone-800/80 rounded-xl text-[11px] text-stone-400 space-y-1">
            <div className="text-white font-semibold flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-red-500" />
              <span>BD NEWS সার্ভার</span>
            </div>
            <div>ফায়ারবেস ক্লাউড: সচল (Active)</div>
            <div>নেটলিফাই বিল্ড: Ready</div>
          </div>
        </aside>

        {/* Right Content View Area */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-7 bg-stone-50 dark:bg-stone-950">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    ড্যাশবোর্ড সামগ্রিক চিত্র
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    BD NEWS পোর্টালের রিয়েল-টাইম তথ্য ও পরিসংখ্যান
                  </p>
                </div>
                <button
                  onClick={startNewArticle}
                  className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>নতুন সংবাদ পোস্ট করুন</span>
                </button>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                  <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 mb-2">
                    <span className="text-xs font-semibold">সর্বমোট সংবাদ</span>
                    <FileText className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    {toBengaliNumber(news.length)}
                  </div>
                  <span className="text-[10px] text-emerald-600 font-medium">সরাসরি ডাটাবেজে সংরক্ষিত</span>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                  <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 mb-2">
                    <span className="text-xs font-semibold">মোট পাঠক ভিউ</span>
                    <Eye className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    {toBengaliNumber(totalViews)}
                  </div>
                  <span className="text-[10px] text-amber-600 font-medium">রিয়েলটাইম কাউন্টার</span>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                  <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 mb-2">
                    <span className="text-xs font-semibold">লাইভ ব্রেকিং নিউজ</span>
                    <Zap className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    {toBengaliNumber(breakingNews.filter(b => b.isActive).length)}
                  </div>
                  <span className="text-[10px] text-red-600 font-medium">টিকারে চলমান</span>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                  <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 mb-2">
                    <span className="text-xs font-semibold">পাঠক মন্তব্য</span>
                    <MessageSquare className="w-4 h-4 text-sky-500" />
                  </div>
                  <div className="text-2xl font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    {toBengaliNumber(comments.length)}
                  </div>
                  <span className="text-[10px] text-sky-600 font-medium">অনুমোদিত ও সক্রিয়</span>
                </div>
              </div>

              {/* Recent Articles Table */}
              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs">
                <div className="p-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
                  <h3 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                    সর্বশেষ প্রকাশিত সংবাদের তালিকা
                  </h3>
                  <button
                    onClick={() => setActiveTab('news_list')}
                    className="text-xs text-red-600 hover:text-red-700 font-semibold"
                  >
                    সকল সংবাদ দেখুন →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-stone-50 dark:bg-stone-800/60 text-stone-500 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="p-3">শিরোনাম</th>
                        <th className="p-3">বিভাগ</th>
                        <th className="p-3">লেখক</th>
                        <th className="p-3">ভিউ</th>
                        <th className="p-3">তারিখ</th>
                        <th className="p-3 text-right">অ্যাকশন</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                      {news.slice(0, 6).map((art) => (
                        <tr key={art.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/40">
                          <td className="p-3 font-semibold text-stone-900 dark:text-stone-100 max-w-xs truncate">
                            {art.title}
                          </td>
                          <td className="p-3">
                            <span className="bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300 px-2 py-0.5 rounded text-[10px] font-bold">
                              {art.category === 'sakhipur' ? 'সখিপুর' : art.category}
                            </span>
                          </td>
                          <td className="p-3 text-stone-600 dark:text-stone-400">{art.author.name}</td>
                          <td className="p-3 font-bold text-amber-600">{toBengaliNumber(art.views)}</td>
                          <td className="p-3 text-stone-400">{formatNewsDate(art.publishedAt)}</td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => startEditArticle(art)}
                                className="p-1 rounded text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
                                title="সম্পাদনা করুন"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm('আপনি কি এই সংবাদটি মুছে ফেলতে চান?')) {
                                    deleteArticle(art.id);
                                  }
                                }}
                                className="p-1 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                                title="মুছে ফেলুন"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: NEWS LIST */}
          {activeTab === 'news_list' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold font-serif-bn">সকল সংবাদের তালিকা ({toBengaliNumber(news.length)})</h2>
                  <p className="text-xs text-stone-500">সংবাদ সম্পাদনা, ড্রাফট বা মুছে ফেলার সুবিধা</p>
                </div>
                <button
                  onClick={startNewArticle}
                  className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-bold flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>নতুন সংবাদ লিখুন</span>
                </button>
              </div>

              <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-50 dark:bg-stone-800/60 text-stone-500 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="p-3">ছবি ও শিরোনাম</th>
                      <th className="p-3">বিভাগ / ইউনিয়ন</th>
                      <th className="p-3">ভিউ</th>
                      <th className="p-3">স্ট্যাটাস</th>
                      <th className="p-3 text-right">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                    {news.map((art) => (
                      <tr key={art.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/40">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={art.featuredImage}
                              alt={art.title}
                              className="w-12 h-10 object-cover rounded-lg shrink-0"
                            />
                            <div className="min-w-0 max-w-md">
                              <h4 className="font-bold text-stone-900 dark:text-stone-100 truncate">{art.title}</h4>
                              <span className="text-[10px] text-stone-400">{formatNewsDate(art.publishedAt)}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="text-stone-800 dark:text-stone-200 font-medium">
                            {art.category === 'sakhipur' ? 'সখিপুর সংবাদ' : art.category}
                          </div>
                          {art.union && (
                            <div className="text-[10px] text-amber-600 font-semibold">{art.union}</div>
                          )}
                        </td>
                        <td className="p-3 font-bold text-amber-600">{toBengaliNumber(art.views)}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            art.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                          }`}>
                            {art.status === 'published' ? 'প্রকাশিত' : 'ড্রাফট'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => startEditArticle(art)}
                              className="px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 font-semibold text-xs hover:bg-blue-100"
                            >
                              সম্পাদনা
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('আপনি কি নিশ্চিত যে এই সংবাদটি মুছে ফেলতে চান?')) {
                                  deleteArticle(art.id);
                                }
                              }}
                              className="px-2.5 py-1 rounded bg-red-50 dark:bg-red-950 text-red-600 font-semibold text-xs hover:bg-red-100"
                            >
                              মুছুন
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ADD / EDIT NEWS (WORDPRESS-STYLE PRO EDITOR) */}
          {activeTab === 'add_news' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h2 className="text-xl font-bold font-serif-bn">
                    {editingArticleId ? 'সংবাদ সম্পাদনা করুন' : 'নতুন সংবাদ রচনা ও প্রকাশ'}
                  </h2>
                  <p className="text-xs text-stone-500">বাংলা ফন্ট ও উচ্চ মানসম্পন্ন প্রফেশনাল নিউজ এডিটর</p>
                </div>
                <button
                  onClick={() => setActiveTab('news_list')}
                  className="px-3 py-1.5 rounded-lg bg-stone-200 dark:bg-stone-800 text-xs font-semibold"
                >
                  তালিকায় ফিরে যান
                </button>
              </div>

              {saveSuccessMessage && (
                <div className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-400 text-emerald-900 dark:text-emerald-100 font-bold text-sm flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span>{saveSuccessMessage}</span>
                </div>
              )}

              {/* AI Bengali News Writer Assistant (Admin-Only) */}
              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100 dark:border-stone-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold font-serif-bn text-stone-900 dark:text-stone-100">
                        AI নিউজ রাইটার (বাংলা খসড়া সহায়ক)
                      </h3>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        বিষয় বা কয়েকটি মূল তথ্য দিলে শিরোনাম, সারসংক্ষেপ, পূর্ণাঙ্গ খবর ও SEO ট্যাগ তৈরি হবে
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <textarea
                    rows={3}
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="যেমন: আজ সখিপুর উপজেলা পরিষদ চত্বরে তিন দিনব্যাপী কৃষি ও বৃক্ষমেলা উদ্বোধন হয়েছে। প্রধান অতিথি ছিলেন..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-stone-50 dark:bg-stone-800/70 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-red-600"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-400 mb-1">
                        প্রতিবেদনের ধরন
                      </label>
                      <select
                        value={aiTone}
                        onChange={(e) => setAiTone(e.target.value as 'news' | 'breaking' | 'feature' | 'opinion')}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-medium"
                      >
                        <option value="news">সাধারণ সংবাদ প্রতিবেদন</option>
                        <option value="breaking">ব্রেকিং নিউজ (দ্রুত)</option>
                        <option value="feature">ফিচার প্রতিবেদন</option>
                        <option value="opinion">মতামত / বিশ্লেষণ</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-stone-600 dark:text-stone-400 mb-1">
                        খবরের দৈর্ঘ্য
                      </label>
                      <select
                        value={aiLength}
                        onChange={(e) => setAiLength(e.target.value as 'short' | 'medium' | 'long')}
                        className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-medium"
                      >
                        <option value="short">সংক্ষিপ্ত (১৮০-২৫০ শব্দ)</option>
                        <option value="medium">মাঝারি (৩৫০-৫০০ শব্দ)</option>
                        <option value="long">বিস্তারিত (৬০০-৮৫০ শব্দ)</option>
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={handleGenerateAiNews}
                      disabled={aiLoading}
                      className="w-full px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {aiLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>খবর তৈরি হচ্ছে...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>AI দিয়ে খসড়া লিখুন</span>
                        </>
                      )}
                    </button>
                  </div>

                  {aiError && (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{aiError}</span>
                    </div>
                  )}

                  {aiSuccess && (
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs flex items-start gap-2">
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{aiSuccess}</span>
                    </div>
                  )}
                </div>
              </div>

              <form onSubmit={handleSaveArticle} className="space-y-5">
                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                    সংবাদের মূল শিরোনাম (বাংলায়) *
                  </label>
                  <input
                    type="text"
                    value={newsTitle}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="যেমন: সখিপুরে নতুন শিল্প পার্ক স্থাপনের উদ্যোগ..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-base font-bold font-serif-bn text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-red-600 shadow-xs"
                  />
                </div>

                {/* Auto Slug */}
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1">
                    SEO Friendly URL Slug (অটো জেনারেটেড)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-stone-400">sakhipurnews.com/news/</span>
                    <input
                      type="text"
                      value={newsSlug}
                      onChange={(e) => setNewsSlug(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-mono"
                    />
                  </div>
                </div>

                {/* Categories & Union Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">বিভাগ নির্বাচন করুন *</label>
                    <select
                      value={newsCategory}
                      onChange={(e) => setNewsCategory(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 font-semibold"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">সখিপুর ইউনিয়ন (প্রযোজ্য হলে)</label>
                    <select
                      value={newsUnion}
                      onChange={(e) => setNewsUnion(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    >
                      <option value="">নির্বাচন করুন...</option>
                      {SAKHIPUR_UNION_LABELS.map((unionLabel) => (
                        <option key={unionLabel} value={unionLabel}>{unionLabel}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">উপ-বিভাগ (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      value={newsSubcategory}
                      onChange={(e) => setNewsSubcategory(e.target.value)}
                      placeholder="যেমন: ক্রিকেট, কৃষি, আদালত..."
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                {/* Featured Image & Caption */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold">ফিচার্ড ছবি / থাম্নেল</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newsFeaturedImage}
                        onChange={(e) => {
                          setNewsFeaturedImage(e.target.value);
                          setFeaturedPreviewError(false);
                        }}
                        placeholder="https://... (সরাসরি ছবির লিংক)"
                        required
                        className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                      />
                      <label className="shrink-0 px-3 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingFeatured ? 'আপলোড হচ্ছে...' : 'আপলোড'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingFeatured}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleImageFileUpload(
                              file,
                              'news-images',
                              setNewsFeaturedImage,
                              setUploadingFeatured,
                              setFeaturedUploadError,
                              setFeaturedPreviewError
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    {featuredUploadError && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 font-medium">{featuredUploadError}</p>
                    )}
                    {newsFeaturedImage.trim() && (
                      <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800">
                        {featuredPreviewError ? (
                          <div className="p-3 text-[11px] text-amber-700 dark:text-amber-300">
                            এই লিংক থেকে ছবি লোড করা যাচ্ছে না। সরাসরি `.jpg`, `.png` বা `.webp` ইমেজ লিংক ব্যবহার করুন অথবা ফাইল আপলোড করুন।
                          </div>
                        ) : (
                          <img
                            src={newsFeaturedImage.trim()}
                            alt="থাম্নেল প্রিভিউ"
                            referrerPolicy="no-referrer"
                            className="w-full h-36 object-cover"
                            onError={() => setFeaturedPreviewError(true)}
                            onLoad={() => setFeaturedPreviewError(false)}
                          />
                        )}
                      </div>
                    )}
                    {newsFeaturedImage.startsWith('data:image/') && !featuredPreviewError && (
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                        ছবিটি সফলভাবে কম্প্রেস করে যুক্ত করা হয়েছে।
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-2">ছবির ক্যাপশন ও ক্রেডিট</label>
                    <input
                      type="text"
                      value={newsImageCaption}
                      onChange={(e) => setNewsImageCaption(e.target.value)}
                      placeholder="যেমন: সখিপুরের আনারস বাগান। ছবি: BD NEWS"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                {/* Summary / Lead */}
                <div>
                  <label className="block text-xs font-bold mb-1">সংবাদের সূচনা / লিড প্যারাগ্রাফ</label>
                  <textarea
                    rows={2}
                    value={newsSummary}
                    onChange={(e) => setNewsSummary(e.target.value)}
                    placeholder="সংবাদের মূল সারসংক্ষেপ ২-৩ লাইনে লিখুন..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                  ></textarea>
                </div>

                {/* Full Content */}
                <div>
                  <label className="block text-xs font-bold mb-1">সংবাদের বিস্তারিত বিবরণ *</label>
                  <textarea
                    rows={10}
                    value={newsContent}
                    onChange={(e) => setNewsContent(e.target.value)}
                    placeholder="এখানে পুরো সংবাদটির বিস্তারিত অনুচ্ছেদ অনুযায়ী লিখুন..."
                    required
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 font-hind leading-relaxed"
                  ></textarea>
                </div>

                {/* Author Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">প্রতিবেদকের নাম</label>
                    <input
                      type="text"
                      value={newsAuthorName}
                      onChange={(e) => setNewsAuthorName(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">পদবী / রোল</label>
                    <input
                      type="text"
                      value={newsAuthorRole}
                      onChange={(e) => setNewsAuthorRole(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">অবস্থান / এলাকা</label>
                    <input
                      type="text"
                      value={newsAuthorLocation}
                      onChange={(e) => setNewsAuthorLocation(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                {/* Tags & Flags */}
                <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">ট্যাগসমূহ (কমা দিয়ে আলাদা করুন)</label>
                    <input
                      type="text"
                      value={newsTags}
                      onChange={(e) => setNewsTags(e.target.value)}
                      placeholder="সখিপুর, উন্নয়ন, কৃষি, খেলাধুলা"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <label className="flex items-center gap-2 text-xs font-bold text-red-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isBreaking}
                        onChange={(e) => setIsBreaking(e.target.checked)}
                        className="w-4 h-4 text-red-600 rounded"
                      />
                      <span>ব্রেকিং নিউজ (Live Ticker)</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isHero}
                        onChange={(e) => setIsHero(e.target.checked)}
                        className="w-4 h-4 text-red-600 rounded"
                      />
                      <span>হোমপেজ প্রধান সংবাদ</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isTrending}
                        onChange={(e) => setIsTrending(e.target.checked)}
                        className="w-4 h-4 text-red-600 rounded"
                      />
                      <span>আলোচিত / ট্রেন্ডিং</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-bold text-stone-800 dark:text-stone-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isEditorChoice}
                        onChange={(e) => setIsEditorChoice(e.target.checked)}
                        className="w-4 h-4 text-red-600 rounded"
                      />
                      <span>সম্পাদকের পছন্দ</span>
                    </label>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('news_list')}
                    className="px-5 py-2.5 rounded-xl bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-bold text-xs"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    className="px-7 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-sm shadow-md transition-colors flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingArticleId ? 'সংবাদ আপডেট সংরক্ষণ করুন' : 'সংবাদ প্রকাশ করুন'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: BREAKING NEWS MANAGEMENT */}
          {activeTab === 'breaking' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif-bn">ব্রেকিং নিউজ ও লাইভ টিকার নিয়ন্ত্রণ</h2>
                <p className="text-xs text-stone-500">হোমপেজের শীর্ষে লাল ব্যানারে চলমান সংবাদের তালিকা</p>
              </div>

              {/* Add Breaking Form */}
              <form onSubmit={handleCreateBreaking} className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs flex gap-3">
                <input
                  type="text"
                  value={newBreakingTitle}
                  onChange={(e) => setNewBreakingTitle(e.target.value)}
                  placeholder="নতুন ব্রেকিং খবরের শিরোনাম লিখুন..."
                  required
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl shadow-xs shrink-0"
                >
                  টিকার-এ যোগ করুন
                </button>
              </form>

              {/* List */}
              <div className="space-y-2">
                {breakingNews.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Zap className={`w-4 h-4 shrink-0 ${item.isActive ? 'text-amber-500 fill-amber-500' : 'text-stone-400'}`} />
                      <span className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">{item.title}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleBreakingNews(item.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          item.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {item.isActive ? 'সক্রিয় (Active)' : 'নিষ্ক্রিয়'}
                      </button>

                      <button
                        onClick={() => deleteBreakingNews(item.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif-bn">বিভাগ ও মেনু ব্যবস্থাপনা</h2>
                <p className="text-xs text-stone-500">পোর্টালের মেনু ও ক্যাটাগরি তৈরি বা পুনর্গঠন</p>
              </div>

              {/* Create Category */}
              <form onSubmit={handleCreateCategory} className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="বিভাগের নাম (যেমন: বিজ্ঞান)"
                  required
                  className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                />
                <input
                  type="text"
                  value={newCatSlug}
                  onChange={(e) => setNewCatSlug(e.target.value)}
                  placeholder="Slug (যেমন: science)"
                  className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                />
                <button
                  type="submit"
                  className="py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  + বিভাগ যুক্ত করুন
                </button>
              </form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between shadow-xs"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100">{c.name}</h4>
                      <span className="text-[10px] text-stone-400 font-mono">/{c.slug}</span>
                    </div>
                    {c.slug !== 'home' && c.slug !== 'sakhipur' && (
                      <button
                        onClick={() => deleteCategory(c.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: ADS & ADSTERRA */}
          {activeTab === 'ads' && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif-bn">Adsterra ও বিজ্ঞাপন কোড ব্যবস্থাপনা</h2>
                <p className="text-xs text-stone-500">
                  এখান থেকে Adsterra-এর সকল বিজ্ঞাপন কোড (Popunder, Social Bar, Native Banner, ব্যানার সাইজসমূহ এবং Direct Link) বসিয়ে চালু/বন্ধ করতে পারবেন।
                </p>
              </div>

              {/* Adsterra All-Formats Integration Form */}
              <form
                onSubmit={handleSaveAdsterra}
                className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-stone-900 dark:to-stone-800 border-2 border-amber-300 dark:border-amber-700/60 shadow-sm space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-amber-600" />
                    <div>
                      <h3 className="text-base font-bold font-serif-bn text-amber-950 dark:text-amber-300">
                        Adsterra সকল অ্যাড কোড সেটিংস
                      </h3>
                      <p className="text-[11px] text-amber-900/75 dark:text-amber-400/80">
                        সংরক্ষণ করলে কোডগুলো স্বয়ংক্রিয়ভাবে Firestore-এ সেভ হয়ে লাইভ সাইটে চালু হবে
                      </p>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>সব সংরক্ষণ করুন</span>
                  </button>
                </div>

                {adsterraSuccess && (
                  <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-400 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Adsterra-এর সকল বিজ্ঞাপন কোড সফলভাবে সংরক্ষিত হয়েছে!</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4">
                  {(
                    [
                      {
                        toggleKey: 'popunderEnabled',
                        codeKey: 'popunderCode',
                        title: '1. Popunder Script',
                        hint: 'সম্পূর্ণ ওয়েবসাইটে ব্যাকগ্রাউন্ডে কাজ করবে (Adsterra থেকে পাওয়া <script> কোড পেস্ট করুন)'
                      },
                      {
                        toggleKey: 'socialBarEnabled',
                        codeKey: 'socialBarCode',
                        title: '2. Social Bar Script',
                        hint: 'পুরো ওয়েবসাইটে ফ্লোটিং নোটিফিকেশন/বার বিজ্ঞাপন হিসেবে দেখাবে'
                      },
                      {
                        toggleKey: 'nativeBannerEnabled',
                        codeKey: 'nativeBannerCode',
                        title: '3. Native Banner Code',
                        hint: 'হোমপেজ ও সংবাদের বিস্তারিত পাতার মধ্যবর্তী স্থানে দেখাবে (div + script সহ পুরো কোড দিন)'
                      },
                      {
                        toggleKey: 'banner728x90Enabled',
                        codeKey: 'banner728x90Code',
                        title: '4. Banner 728×90 (Leaderboard)',
                        hint: 'ডেস্কটপে হেডারের নিচে এবং ফুটারের উপরে দেখাবে'
                      },
                      {
                        toggleKey: 'banner468x60Enabled',
                        codeKey: 'banner468x60Code',
                        title: '5. Banner 468×60 (Classic Banner)',
                        hint: 'সংবাদ ও নিবন্ধের মাঝখানে দেখাবে'
                      },
                      {
                        toggleKey: 'banner300x250Enabled',
                        codeKey: 'banner300x250Code',
                        title: '6. Banner 300×250 (Medium Rectangle)',
                        hint: 'সাইডবারের উপরের বিজ্ঞাপন বক্সে দেখাবে'
                      },
                      {
                        toggleKey: 'banner320x50Enabled',
                        codeKey: 'banner320x50Code',
                        title: '7. Banner 320×50 (Mobile Banner)',
                        hint: 'মোবাইল স্ক্রিনে টপ ও ফুটার ব্যানার স্থানে দেখাবে'
                      },
                      {
                        toggleKey: 'banner160x600Enabled',
                        codeKey: 'banner160x600Code',
                        title: '8. Banner 160×600 (Skyscraper)',
                        hint: 'সাইডবারের নিচের লম্বা বিজ্ঞাপন স্থানে দেখাবে'
                      }
                    ] as const
                  ).map((item) => {
                    const isActive = adsterraDraft[item.toggleKey];
                    return (
                      <div
                        key={item.codeKey}
                        className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-950/70 border border-amber-200 dark:border-stone-700 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <label className="text-xs font-bold text-stone-900 dark:text-stone-100 block">
                              {item.title}
                            </label>
                            <span className="text-[11px] text-stone-500 dark:text-stone-400">
                              {item.hint}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setAdsterraDraft({
                                ...adsterraDraft,
                                [item.toggleKey]: !isActive
                              })
                            }
                            className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${
                              isActive
                                ? 'bg-emerald-600 text-white'
                                : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                            }`}
                          >
                            {isActive ? 'সক্রিয় (Active)' : 'বন্ধ (Disabled)'}
                          </button>
                        </div>
                        <textarea
                          rows={3}
                          value={adsterraDraft[item.codeKey]}
                          onChange={(e) =>
                            setAdsterraDraft({
                              ...adsterraDraft,
                              [item.codeKey]: e.target.value
                            })
                          }
                          className="w-full p-2.5 text-xs font-mono rounded-xl bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700"
                          placeholder="<script type='text/javascript'>...</script>"
                        ></textarea>
                      </div>
                    );
                  })}

                  {/* 9. Direct Link / Smartlink */}
                  <div className="p-3.5 rounded-xl bg-white/80 dark:bg-stone-950/70 border border-amber-200 dark:border-stone-700 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label className="text-xs font-bold text-stone-900 dark:text-stone-100 block">
                          9. Direct Link / Smartlink
                        </label>
                        <span className="text-[11px] text-stone-500 dark:text-stone-400">
                          সাইডবারে একটি স্পন্সরড কার্ড হিসেবে দেখানো হবে (https:// সহ সম্পূর্ণ লিংক দিন)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setAdsterraDraft({
                            ...adsterraDraft,
                            directLinkEnabled: !adsterraDraft.directLinkEnabled
                          })
                        }
                        className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${
                          adsterraDraft.directLinkEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {adsterraDraft.directLinkEnabled ? 'সক্রিয় (Active)' : 'বন্ধ (Disabled)'}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={adsterraDraft.directLinkUrl}
                        onChange={(e) =>
                          setAdsterraDraft({ ...adsterraDraft, directLinkUrl: e.target.value })
                        }
                        placeholder="https://www.highperformanceformat.com/..."
                        className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700"
                      />
                      <input
                        type="text"
                        value={adsterraDraft.directLinkLabel}
                        onChange={(e) =>
                          setAdsterraDraft({ ...adsterraDraft, directLinkLabel: e.target.value })
                        }
                        placeholder="বাটনের লেখা (যেমন: স্পন্সরড অফার দেখুন)"
                        className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-stone-950 border border-stone-300 dark:border-stone-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>সকল Adsterra কোড সংরক্ষণ করুন</span>
                  </button>
                  <span className="text-[11px] text-amber-900/75 dark:text-amber-300/75">
                    সক্রিয় Adsterra কোডগুলো নিচের ব্যানার স্লটের ওপরে অগ্রাধিকার পাবে।
                  </span>
                </div>
              </form>

              {/* Local / Custom Slot Banners */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold font-serif-bn">ওয়েবসাইটের ব্যানার বিজ্ঞাপন স্লটসমূহ (কাস্টম ছবি বা HTML/JS কোড)</h3>
                  <p className="text-xs text-stone-500">
                    প্রতিটি প্লেসমেন্টে চাইলে ছবির বিজ্ঞাপন অথবা আলাদা Adsterra HTML/JS কোড বসাতে পারবেন।
                  </p>
                </div>

                {ads.map((ad) => {
                  const isCodeMode = ad.type === 'html_code' || ad.type === 'adsterra_banner';
                  return (
                    <div key={ad.id} className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-xs text-stone-900 dark:text-stone-100">{ad.title}</h4>
                          <span className="text-[10px] text-stone-400 font-mono">[{ad.placement}]</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateAdConfig(ad.id, { type: isCodeMode ? 'image_link' : 'html_code' })
                            }
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 flex items-center gap-1"
                          >
                            {isCodeMode ? <ImageIcon className="w-3 h-3" /> : <Code className="w-3 h-3" />}
                            <span>{isCodeMode ? 'ছবি ও লিংক মোড' : 'HTML/JS কোড মোড'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => updateAdConfig(ad.id, { isActive: !ad.isActive })}
                            className={`px-3 py-1 rounded-lg text-xs font-bold ${
                              ad.isActive ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                            }`}
                          >
                            {ad.isActive ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                          </button>
                        </div>
                      </div>

                      {isCodeMode ? (
                        <div>
                          <label className="block text-[11px] font-semibold mb-1">কাস্টম Adsterra / HTML-JS কোড</label>
                          <textarea
                            rows={3}
                            value={ad.customHtml || ''}
                            onChange={(e) => updateAdConfig(ad.id, { customHtml: e.target.value })}
                            placeholder="<script type='text/javascript'>...</script>"
                            className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                          ></textarea>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold mb-1">বিজ্ঞাপন ছবির URL</label>
                            <input
                              type="text"
                              value={ad.imageUrl || ''}
                              onChange={(e) => updateAdConfig(ad.id, { imageUrl: e.target.value })}
                              className="w-full px-3 py-1.5 text-xs rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold mb-1">টার্গেট লিংক (Click URL)</label>
                            <input
                              type="text"
                              value={ad.targetUrl || ''}
                              onChange={(e) => updateAdConfig(ad.id, { targetUrl: e.target.value })}
                              className="w-full px-3 py-1.5 text-xs rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 7: MEDIA (VIDEOS & PHOTOS) */}
          {activeTab === 'media' && (
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Videos Section */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold font-serif-bn">ভিডিও সংবাদ ব্যবস্থাপনা</h2>
                  <p className="text-xs text-stone-500">ইউটিউব ভিডিও যোগ ও পরিচালনা</p>
                </div>

                <form onSubmit={handleAddVideo} className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={newVideoTitle}
                    onChange={(e) => setNewVideoTitle(e.target.value)}
                    placeholder="ভিডিওর শিরোনাম"
                    required
                    className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                  />
                  <input
                    type="text"
                    value={newVideoId}
                    onChange={(e) => setNewVideoId(e.target.value)}
                    placeholder="YouTube Video ID (যেমন: dQw4w9WgXcQ)"
                    required
                    className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 font-mono"
                  />
                  <button
                    type="submit"
                    className="py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    + ভিডিও যোগ করুন
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {videos.map((vid) => (
                    <div key={vid.id} className="p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2">
                      <h4 className="text-xs font-bold line-clamp-1">{vid.title}</h4>
                      <p className="text-[10px] text-stone-400 font-mono">ID: {vid.youtubeId}</p>
                      <button
                        onClick={() => deleteVideoNews(vid.id)}
                        className="text-[11px] text-red-600 hover:underline font-semibold"
                      >
                        মুছে ফেলুন
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photos Section */}
              <div className="space-y-4 pt-6 border-t border-stone-200 dark:border-stone-800">
                <div>
                  <h2 className="text-xl font-bold font-serif-bn">ছবির গ্যালারি ব্যবস্থাপনা</h2>
                  <p className="text-xs text-stone-500">ফটোগ্রাফি ও অ্যালবাম সংযোজন</p>
                </div>

                <form onSubmit={handleAddPhoto} className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newPhotoTitle}
                    onChange={(e) => setNewPhotoTitle(e.target.value)}
                    placeholder="ছবির শিরোনাম"
                    required
                    className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                  />
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={newPhotoUrl}
                        onChange={(e) => {
                          setNewPhotoUrl(e.target.value);
                          setPhotoPreviewError(false);
                        }}
                        placeholder="ছবির সরাসরি লিংক (URL)"
                        required
                        className="flex-1 px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                      />
                      <label className="shrink-0 px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer flex items-center gap-1 transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingPhoto ? '...' : 'আপলোড'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingPhoto}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            handleImageFileUpload(
                              file,
                              'gallery-images',
                              setNewPhotoUrl,
                              setUploadingPhoto,
                              setPhotoUploadError,
                              setPhotoPreviewError
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    {photoUploadError && (
                      <p className="text-[11px] text-red-600 dark:text-red-400">{photoUploadError}</p>
                    )}
                    {newPhotoUrl.trim() && (
                      <div className="rounded-lg overflow-hidden border border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800">
                        {photoPreviewError ? (
                          <p className="p-2 text-[11px] text-amber-700 dark:text-amber-300">
                            লিংক থেকে ছবি লোড করা যাচ্ছে না—সরাসরি ইমেজ লিংক দিন।
                          </p>
                        ) : (
                          <img
                            src={newPhotoUrl.trim()}
                            alt="গ্যালারি প্রিভিউ"
                            referrerPolicy="no-referrer"
                            className="w-full h-24 object-cover"
                            onError={() => setPhotoPreviewError(true)}
                            onLoad={() => setPhotoPreviewError(false)}
                          />
                        )}
                      </div>
                    )}
                    {newPhotoUrl.startsWith('data:image/') && !photoPreviewError && (
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                        ছবিটি সফলভাবে যুক্ত করা হয়েছে।
                      </p>
                    )}
                  </div>
                  <input
                    type="text"
                    value={newPhotoCaption}
                    onChange={(e) => setNewPhotoCaption(e.target.value)}
                    placeholder="ক্যাপশন ও বর্ণনা"
                    className="px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newPhotographer}
                      onChange={(e) => setNewPhotographer(e.target.value)}
                      placeholder="ফটোগ্রাফার"
                      className="w-1/2 px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-xs"
                    >
                      + ফটো যোগ করুন
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB 8: POLL */}
          {activeTab === 'poll' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif-bn">পাঠক মতামত জরিপ পরিচালনা</h2>
                <p className="text-xs text-stone-500">অনলাইন ভোটিং প্রশ্ন ও অপশন হালনাগাদ</p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4 shadow-xs">
                <div>
                  <label className="block text-xs font-bold mb-1">বর্তমান প্রশ্ন</label>
                  <p className="p-3 bg-stone-50 dark:bg-stone-800 rounded-xl text-sm font-semibold">
                    {activePoll.question}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold">ভোটের ফলাফল</h4>
                  {activePoll.options.map((opt, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs p-2 rounded bg-stone-50 dark:bg-stone-800">
                      <span>{opt.text}</span>
                      <span className="font-bold">{toBengaliNumber(opt.votes)} ভোট</span>
                    </div>
                  ))}
                  <div className="text-xs text-stone-400 pt-2">
                    সর্বমোট ভোট: <span className="font-bold">{toBengaliNumber(activePoll.totalVotes)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div>
                <h2 className="text-xl font-bold font-serif-bn">পোর্টাল ও এসইও (SEO) সেটিংস</h2>
                <p className="text-xs text-stone-500">ওয়েবসাইটের নাম, সম্পাদকীয় তথ্য ও মেটা ট্যাগ</p>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4 p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">পোর্টালের নাম</label>
                    <input
                      type="text"
                      value={editSettings.siteTitle}
                      onChange={(e) => setEditSettings({ ...editSettings, siteTitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">ট্যাগলাইন</label>
                    <input
                      type="text"
                      value={editSettings.siteSubtitle}
                      onChange={(e) => setEditSettings({ ...editSettings, siteSubtitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-sm ring-1 ring-stone-200 dark:ring-stone-700 shrink-0">
                    <img
                      src={editSettings.logoUrl || DEFAULT_LOGO_URL}
                      alt="পোর্টাল লোগো প্রিভিউ"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 w-full space-y-1">
                    <label className="block text-xs font-bold">পোর্টালের লোগো (Logo URL / Path)</label>
                    <input
                      type="text"
                      value={editSettings.logoUrl || ''}
                      onChange={(e) => setEditSettings({ ...editSettings, logoUrl: e.target.value })}
                      placeholder={DEFAULT_LOGO_URL}
                      className="w-full px-3 py-2 text-xs font-mono rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                {/* Live Site Color Theme Selector */}
                <div className="p-4 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 space-y-3">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-red-600 shrink-0" />
                    <div>
                      <h3 className="text-xs font-bold">ওয়েবসাইটের রঙের থিম (Color Theme)</h3>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400">
                        যেকোনো থিমে ক্লিক করলে সাথে সাথে প্রিভিউ দেখাবে—স্থায়ী করতে নিচে সেভ করুন
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {SITE_THEMES.map((theme) => {
                      const active = (editSettings.themeId || 'classic-red') === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            setEditSettings({ ...editSettings, themeId: theme.id });
                            document.documentElement.dataset.theme = theme.id;
                          }}
                          className={`text-left p-3 rounded-xl border-2 transition-all ${
                            active
                              ? 'bg-white dark:bg-stone-900 shadow-sm'
                              : 'bg-white/70 dark:bg-stone-900/50 border-stone-200 dark:border-stone-700 hover:border-stone-400'
                          }`}
                          style={active ? { borderColor: theme.primaryHex } : undefined}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <div className="flex items-center gap-1">
                              <span
                                className="w-5 h-5 rounded-full shadow-xs border border-white/60"
                                style={{ backgroundColor: theme.primaryHex }}
                              />
                              <span
                                className="w-3.5 h-3.5 rounded-full shadow-xs border border-white/60 -ml-1.5"
                                style={{ backgroundColor: theme.secondaryHex }}
                              />
                            </div>
                            {active && (
                              <span
                                className="text-[10px] font-bold px-1.5 py-0.5 rounded text-white"
                                style={{ backgroundColor: theme.primaryHex }}
                              >
                                সক্রিয়
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
                            {theme.name}
                          </div>
                          <div className="text-[10px] text-stone-500 dark:text-stone-400 leading-tight mt-0.5">
                            {theme.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">এসইও মেটা ডেসক্রিপশন (Meta Description)</label>
                  <textarea
                    rows={2}
                    value={editSettings.metaDescription}
                    onChange={(e) => setEditSettings({ ...editSettings, metaDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                  ></textarea>
                </div>

                {settingsSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-400 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>পোর্টালের সামগ্রিক সেটিংস, যোগাযোগের ঠিকানা ও ফোন নম্বর সফলভাবে সংরক্ষিত হয়েছে!</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold mb-1">কার্যালয় ও যোগাযোগের ঠিকানা (Office Address)</label>
                  <input
                    type="text"
                    value={editSettings.contactAddress || ''}
                    onChange={(e) => setEditSettings({ ...editSettings, contactAddress: e.target.value })}
                    placeholder="সখিপুর, শালগ্রামপুর রোড, সখিপুর, টাঙ্গাইল"
                    className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">যোগাযোগ ফোন / মোবাইল নম্বর</label>
                    <input
                      type="text"
                      value={editSettings.contactPhone || ''}
                      onChange={(e) => setEditSettings({ ...editSettings, contactPhone: e.target.value })}
                      placeholder="০১৭৬৮৬৬১৮২৩/০১৭৭৮৯৪৩৯৯৬"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">যোগাযোগ ইমেইল (Contact Email)</label>
                    <input
                      type="text"
                      value={editSettings.contactEmail || ''}
                      onChange={(e) => setEditSettings({ ...editSettings, contactEmail: e.target.value })}
                      placeholder="contact@sakhipurnews.com, niloychowdhury724@gmail.com"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">ভারপ্রাপ্ত সম্পাদক ও প্রকাশক</label>
                    <input
                      type="text"
                      value={editSettings.editorName}
                      onChange={(e) => setEditSettings({ ...editSettings, editorName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">হোয়াটসঅ্যাপ নম্বর</label>
                    <input
                      type="text"
                      value={editSettings.whatsappNumber || ''}
                      onChange={(e) => setEditSettings({ ...editSettings, whatsappNumber: e.target.value })}
                      placeholder="+8801768661823"
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">ফেসবুক পেজ লিংক</label>
                    <input
                      type="url"
                      value={editSettings.facebookUrl}
                      onChange={(e) => setEditSettings({ ...editSettings, facebookUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">ইউটিউব চ্যানেল লিংক</label>
                    <input
                      type="url"
                      value={editSettings.youtubeUrl}
                      onChange={(e) => setEditSettings({ ...editSettings, youtubeUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-700 hover:bg-red-800 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  সেটিংস সংরক্ষণ করুন
                </button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
