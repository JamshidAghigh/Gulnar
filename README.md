# Gülnar / گلنار — سایت ادبیات کلاسیک شرق

سایت استاتیک چندزبانه برای مقاله‌ها، کتاب‌ها و دکلمه‌ها.
بدون پایگاه داده، بدون پرداخت، بدون بخش تعاملی — فقط فایل‌های HTML که یک‌جا منتشر می‌شوند.

## زبان‌ها

| زبان | آدرس |
| --- | --- |
| آذری (پیش‌فرض) | `/` و `/articles/<slug>/` |
| فارسی | `/fa/` |
| روسی | `/ru/` |
| انگلیسی | `/en/` |
| ترکی استانبولی | `/tr/` |

فارسی خودکار راست‌به‌چپ نمایش داده می‌شود.

## اجرا روی کامپیوتر خودتان

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # خروجی در پوشه dist/
```

## افزودن یک مقاله‌ی جدید

۱. برای هر زبان یک فایل Markdown بسازید در مسیر `src/content/articles/<lang>/<slug>.md`
   مثلاً `src/content/articles/az/attar.md` و `src/content/articles/fa/attar.md`.

۲. بالای فایل (frontmatter) این فیلدها را پر کنید:

```yaml
---
lang: az                      # az | fa | ru | en | tr
translationKey: attar         # برای همه‌ی ترجمه‌های یک مقاله یکسان باشد
title: Əttar və "Məntiq-ut-Teyr"
summary: خلاصه‌ی مقاله — همین متن در صفحه‌ی اصلی نمایش داده می‌شود.
author: Gülnar
date: 2026-12-20
tags: [Əttar, klassik ədəbiyyat]
pdf: /downloads/attar-az.pdf          # اختیاری
audio: /audio/attar-az.mp3            # اختیاری
audioLabel: Dəklamasiya               # اختیاری
draft: false
---
```

۳. متن کامل مقاله را زیر `---` بنویسید. همین متن در صفحه‌ی مقاله نمایش داده می‌شود.

**نکته:** `translationKey` چیزی است که ترجمه‌ها را به هم وصل می‌کند. اگر مقاله‌ای فقط به آذری منتشر شود مشکلی نیست — در صفحه‌ی آن مقاله فقط زبان‌های موجود لینک می‌شوند.

## افزودن فایل دانلودی (PDF)

فایل را در `public/downloads/` بگذارید و در frontmatter بنویسید:

```yaml
pdf: /downloads/attar-az.pdf
```

اگر فیلد `pdf` خالی باشد، دکمه‌ی دانلود نمایش داده نمی‌شود.

## افزودن دکلمه (صدا)

دو راه دارید:

**الف) فایل کوچک و کم‌تعداد** — فایل MP3 را در `public/audio/` بگذارید و بنویسید `audio: /audio/attar-az.mp3`.

**ب) آرشیو بزرگ‌تر (پیشنهادشده)** — یک باکت R2 بسازید، دسترسی عمومی (r2.dev یا دامنه‌ی اختصاصی) را روشن کنید و آدرس کامل فایل را بگذارید:

```yaml
audio: https://audio.gulnar.az/attar-az.mp3
```

R2 در پلن رایگان ۱۰ گیگابایت فضا و ترافیک خروجی رایگان دارد.

هر مقاله‌ای که فیلد `audio` داشته باشد خودکار در صفحه‌ی «دکلمه‌ها» هم فهرست می‌شود.

## انتشار روی Cloudflare

### راه اول — آپلود از داشبورد (بدون Git)

۱. `npm run build`
۲. داشبورد → Workers & Pages → Create → **Upload your static files**
۳. پوشه‌ی `dist/` را بکشید و رها کنید.

### راه دوم — اتصال به GitHub (انتشار خودکار)

کد را در یک مخزن GitHub بگذارید، سپس در همان صفحه‌ی Create گزینه‌ی **Import a repository** را بزنید:

- Build command: `npm run build`
- Output directory: `dist`

از آن پس هر push یک انتشار تازه می‌سازد.

### راه سوم — Wrangler

```bash
npm run build
npx wrangler deploy
```

## دامنه‌ی اختصاصی

اگر دامنه‌ای مثل `gulnar.az` دارید، در تنظیمات پروژه → Domains آن را وصل کنید.
در `astro.config.mjs` مقدار `site` را هم به آدرس نهایی تغییر دهید (برای لینک canonical).

## ساختار پروژه

```
src/
  content/articles/<lang>/<slug>.md   ← مقاله‌ها
  components/pages/                   ← قالب صفحه‌ها
  components/LangSwitcher.astro       ← انتخاب زبان
  components/AudioPlayer.astro        ← پخش‌کننده‌ی دکلمه
  i18n/ui.ts                          ← همه‌ی متن‌های ثابت سایت
  lib/articles.ts                     ← توابع کمکی
  layouts/Base.astro                  ← قالب کلی
public/
  downloads/                          ← فایل‌های PDF
  audio/                              ← فایل‌های صوتی محلی
```

برای تغییر نام سایت، شعار یا هر متن ثابت دیگر، فقط `src/i18n/ui.ts` را ویرایش کنید.
