// Convert English numbers to Bengali numerals
export function toBengaliNumber(num: number | string | undefined | null): string {
  if (num === undefined || num === null) return '০';
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/[0-9]/g, (w) => banglaDigits[+w]);
}

// Convert Bengali numerals to English numbers
export function toEnglishNumber(str: string): string {
  const banglaDigits: { [key: string]: string } = {
    '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
    '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9'
  };
  return str.replace(/[০-৯]/g, (w) => banglaDigits[w] || w);
}

// Days in Bengali
export const BENGALI_DAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

// Months in Bengali (Gregorian)
export const BENGALI_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

// Bengali Traditional Months
export const BANGLA_SEASONS = [
  'বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 
  'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'
];

/**
 * Approximate Bengali Calendar Date from Gregorian Date
 */
export function getBanglaCalendarDate(date: Date = new Date()): { day: number; month: string; year: number } {
  const d = date.getDate();
  const m = date.getMonth(); // 0 = Jan
  const y = date.getFullYear();

  // Simple approximation for Bengali Calendar (starts mid-April ~ 14th)
  // Bengali Year offset = Gregorian Year - 593 (before mid April) or 593 (after mid April)
  let banglaYear = y - 593;
  let banglaMonth = 0;
  let banglaDay = 1;

  if (m === 0) { // Jan
    if (d < 15) { banglaMonth = 8; banglaDay = d + 16; } // Poush
    else { banglaMonth = 9; banglaDay = d - 14; } // Magh
  } else if (m === 1) { // Feb
    if (d < 14) { banglaMonth = 9; banglaDay = d + 17; }
    else { banglaMonth = 10; banglaDay = d - 13; } // Falgun
  } else if (m === 2) { // Mar
    if (d < 15) { banglaMonth = 10; banglaDay = d + 15; }
    else { banglaMonth = 11; banglaDay = d - 14; } // Chaitra
  } else if (m === 3) { // Apr
    if (d < 14) { banglaMonth = 11; banglaDay = d + 17; }
    else { banglaMonth = 0; banglaDay = d - 13; banglaYear++; } // Boishakh
  } else if (m === 4) { // May
    if (d < 15) { banglaMonth = 0; banglaDay = d + 17; }
    else { banglaMonth = 1; banglaDay = d - 14; } // Joishtho
  } else if (m === 5) { // Jun
    if (d < 15) { banglaMonth = 1; banglaDay = d + 17; }
    else { banglaMonth = 2; banglaDay = d - 14; } // Asharh
  } else if (m === 6) { // Jul
    if (d < 16) { banglaMonth = 2; banglaDay = d + 16; }
    else { banglaMonth = 3; banglaDay = d - 15; } // Srabon
  } else if (m === 7) { // Aug
    if (d < 16) { banglaMonth = 3; banglaDay = d + 16; }
    else { banglaMonth = 4; banglaDay = d - 15; } // Bhadra
  } else if (m === 8) { // Sep
    if (d < 16) { banglaMonth = 4; banglaDay = d + 16; }
    else { banglaMonth = 5; banglaDay = d - 15; } // Ashwin
  } else if (m === 9) { // Oct
    if (d < 16) { banglaMonth = 5; banglaDay = d + 15; }
    else { banglaMonth = 6; banglaDay = d - 15; } // Kartik
  } else if (m === 10) { // Nov
    if (d < 15) { banglaMonth = 6; banglaDay = d + 16; }
    else { banglaMonth = 7; banglaDay = d - 14; } // Agrahayan
  } else { // Dec
    if (d < 15) { banglaMonth = 7; banglaDay = d + 16; }
    else { banglaMonth = 8; banglaDay = d - 14; } // Poush
  }

  return {
    day: banglaDay,
    month: BANGLA_SEASONS[banglaMonth] || 'ভাদ্র',
    year: banglaYear,
  };
}

/**
 * Format Full Header Date in Bengali (e.g. মঙ্গলবার, ১ সেপ্টেম্বর ২০২৬ | ১৭ ভাদ্র ১৪৩৩ বঙ্গাব্দ)
 */
export function getFormattedBengaliDate(date: Date = new Date()): string {
  const dayName = BENGALI_DAYS[date.getDay()];
  const day = toBengaliNumber(date.getDate());
  const month = BENGALI_MONTHS[date.getMonth()];
  const year = toBengaliNumber(date.getFullYear());
  
  const banglaDate = getBanglaCalendarDate(date);
  const banglaDayStr = toBengaliNumber(banglaDate.day);
  const banglaYearStr = toBengaliNumber(banglaDate.year);

  return `${dayName}, ${day} ${month} ${year} | ${banglaDayStr} ${banglaDate.month} ${banglaYearStr} বঙ্গাব্দ`;
}

/**
 * Format Publish Date for News Article
 */
export function formatNewsDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const day = toBengaliNumber(date.getDate());
    const month = BENGALI_MONTHS[date.getMonth()];
    const year = toBengaliNumber(date.getFullYear());

    let hours = date.getHours();
    const minutes = date.getMinutes();
    const isPM = hours >= 12;
    const period = isPM ? 'অপরাহ্ন' : 'পূর্বাহ্ন';
    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;

    const timeStr = `${toBengaliNumber(hours)}:${toBengaliNumber(minutes.toString().padStart(2, '0'))} ${period}`;
    return `${day} ${month} ${year}, ${timeStr}`;
  } catch {
    return dateString;
  }
}

/**
 * Relative time in Bengali (e.g. ৫ মিনিট আগে, ২ ঘণ্টা আগে, গতকাল)
 */
export function getRelativeBengaliTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    
    if (diffMs < 0) return 'এইমাত্র';
    
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffSec < 60) {
      return 'এইমাত্র';
    }
    if (diffMin < 60) {
      return `${toBengaliNumber(diffMin)} মিনিট আগে`;
    }
    if (diffHour < 24) {
      return `${toBengaliNumber(diffHour)} ঘণ্টা আগে`;
    }
    if (diffDay === 1) {
      return 'গতকাল';
    }
    if (diffDay < 7) {
      return `${toBengaliNumber(diffDay)} দিন আগে`;
    }
    
    return formatNewsDate(dateString);
  } catch {
    return dateString;
  }
}

/**
 * Estimate reading time in Bengali
 */
export function calculateReadingTime(text: string): string {
  if (!text) return '১ মিনিট পাঠ';
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 150));
  return `${toBengaliNumber(minutes)} মিনিট পাঠ`;
}

/**
 * Auto-generate URL-friendly slug
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\u0980-\u09FF\s-]/g, '') // Keep bengali chars and latin alphanumeric
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'news-article';
}
