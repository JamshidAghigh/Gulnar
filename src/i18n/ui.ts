export const LOCALES = ['az', 'fa', 'ru', 'en', 'tr'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'az';

type Strings = {
  siteName: string;
  tagline: string;
  description: string;
  navArticles: string;
  navRecitations: string;
  navDialogues: string;
  navBooks: string;
  readMore: string;
  download: string;
  viewOnline: string;
  listen: string;
  summaryLabel: string;
  publishedOn: string;
  availableIn: string;
  backToList: string;
  emptyArticles: string;
  emptyRecitations: string;
  allYears: string;
  langName: string;
  museumName: string;
  personName: string;
  personRole: string;
  footer: string;
  notFound: string;
  notFoundBody: string;
  goHome: string;
};

export const ui: Record<Locale, Strings> = {
  az: {
    siteName: 'Gülnar',
    tagline: 'Klassik Şərq ədəbiyyatı',
    description: 'Klassik Şərq ədəbiyyatına dair məqalələr, kitablar və dəklamasiyalar.',
    navArticles: 'Məqalələr',
    navRecitations: 'Dəklamasiyalar',
    navDialogues: 'Dialoqlar',
    navBooks: 'Kitablar',
    readMore: 'Məqaləni oxu',
    download: 'Yüklə',
    viewOnline: 'Onlayn oxu',
    listen: 'Dinlə',
    summaryLabel: 'Xülasə',
    publishedOn: 'Dərc olunub',
    availableIn: 'Digər dillərdə',
    backToList: 'Bütün məqalələr',
    emptyArticles: 'Hələ məqalə yoxdur.',
    emptyRecitations: 'Hələ dəklamasiya yoxdur.',
    allYears: 'Hamısı',
    langName: 'Azərbaycanca',
    museumName: 'Nizami adına Milli Azərbaycan Ədəbiyyatı Muzeyi',
    personName: 'Gulnar Aqiq Jafarzade',
    personRole: 'Rəqəmsallaşdırma və əlyazmaların tədqiqi və nəşr resursları şöbəsinin müdiri',
    footer: '© Gülnar — klassik Şərq ədəbiyyatı',
    notFound: 'Səhifə tapılmadı',
    notFoundBody: 'Axtardığınız səhifə mövcud deyil və ya köçürülüb.',
    goHome: 'Ana səhifəyə qayıt',
  },
  fa: {
    siteName: 'گلنار',
    tagline: 'ادبیات کلاسیک شرق',
    description: 'مقاله‌ها، کتاب‌ها و دکلمه‌هایی درباره‌ی ادبیات کلاسیک شرق.',
    navArticles: 'مقاله‌ها',
    navRecitations: 'دکلمه‌ها',
    navDialogues: 'دیالوگ‌ها',
    navBooks: 'کتاب‌ها',
    readMore: 'خواندن مقاله',
    download: 'دانلود',
    viewOnline: 'مشاهده‌ی آنلاین',
    listen: 'شنیدن',
    summaryLabel: 'خلاصه',
    publishedOn: 'انتشار',
    availableIn: 'به زبان‌های دیگر',
    backToList: 'همه‌ی مقاله‌ها',
    emptyArticles: 'هنوز مقاله‌ای منتشر نشده است.',
    emptyRecitations: 'هنوز دکلمه‌ای منتشر نشده است.',
    allYears: 'همه',
    langName: 'فارسی',
    museumName: 'موزه‌ی ملی ادبیات آذربایجان به نام نظامی',
    personName: 'گلنار عقیق جعفرزاده',
    personRole: 'مدیر بخش دیجیتال‌سازی و پژوهش و انتشار منابع نسخه‌های خطی',
    footer: '© گلنار — ادبیات کلاسیک شرق',
    notFound: 'صفحه پیدا نشد',
    notFoundBody: 'صفحه‌ای که می‌خواهید وجود ندارد یا جابه‌جا شده است.',
    goHome: 'بازگشت به صفحه‌ی اصلی',
  },
  ru: {
    siteName: 'Гюльнар',
    tagline: 'Классическая литература Востока',
    description: 'Статьи, книги и декламации о классической литературе Востока.',
    navArticles: 'Статьи',
    navRecitations: 'Декламации',
    navDialogues: 'Диалоги',
    navBooks: 'Книги',
    readMore: 'Читать статью',
    download: 'Скачать',
    viewOnline: 'Читать онлайн',
    listen: 'Слушать',
    summaryLabel: 'Краткое содержание',
    publishedOn: 'Опубликовано',
    availableIn: 'На других языках',
    backToList: 'Все статьи',
    emptyArticles: 'Статей пока нет.',
    emptyRecitations: 'Декламаций пока нет.',
    allYears: 'Все',
    langName: 'Русский',
    museumName: 'Национальный музей азербайджанской литературы имени Низами',
    personName: 'Гюльнар Агиг Джафарзаде',
    personRole: 'Заведующая отделом цифровизации, исследования и публикации рукописных ресурсов',
    footer: '© Гюльнар — классическая литература Востока',
    notFound: 'Страница не найдена',
    notFoundBody: 'Запрошенная страница не существует или была перемещена.',
    goHome: 'На главную',
  },
  en: {
    siteName: 'Gulnar',
    tagline: 'Classical literature of the East',
    description: 'Articles, books and recitations on classical Eastern literature.',
    navArticles: 'Articles',
    navRecitations: 'Recitations',
    navDialogues: 'Dialogues',
    navBooks: 'Books',
    readMore: 'Read the article',
    download: 'Download',
    viewOnline: 'Read online',
    listen: 'Listen',
    summaryLabel: 'Summary',
    publishedOn: 'Published',
    availableIn: 'Also available in',
    backToList: 'All articles',
    emptyArticles: 'No articles yet.',
    emptyRecitations: 'No recitations yet.',
    allYears: 'All',
    langName: 'English',
    museumName: 'Nizami Museum of Azerbaijani Literature',
    personName: 'Gulnar Aqiq Jafarzade',
    personRole: 'Head of the Department of Digitalization and Research and Publication of Manuscript Resources',
    footer: '© Gulnar — classical literature of the East',
    notFound: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has moved.',
    goHome: 'Back to home',
  },
  tr: {
    siteName: 'Gülnar',
    tagline: 'Klasik Doğu edebiyatı',
    description: 'Klasik Doğu edebiyatı üzerine makaleler, kitaplar ve deklamasyonlar.',
    navArticles: 'Makaleler',
    navRecitations: 'Deklamasyonlar',
    navDialogues: 'Diyaloglar',
    navBooks: 'Kitaplar',
    readMore: 'Makaleyi oku',
    download: 'İndir',
    viewOnline: 'Çevrimiçi oku',
    listen: 'Dinle',
    summaryLabel: 'Özet',
    publishedOn: 'Yayın tarihi',
    availableIn: 'Diğer dillerde',
    backToList: 'Tüm makaleler',
    emptyArticles: 'Henüz makale yok.',
    emptyRecitations: 'Henüz deklamasyon yok.',
    allYears: 'Tümü',
    langName: 'Türkçe',
    museumName: 'Nizami Azerbaycan Edebiyatı Müzesi',
    personName: 'Gülnar Akik Caferzade',
    personRole: 'Dijitalleştirme ve El Yazmalarının Araştırılması ve Yayın Kaynakları Şubesi Müdürü',
    footer: '© Gülnar — klasik Doğu edebiyatı',
    notFound: 'Sayfa bulunamadı',
    notFoundBody: 'Aradığınız sayfa mevcut değil veya taşınmış.',
    goHome: 'Ana sayfaya dön',
  },
};
