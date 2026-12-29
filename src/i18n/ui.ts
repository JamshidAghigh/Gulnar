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
    siteName: 'Gulnar Aqiq Jafarzade',
    tagline: 'Şərqşünas',
    description: 'Klassik Şərq ədəbiyyatına dair məqalələr, kitablar və dəklamasiyalar.',
    navArticles: 'Məqalələr',
    navRecitations: 'Deklamasiyalar',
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
    emptyRecitations: 'Hələ deklamasiya yoxdur.',
    allYears: 'Hamısı',
    langName: 'Azərbaycanca',
    museumName: 'Nizami Gəncəvi adına Milli Azərbaycan ədəbiyyatı Muzeyi',
    personName: 'Gulnar Aqiq Jafarzade',
    personRole: 'Rəqəmsallaşdırma, əlyazmaların tədqiqi və nəşr resursları şöbəsinin müdiri',
    footer: '© Gulnar Aqiq Jafarzade — Şərqşünas',
    notFound: 'Səhifə tapılmadı',
    notFoundBody: 'Axtardığınız səhifə mövcud deyil və ya köçürülüb.',
    goHome: 'Ana səhifəyə qayıt',
  },
  fa: {
    siteName: 'گلنار عقیق جعفرزاده',
    tagline: 'شرق‌شناس',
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
    museumName: 'موزه‌ی ملی ادبیات آذربایجان به نام نظامی گنجوی',
    personName: 'گلنار عقیق جعفرزاده',
    personRole: 'مدیر بخش دیجیتال‌سازی، پژوهش و انتشار منابع نسخه‌های خطی',
    footer: '© گلنار عقیق جعفرزاده — شرق‌شناس',
    notFound: 'صفحه پیدا نشد',
    notFoundBody: 'صفحه‌ای که می‌خواهید وجود ندارد یا جابه‌جا شده است.',
    goHome: 'بازگشت به صفحه‌ی اصلی',
  },
  ru: {
    siteName: 'Гюльнар Агиг Джафарзаде',
    tagline: 'Востоковед',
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
    museumName: 'Национальный музей азербайджанской литературы имени Низами Гянджеви',
    personName: 'Гюльнар Агиг Джафарзаде',
    personRole: 'Заведующая отделом цифровизации, исследования и публикации рукописных ресурсов',
    footer: '© Гюльнар Агиг Джафарзаде — Востоковед',
    notFound: 'Страница не найдена',
    notFoundBody: 'Запрошенная страница не существует или была перемещена.',
    goHome: 'На главную',
  },
  en: {
    siteName: 'Gulnar Aqiq Jafarzade',
    tagline: 'Orientalist',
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
    museumName: 'The National museum of Azerbaijan literature, named after Nizami Ganjavi',
    personName: 'Gulnar Aqiq Jafarzade',
    personRole: 'Head of the Department of Digitalization, Manuscript Research and Publication Resources',
    footer: '© Gulnar Aqiq Jafarzade — Orientalist',
    notFound: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has moved.',
    goHome: 'Back to home',
  },
  tr: {
    siteName: 'Gülnar Akik Caferzade',
    tagline: 'Şarkiyatçı',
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
    museumName: 'Nizami Gencevi adına Milli Azerbaycan Edebiyatı Müzesi',
    personName: 'Gülnar Akik Caferzade',
    personRole: 'Dijitalleştirme, El Yazması Araştırmaları ve Yayın Kaynakları Şubesi Müdürü',
    footer: '© Gülnar Akik Caferzade — Şarkiyatçı',
    notFound: 'Sayfa bulunamadı',
    notFoundBody: 'Aradığınız sayfa mevcut değil veya taşınmış.',
    goHome: 'Ana sayfaya dön',
  },
};
