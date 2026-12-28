import type { Locale } from '../i18n/ui';

export type AboutRow = { label: string; value: string };

export const about: Record<Locale, { title: string; contactTitle: string; rows: AboutRow[] }> = {
  az: {
    title: 'Təhsil və elmi fəaliyyət',
    contactTitle: 'Əlaqə',
    rows: [
      { label: 'Bakalavr', value: 'Bakı Dövlət Universiteti, Şərqşünaslıq fakültəsi, Fars dili və ədəbiyyatı ixtisası (1998)' },
      { label: 'Magistr', value: 'Bakı Dövlət Universiteti, Şərqşünaslıq fakültəsi, Fars dili və ədəbiyyatı ixtisası (2000)' },
      { label: 'PhD', value: 'Filologiya üzrə fəlsəfə doktoru — Dünya ədəbiyyatı / İran ədəbiyyatı (5718.01) və <br /> Azərbaycan ədəbiyyatı (5716.01) ixtisası üzrə (2021)' },
      { label: 'Dissertasiya', value: '“Fətəli şah Qacarın poetik irsi və şahzadə şairlər”' },
      { label: 'Vəzifə', value: 'Azərbaycan Respublikası Mədəniyyət Nazirliyi, Nizami Gəncəvi adına Milli Azərbaycan ədəbiyyatı Muzeyi — <br /> Rəqəmsallaşdırma, əlyazmaların tədqiqi və nəşr resursları şöbəsinin müdiri' },
      { label: 'Pedaqoji fəaliyyət', value: 'Bakı Avrasiya Universiteti, Xarici dil və ədəbiyyat kafedrası — Fars dili tədrisi' },
    ],
  },
  en: {
    title: 'Education and Academic Activity',
    contactTitle: 'Contact',
    rows: [
      { label: 'Bachelor', value: 'Baku State University, Faculty of Oriental Studies, Persian Language and Literature (1998)' },
      { label: 'Master', value: 'Baku State University, Faculty of Oriental Studies, Persian Language and Literature (2000)' },
      { label: 'PhD', value: 'Doctor of Philosophy in Philology — World Literature / Iranian Literature (5718.01) and <br /> Azerbaijani Literature (5716.01) (2021)' },
      { label: 'Dissertation', value: '“The Poetic Heritage of Fath-Ali Shah Qajar and the Prince Poets”' },
      { label: 'Position', value: 'Ministry of Culture of the Republic of Azerbaijan, Nizami Ganjavi National Museum of Azerbaijani Literature — <br /> Head of the Department of Digitalization, Manuscript Research and Publication Resources' },
      { label: 'Teaching', value: 'Baku Eurasian University, Department of Foreign Language and Literature — Persian language teaching' },
    ],
  },
  tr: {
    title: 'Eğitim ve Bilimsel Faaliyet',
    contactTitle: 'İletişim',
    rows: [
      { label: 'Lisans', value: 'Bakü Devlet Üniversitesi, Şarkiyat Fakültesi, Fars Dili ve Edebiyatı (1998)' },
      { label: 'Yüksek Lisans', value: 'Bakü Devlet Üniversitesi, Şarkiyat Fakültesi, Fars Dili ve Edebiyatı (2000)' },
      { label: 'Doktora', value: 'Filoloji alanında felsefe doktoru — Dünya Edebiyatı / İran Edebiyatı (5718.01) ve <br /> Azerbaycan Edebiyatı (5716.01) (2021)' },
      { label: 'Tez', value: '“Feteli Şah Kaçar’ın Şiir Mirası ve Şehzade Şairler”' },
      { label: 'Görev', value: 'Azerbaycan Cumhuriyeti Kültür Bakanlığı, Nizami Gencevi adına Milli Azerbaycan Edebiyatı Müzesi — <br /> Dijitalleştirme, El Yazması Araştırmaları ve Yayın Kaynakları Şubesi Müdürü' },
      { label: 'Öğretim', value: 'Bakü Avrasya Üniversitesi, Yabancı Dil ve Edebiyat Bölümü — Farsça öğretimi' },
    ],
  },
  ru: {
    title: 'Образование и научная деятельность',
    contactTitle: 'Контакты',
    rows: [
      { label: 'Бакалавриат', value: 'Бакинский государственный университет, факультет востоковедения, персидский язык и литература (1998)' },
      { label: 'Магистратура', value: 'Бакинский государственный университет, факультет востоковедения, персидский язык и литература (2000)' },
      { label: 'PhD', value: 'Доктор философии по филологии — мировая литература / иранская литература (5718.01) и <br /> азербайджанская литература (5716.01) (2021)' },
      { label: 'Диссертация', value: '«Поэтическое наследие Фетх-Али шаха Каджара и поэты-шахзаде»' },
      { label: 'Должность', value: 'Министерство культуры Азербайджанской Республики, Национальный музей азербайджанской литературы имени Низами Гянджеви — <br /> заведующая отделом цифровизации, исследования и публикации рукописных ресурсов' },
      { label: 'Преподавание', value: 'Бакинский Евразийский университет, кафедра иностранного языка и литературы — преподавание персидского языка' },
    ],
  },
  fa: {
    title: 'تحصیلات و فعالیت علمی',
    contactTitle: 'تماس',
    rows: [
      { label: 'کارشناسی', value: 'دانشگاه دولتی باکو، دانشکده‌ی شرق‌شناسی، رشته‌ی زبان و ادبیات فارسی (۱۹۹۸)' },
      { label: 'کارشناسی ارشد', value: 'دانشگاه دولتی باکو، دانشکده‌ی شرق‌شناسی، رشته‌ی زبان و ادبیات فارسی (۲۰۰۰)' },
      { label: 'دکتری', value: 'دکترای فلسفه در رشته‌ی فیلولوژی — ادبیات جهان / ادبیات ایران (۵۷۱۸.۰۱) <br />  و ادبیات آذربایجان (۵۷۱۶.۰۱) (۲۰۲۱)' },
      { label: 'رساله', value: '«میراث شعری فتحعلی‌شاه قاجار و شاعران شاهزاده»' },
      { label: 'سمت', value: 'وزارت فرهنگ جمهوری آذربایجان، موزه‌ی ملی ادبیات آذربایجان به نام نظامی گنجوی — <br /> مدیر بخش دیجیتال‌سازی، پژوهش و انتشار منابع نسخه‌های خطی' },
      { label: 'تدریس', value: 'دانشگاه اوراسیای باکو، گروه زبان و ادبیات خارجی — تدریس زبان فارسی' },
    ],
  },
};
