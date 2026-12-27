# Tanzschule Amaro — сайт (tanzschule-amaro.de)

> Цей файл лежить у корені репозиторію. Claude читає його на початку кожної сесії.
> Все, що в [дужках], — заповнити перед стартом. Оновлюй розділ «Журнал рішень» після кожного важливого рішення.

## 1. Про проєкт

- **Статус проєкту: в розробці.** Поки статус не зміниться на «в продакшені» — без нових гілок і PR, усе комітиться напряму в `main` невеликими осмисленими комітами (див. §11.2).
- **Клієнт:** Tanzschule Amaro, Hannover-Badenstedt (Badenstedter Str. 132). Власники: Martin Priebe + дружина. Zertifizierte ADTV Tanzschule.
- **Аудиторії:** батьки дітей 3–12, підлітки 13–22 (Hip-Hop, Teams), наречені (Hochzeitstanz), дорослі пари (Gesellschaftstanz), B2B (оренда зали до 120 осіб).
- **Головна ціль сайту:** запис на безкоштовний пробний урок / курс через **Nimbus Cloud**.
- **Ролі (змішана модель):**
  - **Власники** (Martin + дружина) — через адмінку Keystatic редагують **тільки розклад і фото**: `schedule`, `gallery`, `team`.
  - **Я** (дизайнер) — через Claude Code: усі тексти, ціни, описи курсів, сторінки, дизайн, SEO, новини.
  - **Claude** — розробка, підтримка, зміни на моє прохання.
- **Сторінки (є):** `/`, `/kindertanz-hip-hop`, `/hip-hop-mini-kids`, `/schuelerkurse`, `/gesellschaftstanz`, `/hochzeitstanz`, `/masterclass`, `/kursplan`, `/team`, `/mediathek`, `/faq`, `/eventlocation`, `/kontakt`, `/blog`, `/impressum`, `/datenschutz`, `/cookies`, `/kuendigen`, `404`. **Ще немає:** Shop, Portal (Mitgliederportal), Spotify, Facebook, YouTube (бракує посилань), Kurse-агрегатор.
- **Детальна структура і тексти:** `/docs/structure.md`, дослідження — `/docs/research/`, дані й фінальні тексти — `/docs/content/`.
  - Згадки про Webflow у документах у `/docs` застаріли — актуальний стек описаний у цьому файлі.
  - `/docs/structure.md` частково українською: це зміст і логіка блоків, а не готовий копірайт. На сайт іде тільки німецький текст.
  - Оригінали медіа лежать у `/_source` (не в Git). Оптимізовані версії Claude кладе в `/src/assets`.

## 2. Мовні правила (обов'язково)

- **Весь текст на сайті — тільки німецькою** (UI, мікрокопі, alt-тексти, meta, помилки форм). Звертання: **[Du / Sie — узгодити з клієнтом]**.
- **Коментарі в коді — англійською.**
- Спілкування зі мною — українською.

## 3. Стек

- **Фреймворк:** Astro. Сторінки сайту — статичні; SSR-адаптер потрібен лише для маршруту адмінки `/keystatic`.
- **Стилі:** чистий CSS + CSS custom properties (токени з Figma). Без Tailwind.
- **CMS для власників:** Keystatic у GitHub-режимі + **Keystatic Cloud (free)** для входу без GitHub-акаунтів. Команда = 3 користувачі (я, Martin, дружина) — вкладаємось у безкоштовний ліміт. Контент зберігається як файли в репо (без lock-in).
- **Зображення з адмінки:** на старті зберігаються в Git. Якщо галерея сильно розростеться — розглянути Keystatic Cloud Images (Pro) або зовнішнє сховище.
- **Хостинг:** [Netlify — рекомендовано / інше з підтримкою serverless]. Звичайний webspace на IONOS не підходить (адмінці потрібен серверний маршрут). Push у `main` → автодеплой; кожен PR → preview URL.
- **Домен:** залишається на **IONOS** у Мартіна. НЕ переносимо — лише міняємо DNS-записи в день запуску.
- **Бронювання:** Nimbus Cloud (зовнішнє). Власну реєстрацію/оплату не будуємо.

## 4. Джерела правди для дизайну

- **Figma-файл:** https://www.figma.com/design/6uC4cxwQmVPEKHxzRDqcEW/Amaro
- **Заапрувлений дизайн готовий до імплементації:** https://www.figma.com/design/6uC4cxwQmVPEKHxzRDqcEW/Amaro?node-id=563-3893
- **Готові сторінки → фрейм:**
  - Startseite desktop: https://www.figma.com/design/6uC4cxwQmVPEKHxzRDqcEW/Amaro?node-id=563-3894&t=c7tTGKVELw2cQBnk-4 / mobile: https://www.figma.com/design/6uC4cxwQmVPEKHxzRDqcEW/Amaro?node-id=568-6016&t=c7tTGKVELw2cQBnk-4
  - [...]
- **Компоненти:** https://www.figma.com/design/6uC4cxwQmVPEKHxzRDqcEW/Amaro?node-id=516-425
- Токени (кольори, типографіка, відступи, радіуси) беремо з Figma Variables → `src/styles/tokens.css`.
- Якщо у Figma чогось немає (стан, брейкпоінт, анімація) — **спитати мене, не вигадувати.**
- **Анімація**
- Анімація буде надсилатись окремо по кожній секції в процессі імплементації: текстовий опис + референси

## 5. Структура репозиторію

```
/docs                  # briefs, research, structure (read-only for Claude unless asked)
                       #   exception: docs/accessibility.md — living a11y checklist + audit backlog, Claude keeps it up to date
/public                # favicon, robots.txt, static files
/src
  /assets              # images & video sources (optimized at build)
  /components          # reusable UI blocks (one component = one file)
    /shared            #   blocks of all sub-pages: PageHero, PageIntro, SectionHead, FaqSection, CtaPanel ...
    /<page>            #   sections used by one page only
  /content             # CMS-managed content (courses, team, news, gallery, faq...)
  /data                # texts/data shared by several pages (contact, faqs, reviews, example_schedule)
  /layouts             # base page layouts
  /pages               # routes
  /scripts             # page_motion.ts (all sub-page animation), request_form.ts
  /styles              # tokens.css, base.css, utilities.css, forms.css
/redirects             # 301 map from old WordPress URLs
CLAUDE.md
```

## 6. Контент-модель

### 6.1 Редагують власники (зареєстровано в Keystatic)

| Колекція | Поля | Примітка |
|---|---|---|
| `schedule` | course (зв'язок з `courses`), weekday (select), timeStart, timeEnd, teacher (зв'язок з `team`), room, nimbusUrl, isActive | Тільки розклад. Описи й ціни — не тут |
| `gallery` | album, date, images[] (image + alt), parentalConsent (bool, обов'язкове) | Фото фестивалю, подій |
| `team` | name, role, photo, order, isActive | Біо тексти — у `team-bios` (редагую я) |

### 6.2 Редагую я через Claude (НЕ реєструвати в Keystatic)

| Колекція | Поля |
|---|---|
| `courses` | title, slug, category, ageGroup, description, price, packages, image |
| `team-bios` | teamRef, bio |
| `news` | title, date, category, excerpt, cover, coverAlt, body (Markdoc) — пізніше автоматично з Instagram через Make |
| `testimonials` | name, segment, text, photo, consent (bool) |
| `faq` | question, answer, category |
| `pages` | тексти секцій кожної сторінки |
| `settings` | phone, email, address, openingHours, socialLinks |

### 6.3 Правила для адмінки власників

- **Назви полів, підказки та помилки в адмінці — німецькою**, простими словами (власники не технічні).
- Мінімум полів: тільки те, що справді змінюється. Select/зв'язки замість вільного тексту, де можливо.
- `alt` для кожного фото — обов'язковий (німецькою).
- Галерея не зберігається без `parentalConsent = true`, якщо на фото є діти.
- Підказка в полі фото: рекомендований розмір і що фото з телефону підходять.
- Верстка не повинна ламатися від довшого тексту, порожнього розкладу чи іншої кількості фото.

## 7. Конвенції коду

- **Класи:** BEM, тільки lowercase: `block`, `block__element`, `block--modifier`. Жодних `div1`, `section10`.
- **Розмітка секції:** `<section class="[name] section">` → `<div class="container">` → BEM-елементи. Паддінги по вертикалі — на секції; `max-width` і горизонтальні паддінги — тільки на `.container`.
- **Типографіка:** line-height і letter-spacing — в `em`. Шкала шрифтів — утиліти в `utilities.css`.
- **Кольори/відступи:** тільки через токени, без «магічних» hex у компонентах.
- **Шрифти:** локально, `woff2`, лише потрібні накреслення. Жодних Google Fonts CDN.
- **Ассети:** `lowercase_underscore` імена. Зображення через `astro:assets` (AVIF/WebP, width/height завжди задані).
- **JS:** тільки там, де без нього ніяк; кожен скрипт з коментарем англійською, що він робить.
- **Принципи:** DRY + KISS. Один компонент — одна відповідальність.

## 8. Якість (definition of done для кожної сторінки)

- Відповідає Figma на 1440 / [1024] / 390 px (скріншот-порівняння).
- Lighthouse mobile ≥ 95 (Performance, A11y, SEO, Best Practices), CLS < 0.1.
- **Accessibility (WCAG 2.1 AA) — рекомендований стандарт якості.** Проєкт **не підпадає під BFSG** (школа-мікропідприємство; рішення власника, 04.10.2026), тож це не вимога закону, але більшість рекомендацій виконуємо. Чекліст, патерни й беклог — у [`/docs/accessibility.md`](docs/accessibility.md). Коротко:
  - Контраст тексту ≥ 4.5:1 — тільки токени `--color-text*`; `grey-400/500` не використовувати як колір тексту. Виняток: білий текст з `text-shadow` на `green-500` (`.button--primary`) — затверджено дизайнером.
  - Видимий `:focus-visible` на всьому інтерактивному (глобальне правило); `outline: none` без заміни — заборонено.
  - Уся функціональність доступна з клавіатури; невидиме (`opacity:0`) не фокусується (`hidden` / `visibility` / `inert`).
  - Один `<h1>`, заголовки без пропусків рівнів, кожна секція має справжній `<h2>`/`<h3>` (не `<p>`).
  - Рух довше 5 с має Pause/Stop; кожна анімація вимикається під `prefers-reduced-motion`.
  - Посилання/кнопки з зрозумілою назвою поза контекстом; `alt` німецькою; `lang` на іншомовному тексті; без обрізання на 320px.
  - Lighthouse A11y ≥ 95 (виняток — зелена кнопка, див. docs/accessibility.md P0-1) і ручний прогін Tab-клавішею перед комітом.
  - **Те, що змінює вигляд (кольори, нові контроли, варіанти компонентів), не застосовується без мого рішення — Claude питає.** Відхилені пункти не пропонувати повторно.
- `npm run build` без помилок і попереджень.

## 9. Legal / DSGVO

- Жодних зовнішніх запитів без згоди: YouTube, Instagram, Google Maps — через 2-click consent або локальні заглушки.
- Nimbus-віджет: [посилання / iframe — уточнити, чи ставить cookies] → якщо так, під consent.
- Аналітика: [cookieless, напр. Plausible / немає]. Якщо cookieless — cookie-банер не потрібен для аналітики.
- Сторінки Impressum і Datenschutz — тексти від клієнта/генератора, Claude їх не пише сам.
- Фото дітей публікуються тільки з `parentalConsent: true`.

## 10. SEO

- Унікальні `title` / `description` для кожної сторінки (німецькою), Open Graph, `sitemap.xml`, `robots.txt`, canonical.
- Schema.org JSON-LD: DanceSchool / LocalBusiness, Course, FAQPage, BreadcrumbList.
- 301-редиректи зі старих WordPress-URL (`/redirects`) — обов'язково до запуску.
- Мова: тільки `de`, `<html lang="de">`.

## 11. Як Claude працює в цьому репо

1. Перед задачею — перечитати цей файл і релевантні фрейми Figma.
2. Статус проєкту «в розробці» (§1) → **без нових гілок**, коміти йдуть напряму в `main`, невеликі й осмислені. Коли статус зміниться на «в продакшені» — повертаємось до гілки на кожну задачу (з PR і preview URL, §13).
3. Перед великою зміною — короткий план, чекати мого «ок».
4. Після зміни: `npm run build`, скріншоти desktop + mobile, короткий звіт що змінено.
5. **Перед початком будь-якої задачі — `git pull`**: власники комітять у `main` через адмінку.
6. Не змінювати вручну вміст `schedule`, `gallery`, `team` без мого прохання. Зміни **схеми** цих колекцій — тільки з міграцією існуючих записів.
7. Ніколи не комітити секрети/токени. `.env` — тільки локально.
8. Нове рішення (бібліотека, патерн, виняток) → записати в «Журнал рішень».
9. **Accessibility — частина кожної задачі, але в межах рішень дизайнера.** Перед версткою нової секції — переглянути чекліст у `docs/accessibility.md` §1; після — §4 (Lighthouse + Tab-клавіша + reduced-motion + 320px). Рекомендації, що **не міняють вигляд** (семантика, фокус, клавіатура, alt, `prefers-reduced-motion`, aria) — застосовувати за замовчуванням. Якщо a11y-вимога **змінює дизайн** (колір, нова кнопка/контрол, новий варіант компонента, відхід від Figma) — **спитати мене, показавши варіанти, не вирішувати самому**; відхилене не пропонувати повторно. Закриваючи пункт з аудиту — оновити статус у `docs/accessibility.md` §3.

## 12. Команди

```bash
npm run dev      # local dev server
npm run build    # production build (must pass before any commit)
npm run preview  # preview production build locally
```

## 13. Деплой і запуск

- **⏸ Netlify на паузі (з 27.12.2026).** Нічого не деплоїти на Netlify (ні CLI, ні API/MCP, ні автодеплой), доки я прямо не скажу відновити. Уся робота — тільки в GitHub. Поки репо підключене до Netlify, у заголовок кожного коміту додавати `[skip netlify]`. Два пункти нижче діятимуть після відновлення.
- **Поточне превʼю: GitHub Pages** — https://olexlebid.github.io/Amaro/ (`.github/workflows/pages.yml`, кожен push у `main`, `noindex`). Сайт там лежить у підпапці, тому всі внутрішні посилання й файли з `/public` — тільки через `withBase()` (`src/utils/with_base.ts`).
- Preview: кожен PR отримує окремий URL → показую клієнту на погодження.
- Production: merge у `main` → автодеплой.
- Запуск: старий WordPress працює до останнього дня → перевірка редиректів → зміна DNS в IONOS → Search Console + новий sitemap.

## 14. Журнал рішень

| Дата | Рішення | Чому |
|---|---|---|
| [13.09.2026] | Custom code (Astro) замість Webflow | Без прив'язки до платформи, редагування через Claude + CMS |
| [13.09.2026] | Змішана модель редагування | Власники — розклад і фото; решта — дизайнер через Claude. Менше ризику зламати сайт, простіша адмінка |
| [13.09.2026] | Keystatic + Keystatic Cloud (free) | Вхід без GitHub для власників, 3 користувачі безкоштовно, контент у Git |
| [16.09.2026] | Blur-text реveal (Hero H1) — по слову: `filter:blur()` + opacity + translateY, CSS `@keyframes` + stagger через `animation-delay`, без бібліотек | Referenced reactbits.dev/text-animations/blur-text (React+Motion). Замінив попередній masked-heading (не сподобався клієнту, видалено). Trigger — той самий момент, що й зникнення прелоадера (`html.has-preloader`), як і решта hero-заходу; пропускається повторно в межах сесії (як і lockup). Fallback: без JS / `prefers-reduced-motion` — звичайний видимий текст без blur |
| [19.09.2026] | GSAP + ScrollTrigger (нова залежність) для Gallery pin+horizontal-scrub | Referenced papertiger.com/agency's "about-team" section. Перша scroll-driven анімація в проєкті, що вимагала pin+scrub — vanilla CSS scroll-timeline недостатньо надійний крос-браузерно (Safari). Клієнт схвалив бібліотеку; на цьому етапі Lenis (site-wide inertia scroll) свідомо НЕ додано — замість цього `scrub: 1` (числове значення) давало той самий ефект "згладженого наздоганяння", але лише в межах секції Gallery |
| [20.09.2026] | Lenis (нова залежність) — тепер site-wide inertia scroll, замінює рішення від 19.09 | Клієнт попросив той самий плавний скрол, що на papertiger.com/agency, для всього сайту, не лише Gallery. Підключено в `SmoothScroll.astro` (нова секція в `BaseLayout.astro`), синхронізовано з GSAP `ScrollTrigger` через `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`. Gallery.astro: `scrub: 1` → `scrub: true` — з Lenis подвійне згладжування (власний scrub-лаг поверх уже згладженого Lenis-скролу) відчувалося занадто "тягучим". Вимикається повністю під `prefers-reduced-motion` (нативний скрол лишається) |
| [20.09.2026] | ProgramsCarousel.astro переведено на GSAP ScrollTrigger + Lenis (той самий стек, що й Gallery), замінивши власний rAF/`window.scroll`-скрипт | Performance-аудит (Chrome trace) показав три незалежні scroll-реактивні системи одночасно (Lenis, Gallery's ScrollTrigger, і hand-rolled pin у ProgramsCarousel) — тепер один двигун на сторінку. `position: sticky` на `.programs__viewport` прибрано (GSAP пінить `.programs__pin` через `pinType: "transform"`, як і Gallery — той самий CLS-фікс). Власний `getMode/applyMode/AbortController` (stacked/native/pinned) замінено на єдиний `ScrollTrigger.matchMedia` з трьома ключами — прибрало другий, вручну синхронізований `@media`-гейт, який уже раз ламався (описано в коментарі коду як "disappearing section" bug). Уся математика центрування/паралаксу (`TRACK_BOX_EXTEND`, `HEADING_OVERHANG`, `HEADING_PARALLAX_*`) залишена без змін |
| [20.09.2026] | GSAP SplitText (новий плагін з уже підключеного `gsap`, окремо нічого не встановлювали — з версії, що в проєкті, він безкоштовний) для word-by-word "fade up" reveal | Клієнт попросив однаковий ефект появи тексту в CountdownCta.astro (текст+кнопка після завершення утримання) і в Hero.astro (заголовок H1). Hero H1 переведено з ручного blur-text reveal (рішення 16.09.2026: CSS `@keyframes` + `animation-delay` по `data-word`-спанах, свідомо без бібліотек) на `SplitText.create(heading, {type:"words", ignore:"[data-since]"})` + `gsap.timeline()` — код і розмітка спростились (ручні `data-word`-спани й keyframes прибрані), клієнт відзначив як потенційно продуктивніше. `est. 2006` виключено з split через `ignore` і анімується окремим кроком тому ж таймлайні (`"-=0.3"` внахлест). Тригер (очікування зникнення `html.has-preloader` через `MutationObserver`) і no-JS/`prefers-reduced-motion`-fallback (звичайний видимий текст) — без змін |
| [22.09.2026] | Статус проєкту → «в розробці»: без гілок/PR, усі коміти напряму в `main` | Проєкт ще не в продакшені, окремого клієнта/команди на review немає — гілки й PR тільки сповільнюють ітерації. Правило §11.2 умовне: повертаємось до гілки на задачу, коли статус зміниться на «в продакшені» |
| [22.09.2026] | Блог (`news`): Markdoc (`.mdoc`) замість JSON чи "чистого" MDX, `@astrojs/markdoc` (нова легка інтеграція, без SSR) | Довгий текст статті з форматуванням незручно тримати в JSON-полі (як `courses`). Markdoc обраний конкретно тому, що поле-редактор Keystatic (`fields.document()`) серіалізується саме в Markdoc — коли пізніше даємо контент-крієтору доступ через Keystatic-адмінку, вона просто відкриє наявні `.mdoc`-файли в `src/content/news/` без конвертації контенту. До того часу статті пишу/редагую сам через Claude. Додано `/blog` (hub+listing, спрощено проти referenced breef.com/breefingroom — без окремого /articles рівня, обсяг контенту не виправдовує) і `/blog/[slug]`; Figma-фрейму для блогу ще нема — верстка функціональна на токенах, чекає дизайну |
| [23.09.2026] | `news`-схема розширена необов'язковими полями `metaTitle`, `metaDescription`, `author`, `featured` | Звірено з прикладом полів Webflow-блогу (Breef.com CSV). Webflow-автополя (Created/Updated/Published On, Draft/Archived, Collection/Locale/Item ID) свідомо не додані — не мають сенсу в git-based CMS без окремого draft-стану (файл у репо = стаття опублікована), `date` лишається єдиним авторським полем дати. `Time to read` лишається обчислюваним з тексту, не окремим полем. `author` — просте текстове поле (не `reference()` на `team`, бо `team`/`team-bios` ще не існують як колекції). `featured` сортує статтю першою на `/blog` + бейдж "Empfohlen" на картці (`NewsCard.astro`, той самий пілюля-прийом, що й `.hero__adtv-badge` в Hero.astro) — мінімальна реалізація без Figma-дизайну блогу |
| [04.10.2026] | Accessibility (WCAG 2.1 AA) — рекомендований стандарт, не вимога закону: проєкт **не підпадає під BFSG** (школа-мікропідприємство). Живий документ `docs/accessibility.md` (чекліст, патерни, беклог); правило в §8 (DoD) і §11.9. Виконано більшість пунктів (Lighthouse A11y `/` 93→97); **відхилено дизайнером:** білий текст на `green-500` лишається з `text-shadow` (P0-1), Pause для marquee відгуків (P0-15), світлий хедер для сторінок без темного hero (P0-16). Додано кнопку Pause/Play у hero | Рішення власника проєкту: юридично не зобов'язані, тому беремо практики, що не змінюють вигляд (семантика, фокус, клавіатура, alt, reduced-motion), а все, що міняє дизайн, — лише за його згодою (Claude питає, відхилене не пропонує повторно) |
| [09.10.2026] | Сторінки напрямків — на `/<course-id>` (перша: `/kindertanz-hip-hop`, id = ім'я файлу в `src/content/courses`); секції сторінки — у `src/components/<page>/` (як `startseite/`). Hero взято зі скріншота (Figma-node ще не надано), фото — `_source/images/unsplash` (1024px) | Той самий slug у JSON `href`, хедері, футері й карусель-слайді — одне джерело. Розміри hero звірені з скріншотом на 1440×780; перевірити по Figma, коли буде посилання |
| [10.10.2026] | Світлий варіант хедера: `BaseLayout headerSurface="light"` → `Header surface="light"` (темний текст/лого `amaro-logo-dark.svg`, сірий Login, чорний Probestunde до скролу; скролена пілюля без змін). Застосовано на `/blog`; верх блогу переверстано за референсом дизайнера (центрований зелений eyebrow «Neuigkeiten», H1 title-800, фільтр по центру). Footer «Aktuelles» → `/blog` | Дизайнер надав мокап блогу з темним навбаром на кремовому фоні — скасовує відхилення P0-16 (docs/accessibility.md). Eyebrow — green-600, не green-500 з мокапа (контраст ≥ 4.5:1) |
| [10.10.2026] | Нова колекція `groups` (`src/content/groups/*.json`, `course` → `reference("courses")`): вікові групи курсу (Kindertanz, HipHop Mini-Kids … Classic) для секції «Die Gruppen». `trainer`/`termin`/`price` поки текстом — підуть зі `schedule`/`team`, коли власники отримають їх у Keystatic | Групи — дочірні сутності курсу, інші сторінки (Schülerkurse тощо) використають ту саму модель; не чіпаємо `schedule`/`team` (§11.6) |
| [10.10.2026] | Side-sheet з формою (`BookingSheet.astro`): нативний `<dialog>` + чистий CSS у візуальній мові shadcn/ui (Sheet, Input, Label, Checkbox), **без** встановлення shadcn | shadcn = React + Tailwind + Radix, а стек проєкту (§3) — Astro без Tailwind; нативний `<dialog>` дає той самий a11y (фокус-трап, Esc, inert). Форма поки нічого не відправляє — буде підключена до Nimbus Cloud. `Button.astro` тепер приймає `data-*`/`aria-*` і `type`; `.container--inset` (108px на 1440) — спільний відступ сторінок напрямків |
| [27.12.2026] | Деплой на Netlify призупинено, уся робота поки що тільки в GitHub; коміти з `[skip netlify]` у заголовку (див. §13) | Рішення дизайнера: поточну версію на tanzschule-amaro.netlify.app поки не чіпаємо, поки переносимо ідеї з редизайну `amaro-v2` |
| [27.12.2026] | Превʼю на GitHub Pages через GitHub Actions; `base` задається змінною `BASE_PATH` лише в цьому workflow, внутрішні шляхи — через `withBase()` | Живе посилання з анімаціями, поки Netlify на паузі; звичайна збірка (`/`) не змінилась |
| [27.12.2026] | Внутрішні сторінки перенесено з редизайну `amaro-v2` (зміст і тексти) на систему основного сайту: спільні блоки в `src/components/shared/`, дані в `src/data/`, рух у `src/scripts/page_motion.ts`. Без лічильників секцій, «SCROLL 5 6 7 8», рукописних і mono-шрифтів, стікерів. Якщо щось суперечить основній версії, перемагає основна | Дизайнер: один стиль, з якого можна зробити дизайн-систему у Figma і кейс |
| [27.12.2026] | `BookingSheet` рендериться один раз у `BaseLayout`; кнопки запису беруть атрибути з `booking()` (`src/utils/booking.ts`), без JS ведуть на `/kontakt#anfrage`. Форми поки нічого не надсилають | Одна форма запису на весь сайт до підключення Nimbus |
| [27.12.2026] | Розклад на `/kursplan`, `/gesellschaftstanz`, `/hip-hop-mini-kids` — приклад із `src/data/example_schedule.ts` (на сторінках підписано «Beispielzeiten»); ціни з `*` — «Platzhalter-Preise». Відгуки лише справжні з Google | Реальних даних ще немає; вигадані цитати з v2 не переносимо |
| [27.12.2026] | Кожна сторінка має один власний рух (завіса, смуга танців, стос карток, світло в залі…), решта статична; карта на `/kontakt` — OpenStreetMap після кліку | Анімація як акцент, а не на кожній секції; DSGVO §9 |
| [27.12.2026] | Форми-заглушки технічно нічого не можуть надіслати: `method="dialog"`, CSP `form-action 'none'` у `BaseLayout`, введене не зберігається й не вставляється в сторінку. Перед підключенням Nimbus: послабити CSP, додати серверну перевірку, honeypot і rate limit. «Login» у меню → «Portal» (посилання поки `#`) | Дизайнер: форми лишаються заглушками, без спаму й шкідливого коду |
| [27.12.2026] | «Zähl einmal mit» (Startseite) рахує при наведенні, а не при утриманні; якщо курсор зійшов раніше, скидається. Тач і клавіатура: один тап / Enter запускає відлік. Підказка: `[Maus draufhalten]` / `[antippen]` | Рішення дизайнера |
| [27.12.2026] | Фінальний CTA: `/hochzeitstanz` має речення-анкету (`WeddingSentence.astro`: місяць, пісня, досвід; готове речення потрапляє в поле «Nachricht» форми через `data-booking-message`), решта сторінок — `CtaPanel` зі слідами (`StepTrail.astro`: пара або `shoes="sneakers"` на хіп-хоп сторінках) | Дизайнер обрав із 4 варіантів; попередній блок був лише текстом на зеленому |
