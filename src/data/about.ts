import type { Locale } from '../i18n/ui';

export type AboutRow = { label: string; value: string };

export const about: Record<
  Locale,
  {
    bioTitle: string;
    bioText: string;
    experienceTitle: string;
    experience: AboutRow[];
    educationTitle: string;
    education: AboutRow[];
    contactTitle: string;
  }
> = {
  az: {
    bioTitle: 'Bioqrafiya',
    bioText:
      'Gulnar Aqiq Jafarzade klassik Şərq ədəbiyyatı, xüsusilə Qacarlar dövrünün ədəbi mühiti üzrə tədqiqatçıdır. Onun elmi marağının mərkəzində Fətəli şah Qacarın poetik irsi, şahzadə şairlərin yaradıcılığı və Nizami ənənələrinin sonrakı ədəbiyyatlarda davamı dayanır. O, eyni zamanda əlyazmaların rəqəmsallaşdırılması və elmi dövriyyəyə gətirilməsi ilə məşğul olur.',
    experienceTitle: 'Peşəkar fəaliyyət',
    experience: [
      { label: 'Vəzifə', value: 'Azərbaycan Respublikası Mədəniyyət Nazirliyi, Nizami Gəncəvi adına Milli Azərbaycan ədəbiyyatı Muzeyi — Rəqəmsallaşdırma, əlyazmaların tədqiqi və nəşr resursları şöbəsinin müdiri' },
      { label: 'Pedaqoji fəaliyyət', value: 'Bakı Avrasiya Universiteti, Xarici dil və ədəbiyyat kafedrası — Fars dili tədrisi' },
    ],
    educationTitle: 'Təhsil',
    education: [
      { label: 'Bakalavr', value: 'Bakı Dövlət Universiteti, Şərqşünaslıq fakültəsi, Fars dili və ədəbiyyatı ixtisası (1998)' },
      { label: 'Magistr', value: 'Bakı Dövlət Universiteti, Şərqşünaslıq fakültəsi, Fars dili və ədəbiyyatı ixtisası (2000)' },
      { label: 'PhD', value: 'Filologiya üzrə fəlsəfə doktoru —<br />Dünya ədəbiyyatı / İran ədəbiyyatı (5718.01) və Azərbaycan ədəbiyyatı (5716.01) ixtisası üzrə (2021)' },
      { label: 'Dissertasiya', value: '“Fətəli şah Qacarın poetik irsi və şahzadə şairlər”' },
    ],
    contactTitle: 'Əlaqə',
  },
  en: {
    bioTitle: 'Biography',
    bioText:
      'Gulnar Aqiq Jafarzade is a researcher of classical Eastern literature, with a particular focus on the literary milieu of the Qajar period. Her work centres on the poetic heritage of Fath-Ali Shah Qajar, the poetry of the prince poets, and the continuation of the Nizami tradition in later literatures. She is also engaged in the digitisation of manuscripts and their introduction into scholarly circulation.',
    experienceTitle: 'Professional Experience',
    experience: [
      { label: 'Position', value: 'Ministry of Culture of the Republic of Azerbaijan, Nizami Ganjavi National Museum of Azerbaijani Literature — Head of the Department of Digitalization, Manuscript Research and Publication Resources' },
      { label: 'Teaching', value: 'Baku Eurasian University, Department of Foreign Language and Literature — Persian language teaching' },
    ],
    educationTitle: 'Education',
    education: [
      { label: 'Bachelor', value: 'Baku State University, Faculty of Oriental Studies, Persian Language and Literature (1998)' },
      { label: 'Master', value: 'Baku State University, Faculty of Oriental Studies, Persian Language and Literature (2000)' },
      { label: 'PhD', value: 'Doctor of Philosophy in Philology —<br />World Literature / Iranian Literature (5718.01) and Azerbaijani Literature (5716.01) (2021)' },
      { label: 'Dissertation', value: '“The Poetic Heritage of Fath-Ali Shah Qajar and the Prince Poets”' },
    ],
    contactTitle: 'Contact',
  },
  tr: {
    bioTitle: 'Biyografi',
    bioText:
      'Gülnar Akik Caferzade, klasik Doğu edebiyatı, özellikle de Kaçar dönemi edebî ortamı üzerine çalışan bir araştırmacıdır. Çalışmalarının merkezinde Feteli Şah Kaçar’ın şiir mirası, şehzade şairlerin eserleri ve Nizami geleneğinin sonraki edebiyatlarda sürmesi yer alır. El yazmalarının dijitalleştirilmesi ve bilimsel dolaşıma kazandırılmasıyla da ilgilenmektedir.',
    experienceTitle: 'Mesleki Deneyim',
    experience: [
      { label: 'Görev', value: 'Azerbaycan Cumhuriyeti Kültür Bakanlığı, Nizami Gencevi adına Milli Azerbaycan Edebiyatı Müzesi — Dijitalleştirme, El Yazması Araştırmaları ve Yayın Kaynakları Şubesi Müdürü' },
      { label: 'Öğretim', value: 'Bakü Avrasya Üniversitesi, Yabancı Dil ve Edebiyat Bölümü — Farsça öğretimi' },
    ],
    educationTitle: 'Eğitim',
    education: [
      { label: 'Lisans', value: 'Bakü Devlet Üniversitesi, Şarkiyat Fakültesi, Fars Dili ve Edebiyatı (1998)' },
      { label: 'Yüksek Lisans', value: 'Bakü Devlet Üniversitesi, Şarkiyat Fakültesi, Fars Dili ve Edebiyatı (2000)' },
      { label: 'Doktora', value: 'Filoloji alanında felsefe doktoru —<br />Dünya Edebiyatı / İran Edebiyatı (5718.01) ve Azerbaycan Edebiyatı (5716.01) (2021)' },
      { label: 'Tez', value: '“Feteli Şah Kaçar’ın Şiir Mirası ve Şehzade Şairler”' },
    ],
    contactTitle: 'İletişim',
  },
  ru: {
    bioTitle: 'Биография',
    bioText:
      'Гюльнар Агиг Джафарзаде — исследователь классической литературы Востока, уделяющая особое внимание литературной среде каджарского периода. В центре её работы — поэтическое наследие Фетх-Али шаха Каджара, творчество поэтов-шахзаде и продолжение низамиевской традиции в последующих литературах. Она также занимается цифровизацией рукописей и введением их в научный оборот.',
    experienceTitle: 'Профессиональная деятельность',
    experience: [
      { label: 'Должность', value: 'Министерство культуры Азербайджанской Республики, Национальный музей азербайджанской литературы имени Низами Гянджеви — заведующая отделом цифровизации, исследования и публикации рукописных ресурсов' },
      { label: 'Преподавание', value: 'Бакинский Евразийский университет, кафедра иностранного языка и литературы — преподавание персидского языка' },
    ],
    educationTitle: 'Образование',
    education: [
      { label: 'Бакалавриат', value: 'Бакинский государственный университет, факультет востоковедения, персидский язык и литература (1998)' },
      { label: 'Магистратура', value: 'Бакинский государственный университет, факультет востоковедения, персидский язык и литература (2000)' },
      { label: 'PhD', value: 'Доктор философии по филологии —<br />мировая литература / иранская литература (5718.01) и азербайджанская литература (5716.01) (2021)' },
      { label: 'Диссертация', value: '«Поэтическое наследие Фетх-Али шаха Каджара и поэты-шахзаде»' },
    ],
    contactTitle: 'Контакты',
  },
  fa: {
    bioTitle: 'زندگی‌نامه',
    bioText:
      'گلنار عقیق جعفرزاده پژوهشگر ادبیات کلاسیک شرق است و تمرکز اصلی‌اش بر فضای ادبی دوره‌ی قاجار است. محور کارهای او میراث شعری فتحعلی‌شاه قاجار، سروده‌های شاعران شاهزاده، و تداوم سنت نظامی در ادبیات پس از اوست. او همچنین در دیجیتال‌سازی نسخه‌های خطی و آوردن آن‌ها به چرخه‌ی پژوهش علمی فعالیت می‌کند.',
    experienceTitle: 'فعالیت حرفه‌ای',
    experience: [
      { label: 'سمت', value: 'وزارت فرهنگ جمهوری آذربایجان، موزه‌ی ملی ادبیات آذربایجان به نام نظامی گنجوی — مدیر بخش دیجیتال‌سازی، پژوهش و انتشار منابع نسخه‌های خطی' },
      { label: 'تدریس', value: 'دانشگاه اوراسیای باکو، گروه زبان و ادبیات خارجی — تدریس زبان فارسی' },
    ],
    educationTitle: 'تحصیلات',
    education: [
      { label: 'کارشناسی', value: 'دانشگاه دولتی باکو، دانشکده‌ی شرق‌شناسی، رشته‌ی زبان و ادبیات فارسی (۱۹۹۸)' },
      { label: 'کارشناسی ارشد', value: 'دانشگاه دولتی باکو، دانشکده‌ی شرق‌شناسی، رشته‌ی زبان و ادبیات فارسی (۲۰۰۰)' },
      { label: 'دکتری', value: 'دکترای فلسفه در رشته‌ی فیلولوژی —<br />ادبیات جهان / ادبیات ایران (۵۷۱۸.۰۱) و ادبیات آذربایجان (۵۷۱۶.۰۱) (۲۰۲۱)' },
      { label: 'رساله', value: '«میراث شعری فتحعلی‌شاه قاجار و شاعران شاهزاده»' },
    ],
    contactTitle: 'تماس',
  },
};
