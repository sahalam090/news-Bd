export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  subcategory?: string;
  featuredImage: string;
  imageCaption?: string;
  additionalImages?: string[];
  youtubeVideoId?: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
    location?: string;
  };
  publishedAt: string;
  updatedAt?: string;
  status: 'published' | 'draft' | 'archived';
  views: number;
  tags: string[];
  isBreaking?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isEditorChoice?: boolean;
  isHero?: boolean;
  union?: string; // For Sakhipur local unions
}

export interface Category {
  id: string;
  name: string;
  nameEn: string;
  slug: string;
  color?: string;
  icon?: string;
  order: number;
  subcategories?: string[];
}

export interface BreakingNews {
  id: string;
  title: string;
  linkUrl?: string;
  articleId?: string;
  createdAt: string;
  isActive: boolean;
  priority: number;
}

export interface Comment {
  id: string;
  articleId: string;
  userName: string;
  userEmail?: string;
  commentText: string;
  createdAt: string;
  likes: number;
  status: 'approved' | 'pending' | 'rejected';
}

export interface VideoNews {
  id: string;
  title: string;
  youtubeId: string;
  thumbnailUrl?: string;
  duration?: string;
  publishedAt: string;
  views?: number;
  category?: string;
}

export interface PhotoStory {
  id: string;
  title: string;
  imageUrl: string;
  caption: string;
  photographer: string;
  publishedAt: string;
  location?: string;
}

export interface AdConfiguration {
  id: string;
  placement: 'header_top' | 'sidebar_square' | 'in_article' | 'footer_banner' | 'popup_banner';
  title: string;
  type: 'image_link' | 'html_code' | 'adsterra_banner';
  imageUrl?: string;
  targetUrl?: string;
  customHtml?: string;
  isActive: boolean;
  impressions: number;
  clicks: number;
}

export interface AdsterraScripts {
  popunderEnabled: boolean;
  popunderCode: string;
  socialBarEnabled: boolean;
  socialBarCode: string;
  nativeBannerEnabled: boolean;
  nativeBannerCode: string;
  banner728x90Enabled: boolean;
  banner728x90Code: string;
  banner468x60Enabled: boolean;
  banner468x60Code: string;
  banner300x250Enabled: boolean;
  banner300x250Code: string;
  banner320x50Enabled: boolean;
  banner320x50Code: string;
  banner160x600Enabled: boolean;
  banner160x600Code: string;
  directLinkEnabled: boolean;
  directLinkUrl: string;
  directLinkLabel: string;
}

export type SiteThemeId = 'classic-red' | 'bangla-green' | 'royal-blue' | 'editorial-gold';

export type InfoPageId =
  | 'about-us'
  | 'privacy-policy'
  | 'confidentiality-policy'
  | 'terms-and-conditions';

export interface SiteSettings {
  siteTitle: string;
  siteSubtitle: string;
  metaDescription: string;
  metaKeywords: string;
  editorName: string;
  publisherName: string;
  registrationNumber: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  facebookUrl: string;
  youtubeUrl: string;
  telegramUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
  logoUrl?: string;
  themeId?: SiteThemeId;
  breakingNewsEnabled: boolean;
  weatherLocation: string;
}

export interface OpinionPoll {
  id: string;
  question: string;
  options: {
    text: string;
    votes: number;
  }[];
  totalVotes: number;
  createdAt: string;
  isActive: boolean;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor' | 'reporter';
}
