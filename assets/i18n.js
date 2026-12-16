const translations = {
  ru: {
    'gallery.open': "Скриншоты",
    'gallery.close': "Закрыть",
    'gallery.previous': "Назад",
    'gallery.next': "Далее",
    'case.finance.extra': "Бюджетный контроль · Демо-данные",
    'case.ozon.extra': "Панель выгрузки каталога · Демо-данные",
    'case.finance.title': "Финансовая автоматизация",
    'case.finance.desc': 'Веб-админка для управленческой отчётности. Помогает загрузить данные из ՀԾ (армянский аналог 1С) и Excel, сверить показатели, собрать БДР и БДДС, подготовить отчёты в Excel и презентации в PowerPoint. Передал инструмент пользователю.',
    'case.finance.screenshot': "История версий финансового свода · Демо-данные",
    'case.ozon.title': "Расширение для Ozon",
    'case.ozon.desc': 'Расширение Chrome скачивает фотографии из карточек Ozon и выгружает каталог магазина или категории в Excel с названиями, ценами, характеристиками и ссылками на товары.',
    'case.ozon.screenshot': "Настройки сохранения фотографий товаров · Демо-данные",
    'meta.title': 'Сергей Восканян | Внедрение ИИ и автоматизация',
    'hire.status': 'Открыт к удалённой работе',
    'hero.name.first': 'Сергей',
    'hero.name.last': 'Восканян',
    'hero.subtitle': 'Специалист по внедрению ИИ и автоматизации бизнес-процессов',
    'hero.bio': 'Автоматизирую отчётность и внутренние процессы. Подключаю источники данных через API, собираю веб-инструменты и использую ИИ для прототипирования и анализа.',
    'hero.hint': 'Управленческая отчётность · Интеграции · Внутренние веб-инструменты',
    'hero.scroll': 'Смотреть кейсы',
    'section.career': 'Карьера и квалификация',
    'exp.timeline': 'Опыт работы',
    'exp.education': 'Образование и сертификаты',
    'edu.universities': 'Высшее образование',
    'edu.certs': 'Курсы и сертификаты',
    'edu.mgupp.name': 'МГУПП',
    'edu.mgtu.name': 'МГТУ им. Баумана',
    'edu.mai.name': 'МАИ',
    'edu.mgupp': 'Кибернетика — магистр',
    'edu.mgtu': 'Повышение квалификации',
    'edu.mai': 'Московский авиационный институт — повышение квалификации',
    'cert.yandex': 'Яндекс.Директ PRO (2025)',
    'cert.google': 'Google Ads Expert (2025)',
    'cert.n8n': 'n8n Expert',
    'cert.bitrix': 'Bitrix24 Specialist',
    'cert.swiftbook': 'SwiftBook (iOS Dev)',
    'cert.1c': '1С:Предприятие 8.1',
    'exp.github': 'GitHub Activity',
    'section.cases': 'Кейсы и проекты',
    'tab.all': 'Все',
    'tab.ai': 'AI и Автоматизация',
    'tab.marketing': 'Маркетинг и SEO',
    'label.featured': 'Главное',
    'status.live': 'Live',
    'badge.archived': 'Архив',
    'badge.private': 'Приватно',
    'btn.demo': 'Демо',
    'btn.repo': 'Репо',
    'btn.case': 'Смотреть кейс',
    'status.workflow_repo': 'workflow в репо',
    'status.code_on_request': 'код по запросу',
    'cat.seo_ai': 'SEO AI',
    'cat.fullstack_ai': 'Full-Stack AI',
    'cat.ai_automation': 'AI Automation',
    'cat.nocode': 'No-Code Solution',
    'cat.content_analysis': 'Content Analysis',
    'cat.lead_capture': 'Lead Capture',
    'cat.chat_automation': 'Chat Automation',
    'cat.email_automation': 'Email Automation',
    'cat.content_distribution': 'Content Distribution',
    'cat.conversational_ai': 'Conversational AI',
    'cat.growth_marketing': 'Growth Marketing',
    'cat.engineering': 'Engineering',
    'case.seo_tool.desc': 'Сервис экспресс-аудита сайтов. Анализирует теги, структуру и изображения, считает SEO Score и выдает рекомендации.',
    'case.job_hunter.desc': 'Собственный прототип для сбора, скоринга и отбора вакансий с помощью LLM. Развернул в Docker и настроил приватный HTTPS-доступ через Tailscale.',
    'case.shedevrum.desc': 'Агент ведет канал в Шедеврум и Telegram через Alice AI. Автоматически ищет тренды, регенерирует промпты и публикует контент. Управление с тг-бота.',
    'case.seo_agent.desc': 'ИИ‑агент анализирует данные GSC и Яндекс Вебмастера. Находит проблемы и пишет рекомендации.',
    'case.linkedin.desc': 'Мини-решение для авто-выгрузки вакансий: LinkedIn → Apify → Google Sheets. Фильтрация по ключам.',
    'case.content_intel.desc': 'Шаблон n8n для глубокого анализа сайтов: конвертирует HTML в Markdown и через GPT-4 формирует отчет.',
    'case.order.desc': 'Мост для статических сайтов: Webhook → Google Sheets + TG уведомления.',
    'case.jivo.desc': 'Интеграция JivoSite: проброс диалогов в Google Sheets и Telegram.',
    'case.email.desc': 'Авто-обработка писем (IMAP): очистка от мусора и форматирование заявок в CRM.',
    'case.rss.desc': 'Система мониторинга RSS-каналов с авто-трансляцией в Telegram.',
    'case.dialog.desc': 'Telegram‑ассистент с памятью: логирует диалоги и отвечает через Gemini.',
    'case.brands.desc': 'Масштабирование Parker, Edding и DYMO. Построение сквозной аналитики.',
    'case.legacy.desc': 'Перевод систем с 1С на современные стеки. Автоматизация отчетности.',
    'tl.projects.date': 'Сентябрь 2024 — настоящее время',
    'tl.projects.title': 'Независимые проекты · Автоматизация бизнес-процессов',
    'tl.projects.desc': 'Разрабатываю веб-админки и интеграции на Python и FastAPI, разворачиваю приложения в Docker. В проектах — финансовая отчётность, инструменты для SEO и маркетплейсов, прототипы с LLM. Практикую автоматизацию с 2023 года, начинал со сценариев в n8n.',
    'tl.1.date': 'Февраль 2023 — август 2024',
    'tl.1.title': 'ООО «Консалт» · Интернет-маркетолог / менеджер digital-проектов',
    'tl.1.desc': 'Вёл сайты, каналы в Дзене и сообщества ВКонтакте, координировал разработчиков, дизайнеров и контент-команду. Запускал контекстную рекламу и тестировал ИИ-инструменты для маркетинговых задач.',
    'tl.2.date': 'Сентябрь 2015 — ноябрь 2022',
    'tl.2.title': 'ООО «ДНА Трейдинг» · Интернет-маркетолог',
    'tl.2.desc': 'Курировал SEO и контекстную рекламу для более чем 20 сайтов на WordPress и 1С-Битрикс. Развивал продажи на маркетплейсах и автоматизировал отчётность.',
    'tl.2.b1': '+25–30% ежегодный рост',
    'tl.2.b2': 'CPA −20%',
    'tl.3.date': '2013 — 2014',
    'tl.3.title': 'E-commerce Project Manager / PPC Lead',
    'tl.3.desc': 'Запуск интернет-магазина на 1С-Битрикс с нуля. Автоматизация воронки продаж и интеграция с агрегаторами.',
    'tl.3.b1': '+20% заказов',
    'tl.3.b2': 'CPL -25%',
    'tl.4.date': '2009 — 2013',
    'tl.4.title': 'Руководитель интернет-магазина (E-commerce)',
    'tl.4.desc': 'Управление командой и операционкой. Оптимизация логистики (сокращение цикла на 30%).',
    'tl.4.b1': '+30% заказов',
    'tl.4.b2': 'CPL -20%',
    'tl.5.date': '2008 — 2009',
    'tl.5.title': 'Программист 1С (Системная интеграция)',
    'tl.5.desc': 'Внедрение «1С:Предприятие» для строительной отрасли. Миграция данных, доработка конфигураций под ТЗ и автоматизация отчетности для ФНС.',
    'section.eco': 'AI Ecosystem & Media',
    'eco.shedevrum.p': 'Telegram канал AI-блогера',
    'media.nanobanana.desc': 'Лаборатория & Сообщество AI',
    'media.youtube.title': 'YouTube-канал',
    'media.youtube.desc': 'AI-музыка & Видеоклипы',
    'media.suno.desc': 'Генеративные аудио-треки',
    'contact.title': 'Давайте создадим что-то крутое',
    'contact.sub': 'Рассматриваю удалённую работу и проектное сотрудничество в автоматизации и внедрении ИИ.',
    'contact.tg': 'Написать в Telegram',
    'footer.copy': '© 2026 Сергей Восканян',
    'footer.subtitle': 'Внедрение ИИ и автоматизация бизнес-процессов',
    'lang.label': 'Выбор языка'
  },
  en: {
    'gallery.open': "Screenshots",
    'gallery.close': "Close",
    'gallery.previous': "Previous",
    'gallery.next': "Next",
    'case.finance.extra': "Budget monitoring · Demo data",
    'case.ozon.extra': "Catalog export panel · Demo data",
    'case.finance.title': "Financial reporting automation",
    'case.finance.desc': 'An internal web app for management reporting. It imports data from Armenian Software (a local counterpart to 1C) and Excel, supports reconciliation and budgeting, and produces Excel reports and PowerPoint presentations. I handed the tool over to the user.',
    'case.finance.screenshot': "Financial report version history · Demo data",
    'case.ozon.title': "Ozon browser extension",
    'case.ozon.desc': 'A Chrome extension that downloads Ozon product photos and exports store or category catalogs to Excel with product names, prices, specifications, and links.',
    'case.ozon.screenshot': "Product photo download settings · Demo data",
    'meta.title': 'Sergey Voskanyan | AI & Business Process Automation',
    'hire.status': 'Open to remote work',
    'hero.name.first': 'Sergey',
    'hero.name.last': 'Voskanyan',
    'hero.subtitle': 'AI & Business Process Automation Specialist',
    'hero.bio': 'I automate reporting and internal workflows. I connect data sources through APIs, build web tools, and use AI for prototyping and analysis.',
    'hero.hint': 'Management reporting · Integrations · Internal web tools',
    'hero.scroll': 'View cases',
    'section.career': 'Career path & foundation',
    'exp.timeline': 'Experience timeline',
    'exp.education': 'Education & certifications',
    'edu.universities': 'Universities',
    'edu.certs': 'Certifications & courses',
    'edu.mgupp.name': 'MGUPP (Moscow State University of Food Production)',
    'edu.mgtu.name': 'Bauman Moscow State Technical University',
    'edu.mai.name': 'MAI (Moscow Aviation Institute)',
    'edu.mgupp': 'Cybernetics — Master\'s degree',
    'edu.mgtu': 'Professional development',
    'edu.mai': 'Professional development',
    'cert.yandex': 'Yandex Direct PRO (2025)',
    'cert.google': 'Google Ads Expert (2025)',
    'cert.n8n': 'n8n Expert',
    'cert.bitrix': 'Bitrix24 Specialist',
    'cert.swiftbook': 'SwiftBook (iOS Dev)',
    'cert.1c': '1C:Enterprise 8.1',
    'exp.github': 'GitHub Activity',
    'section.cases': 'Cases & projects',
    'tab.all': 'All',
    'tab.ai': 'AI & Automation',
    'tab.marketing': 'Marketing & SEO',
    'label.featured': 'Featured',
    'status.live': 'Live',
    'badge.archived': 'Archived',
    'badge.private': 'Private',
    'btn.demo': 'VIEW DEMO',
    'btn.repo': 'VIEW REPO',
    'btn.case': 'VIEW CASE',
    'status.workflow_repo': 'workflow in repo',
    'status.code_on_request': 'code on request',
    'cat.seo_ai': 'SEO AI',
    'cat.fullstack_ai': 'Full-Stack AI',
    'cat.ai_automation': 'AI Automation',
    'cat.nocode': 'No-Code Solution',
    'cat.content_analysis': 'Content Analysis',
    'cat.lead_capture': 'Lead Capture',
    'cat.chat_automation': 'Chat Automation',
    'cat.email_automation': 'Email Automation',
    'cat.content_distribution': 'Content Distribution',
    'cat.conversational_ai': 'Conversational AI',
    'cat.growth_marketing': 'Growth Marketing',
    'cat.engineering': 'Engineering',
    'case.seo_tool.desc': 'Express website audit service. Analyzes tags, structure, and images, calculates SEO Score, and delivers recommendations.',
    'case.job_hunter.desc': 'An independent prototype for collecting, scoring, and shortlisting jobs with an LLM. Deployed in Docker with private HTTPS access via Tailscale.',
    'case.shedevrum.desc': 'Agent runs Shedevrum and Telegram channels via Alice AI. Finds trends, regenerates prompts, and publishes content. Managed via Telegram bot.',
    'case.seo_agent.desc': 'AI agent analyzes GSC and Yandex Webmaster data. Finds issues and writes recommendations.',
    'case.linkedin.desc': 'Mini solution for auto-exporting jobs: LinkedIn → Apify → Google Sheets. Keyword filtering.',
    'case.content_intel.desc': 'n8n template for deep site analysis: converts HTML to Markdown and builds a report via GPT-4.',
    'case.order.desc': 'Bridge for static sites: Webhook → Google Sheets + Telegram notifications.',
    'case.jivo.desc': 'JivoSite integration: forwards chats to Google Sheets and Telegram.',
    'case.email.desc': 'Automated email processing (IMAP): filters noise and formats leads for CRM.',
    'case.rss.desc': 'RSS monitoring with auto-broadcast to Telegram.',
    'case.dialog.desc': 'Telegram assistant with memory: logs dialogs and replies via Gemini.',
    'case.brands.desc': 'Scaling Parker, Edding, and DYMO. End-to-end analytics setup.',
    'case.legacy.desc': 'Migrating systems from 1C to modern stacks. Reporting automation.',
    'tl.projects.date': 'September 2024 – Present',
    'tl.projects.title': 'Independent Projects · Business Process Automation',
    'tl.projects.desc': 'I build internal web tools and integrations with Python and FastAPI and deploy apps in Docker. My projects include financial reporting, tools for SEO and marketplaces, and LLM prototypes. I started building automations with n8n in 2023.',
    'tl.1.date': 'February 2023 – August 2024',
    'tl.1.title': 'Consult LLC · Digital Marketer / Digital Project Manager',
    'tl.1.desc': 'Managed websites, Dzen channels, and VK communities. Coordinated developers, designers, and content teams, ran paid search campaigns, and tested AI tools for marketing workflows.',
    'tl.2.date': 'September 2015 – November 2022',
    'tl.2.title': 'DNA Trading LLC · Digital Marketer',
    'tl.2.desc': 'Managed SEO and paid search for more than 20 WordPress and 1C-Bitrix sites. Expanded marketplace sales and automated reporting.',
    'tl.2.b1': '+25–30% YoY growth',
    'tl.2.b2': 'CPA −20%',
    'tl.3.date': '2013 — 2014',
    'tl.3.title': 'E-commerce Project Manager / PPC Lead',
    'tl.3.desc': 'Launched a 1C-Bitrix store from scratch. Sales funnel automation and aggregator integrations.',
    'tl.3.b1': '+20% orders',
    'tl.3.b2': 'CPL -25%',
    'tl.4.date': '2009 — 2013',
    'tl.4.title': 'E-commerce Store Lead',
    'tl.4.desc': 'Team and operations management. Logistics optimization (30% shorter cycle).',
    'tl.4.b1': '+30% orders',
    'tl.4.b2': 'CPL -20%',
    'tl.5.date': '2008 — 2009',
    'tl.5.title': '1C Developer (Systems integration)',
    'tl.5.desc': 'Deployed 1C:Enterprise for construction. Data migration, custom configs, tax reporting automation.',
    'section.eco': 'AI Ecosystem & Media',
    'eco.shedevrum.p': 'Telegram channel of AI blogger',
    'media.nanobanana.desc': 'AI Lab & Community',
    'media.youtube.title': 'YouTube Channel',
    'media.youtube.desc': 'AI Music & Video Clips',
    'media.suno.desc': 'Generative Audio Tracks',
    'contact.title': 'Let\'s build something great',
    'contact.sub': 'Open to remote roles and project work in automation and AI implementation.',
    'contact.tg': 'Message on Telegram',
    'footer.copy': '© 2026 Sergey Voskanyan',
    'footer.subtitle': 'AI Implementation & Business Process Automation',
    'lang.label': 'Language'
  },
};

const LOCALE_MAP = { ru: 'ru-RU', en: 'en-US' };

const BADGE_STYLES = {
  demo: '000000?style=for-the-badge&logo=vercel&logoColor=white',
  repo: '181717?style=for-the-badge&logo=github',
  case: 'FF4154?style=for-the-badge&logo=canva'
};

function shieldBadgeUrl(kind, label) {
  const style = BADGE_STYLES[kind];
  if (!style) return '';
  const slug = encodeURIComponent(String(label).trim().replace(/\s+/g, '_'));
  return `https://img.shields.io/badge/${slug}-${style}`;
}

function applyLanguage(lang) {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang === 'en' ? 'en' : 'ru';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  if (dict['meta.title']) document.title = dict['meta.title'];

  document.querySelectorAll('[data-i18n-badge]').forEach((img) => {
    const kind = img.getAttribute('data-i18n-badge');
    const key = `btn.${kind}`;
    if (dict[key] !== undefined) {
      img.src = shieldBadgeUrl(kind, dict[key]);
      img.alt = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });

  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang, locale: LOCALE_MAP[lang] || LOCALE_MAP.ru } }));
}

function initI18n() {
  let saved = localStorage.getItem('lang');
  if (saved === 'hy' || !translations[saved]) {
    saved = 'ru';
    localStorage.setItem('lang', saved);
  }
  applyLanguage(saved);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      localStorage.setItem('lang', next);
      applyLanguage(next);
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
