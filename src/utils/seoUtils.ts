import { NewsArticle, SiteSettings, Category } from '../types';
import { InfoPageDefinition } from '../data/infoPagesData';
import { DEFAULT_LOGO_URL } from '../data/initialData';

export const SITE_BASE_URL = 'https://news-bd-five.vercel.app';

const DEFAULT_PUBLIC_IMAGE = `${SITE_BASE_URL}${DEFAULT_LOGO_URL}`;

const getPublicOrigin = (): string => {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('https://')) {
    return window.location.origin;
  }
  return SITE_BASE_URL;
};

const toPublicImageUrl = (url?: string): string => {
  if (!url || url.startsWith('data:')) {
    return DEFAULT_PUBLIC_IMAGE;
  }
  if (url.startsWith('https://') || url.startsWith('http://')) {
    return url;
  }
  if (url.startsWith('/')) {
    return `${getPublicOrigin()}${url}`;
  }
  return DEFAULT_PUBLIC_IMAGE;
};

const truncateDescription = (text: string, maxLength = 160): string => {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 3).trim()}...`;
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string): void => {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const removeMeta = (attr: 'name' | 'property', key: string): void => {
  if (typeof document === 'undefined') return;
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
};

const setCanonical = (href: string): void => {
  if (typeof document === 'undefined') return;
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const setJsonLd = (id: string, data: Record<string, unknown> | null): void => {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = (existing as HTMLScriptElement | null) || document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
};

export const getArticlePath = (article: Pick<NewsArticle, 'slug' | 'id'>): string =>
  `/news/${encodeURIComponent(article.slug || article.id)}`;

export const getArticleShareUrl = (article: Pick<NewsArticle, 'slug' | 'id'>): string =>
  `${getPublicOrigin()}${getArticlePath(article)}`;

export const getRouteSlugFromPath = (
  pathname: string
): { type: 'article' | 'category'; value: string } | null => {
  const clean = pathname.replace(/\/+$/, '');
  if (clean.startsWith('/news/')) {
    const raw = clean.slice('/news/'.length);
    if (!raw) return null;
    try {
      return { type: 'article', value: decodeURIComponent(raw) };
    } catch {
      return { type: 'article', value: raw };
    }
  }
  if (clean.startsWith('/category/')) {
    const raw = clean.slice('/category/'.length);
    if (!raw) return null;
    try {
      return { type: 'category', value: decodeURIComponent(raw) };
    } catch {
      return { type: 'category', value: raw };
    }
  }
  return null;
};

export const applyHomeSeo = (settings: SiteSettings): void => {
  const siteTitle = settings.siteTitle || 'BD NEWS';
  const subtitle = settings.siteSubtitle || 'সঠিক খবর, সবার আগে';
  const title = `${siteTitle} | ${subtitle}`;
  const description = truncateDescription(
    settings.metaDescription ||
      'বাংলাদেশ ও সখিপুরের সর্বশেষ তাজা খবর, রাজনীতি, খেলাধুলা, কৃষি ও আন্তর্জাতিক সংবাদের আধুনিক অনলাইন নিউজ পোর্টাল।'
  );
  const canonical = `${SITE_BASE_URL}/`;
  const logoUrl = toPublicImageUrl(settings.logoUrl);

  document.title = title;
  setCanonical(canonical);
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', settings.metaKeywords || '');
  upsertMeta('name', 'author', `${siteTitle} সম্পাদকীয় বিভাগ`);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', logoUrl);
  upsertMeta('property', 'og:site_name', siteTitle);

  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', logoUrl);

  removeMeta('property', 'article:published_time');
  removeMeta('property', 'article:modified_time');
  removeMeta('property', 'article:section');
  removeMeta('property', 'article:author');

  setJsonLd('dynamic-news-article-schema', null);
  setJsonLd('dynamic-breadcrumb-schema', null);
};

export const applyCategorySeo = (category: Category | undefined, slug: string, settings: SiteSettings): void => {
  const siteTitle = settings.siteTitle || 'BD NEWS';
  const catName = category?.name || slug;
  const title = `${catName} সংবাদ | ${siteTitle}`;
  const description = truncateDescription(
    `${catName} বিভাগের সর্বশেষ তাজা খবর, বিশ্লেষণ ও বিশেষ প্রতিবেদন পড়ুন ${siteTitle}-এ।`
  );
  const canonical = `${SITE_BASE_URL}/category/${encodeURIComponent(slug)}`;
  const logoUrl = toPublicImageUrl(settings.logoUrl);

  document.title = title;
  setCanonical(canonical);
  upsertMeta('name', 'description', description);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', logoUrl);

  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', logoUrl);

  removeMeta('property', 'article:published_time');
  removeMeta('property', 'article:modified_time');
  removeMeta('property', 'article:section');
  removeMeta('property', 'article:author');

  setJsonLd('dynamic-news-article-schema', null);
  setJsonLd('dynamic-breadcrumb-schema', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteTitle,
        item: `${SITE_BASE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: catName,
        item: canonical
      }
    ]
  });
};

export const applyInfoPageSeo = (page: InfoPageDefinition, settings: SiteSettings): void => {
  const siteTitle = settings.siteTitle || 'BD NEWS';
  const title = `${page.shortLabel} | ${siteTitle}`;
  const description = truncateDescription(page.summary || page.subtitle);
  const canonical = `${SITE_BASE_URL}${page.path}`;
  const logoUrl = toPublicImageUrl(settings.logoUrl);

  document.title = title;
  setCanonical(canonical);
  upsertMeta('name', 'description', description);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', logoUrl);

  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', logoUrl);

  removeMeta('property', 'article:published_time');
  removeMeta('property', 'article:modified_time');
  removeMeta('property', 'article:section');
  removeMeta('property', 'article:author');

  setJsonLd('dynamic-news-article-schema', null);
  setJsonLd('dynamic-breadcrumb-schema', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteTitle,
        item: `${SITE_BASE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.shortLabel,
        item: canonical
      }
    ]
  });
};

export const applyArticleSeo = (
  article: NewsArticle,
  categoryName: string,
  settings: SiteSettings
): void => {
  const siteTitle = settings.siteTitle || 'BD NEWS';
  const title = `${article.title} | ${siteTitle}`;
  const description = truncateDescription(article.summary || article.content || article.title);
  const canonical = `${SITE_BASE_URL}${getArticlePath(article)}`;
  const imageUrl = toPublicImageUrl(article.featuredImage);
  const logoUrl = toPublicImageUrl(settings.logoUrl);
  const authorName = article.author?.name || `${siteTitle} প্রতিবেদক`;
  const modifiedAt = article.updatedAt || article.publishedAt;

  document.title = title;
  setCanonical(canonical);
  upsertMeta('name', 'description', description);
  if (article.tags && article.tags.length > 0) {
    upsertMeta('name', 'keywords', article.tags.join(', '));
  }
  upsertMeta('name', 'author', authorName);

  upsertMeta('property', 'og:type', 'article');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:title', article.title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', imageUrl);
  upsertMeta('property', 'og:site_name', siteTitle);
  upsertMeta('property', 'article:published_time', article.publishedAt);
  upsertMeta('property', 'article:modified_time', modifiedAt);
  upsertMeta('property', 'article:section', categoryName);
  upsertMeta('property', 'article:author', authorName);

  upsertMeta('name', 'twitter:title', article.title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', imageUrl);

  setJsonLd('dynamic-news-article-schema', {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical
    },
    headline: article.title,
    description,
    image: [imageUrl],
    datePublished: article.publishedAt,
    dateModified: modifiedAt,
    author: {
      '@type': 'Person',
      name: authorName
    },
    publisher: {
      '@type': 'NewsMediaOrganization',
      name: siteTitle,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl
      }
    },
    articleSection: categoryName,
    keywords: (article.tags || []).join(', '),
    inLanguage: 'bn'
  });

  setJsonLd('dynamic-breadcrumb-schema', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteTitle,
        item: `${SITE_BASE_URL}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryName,
        item: `${SITE_BASE_URL}/category/${encodeURIComponent(article.category)}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: canonical
      }
    ]
  });
};
