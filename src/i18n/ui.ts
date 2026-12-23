export const LOCALES = ['az', 'fa', 'ru', 'en', 'tr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'az';

type Strings = {
  siteName: string;
  tagline: string;
  description: string;
  navArticles: string;
  navRecitations: string;
  readMore: string;
  download: string;
  listen: string;
  summaryLabel: string;
  publishedOn: string;
  availableIn: string;
  backToList: string;
  emptyArticles: string;
  emptyRecitations: string;
  langName: string;
  footer: string;
  notFound: string;
  notFoundBody: string;
  goHome: string;
};

export const ui: Record<Locale, Strings> = {
  az: {
    siteName: 'Gülnar',
    tagline: 'Klassik Şərq ədəbiyyatı',
    description:
      'Klassik Şərq ədəbiyyatına dair məqalələr, kitablar və dəklamasiyalar. Azərbaycanca, farsça, rusca, ingiliscə və türkcə.',
    navArticles: 'Məqalələr',
    navRecitations: 'Dəklamasiyalar',
    readMore: 'Məqaləni oxu',
    download: 'PDF yüklə',
    listen: 'Dinlə',
    summaryLabel: 'Xülasə',
    publishedOn: 'Dərc olunub',
    availableIn: 'Digər dillərdə',
    backToList: 'Bütün məqalələr',
    emptyArticles: 'Hələ məqalə yoxdur.',
    emptyRecitations: 'Hələ dəklamasiya yoxdur.',
    langName: 'Azərbaycanca',
    footer: '© Gülnar — klassik Şərq ədəbiyyatı',
    notFound: 'Səhifə tapılmadı',
    notFoundBody: 'Axtardığınız səhifə mövcud deyil və ya köçürülüb.',
    goHome: 'Ana səhifəyə qayıt',
  },
  fa: {
    siteName: 'گلنار',
    tagline: 'ادبیات کلاسیک شرق',
    description:
      'مقاله‌ها، کتاب‌ها و دکلمه‌هایی درباره‌ی ادبیات کلاسیک شرق. به آذری، فارسی، روسی، انگلیسی و ترکی استانبولی.',
    navArticles: 'مقاله‌ها',
    navRecitations: 'دکلمه‌ها',
    readMore: 'خواندن مقاله',
    download: 'دانلود PDF',
    listen: 'شنیدن',
    summaryLabel: 'خلاصه',
    publishedOn: 'انتشار',
    availableIn: 'به زبان‌های دیگر',
    backToList: 'همه‌ی مقاله‌ها',
    emptyArticles: 'هنوز مقاله‌ای منتشر نشده است.',
    emptyRecitations: 'هنوز دکلمه‌ای منتشر نشده است.',
    langName: 'فارسی',
    footer: '© گلنار — ادبیات کلاسیک شرق',
    notFound: 'صفحه پیدا نشد',
    notFoundBody: 'صفحه‌ای که می‌خواهید وجود ندارد یا جابه‌جا شده است.',
    goHome: 'بازگشت به صفحه‌ی اصلی',
  },
  ru: {
    siteName: 'Гюльнар',
    tagline: 'Классическая литература Востока',
    description:
      'Статьи, книги и декламации о классической литературе Востока. На азербайджанском, персидском, русском, английском и турецком.',
    navArticles: 'Статьи',
    navRecitations: 'Декламации',
    readMore: 'Читать статью',
    download: 'Скачать PDF',
    listen: 'Слушать',
    summaryLabel: 'Краткое содержание',
    publishedOn: 'Опубликовано',
    availableIn: 'На других языках',
    backToList: 'Все статьи',
    emptyArticles: 'Статей пока нет.',
    emptyRecitations: 'Декламаций пока нет.',
    langName: 'Русский',
    footer: '© Гюльнар — классическая литература Востока',
    notFound: 'Страница не найдена',
    notFoundBody: 'Запрошенная страница не существует или была перемещена.',
    goHome: 'На главную',
  },
  en: {
    siteName: 'Gulnar',
    tagline: 'Classical literature of the East',
    description:
      'Articles, books and recitations on classical Eastern literature. In Azerbaijani, Persian, Russian, English and Turkish.',
    navArticles: 'Articles',
    navRecitations: 'Recitations',
    readMore: 'Read the article',
    download: 'Download PDF',
    listen: 'Listen',
    summaryLabel: 'Summary',
    publishedOn: 'Published',
    availableIn: 'Also available in',
    backToList: 'All articles',
    emptyArticles: 'No articles yet.',
    emptyRecitations: 'No recitations yet.',
    langName: 'English',
    footer: '© Gulnar — classical literature of the East',
    notFound: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has moved.',
    goHome: 'Back to home',
  },
  tr: {
    siteName: 'Gülnar',
    tagline: 'Klasik Doğu edebiyatı',
    description:
      'Klasik Doğu edebiyatı üzerine makaleler, kitaplar ve deklamasyonlar. Azerice, Farsça, Rusça, İngilizce ve Türkçe.',
    navArticles: 'Makaleler',
    navRecitations: 'Deklamasyonlar',
    readMore: 'Makaleyi oku',
    download: 'PDF indir',
    listen: 'Dinle',
    summaryLabel: 'Özet',
    publishedOn: 'Yayın tarihi',
    availableIn: 'Diğer dillerde',
    backToList: 'Tüm makaleler',
    emptyArticles: 'Henüz makale yok.',
    emptyRecitations: 'Henüz deklamasyon yok.',
    langName: 'Türkçe',
    footer: '© Gülnar — klasik Doğu edebiyatı',
    notFound: 'Sayfa bulunamadı',
    notFoundBody: 'Aradığınız sayfa mevcut değil veya taşınmış.',
    goHome: 'Ana sayfaya dön',
  },
};
