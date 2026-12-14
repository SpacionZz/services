// Фиксированные стартовые цены. Russia — ₽, International — USD.
const catalog = [
  {
    name: 'Сайты под ключ',
    description: 'От идеи и дизайна до вёрстки и запуска сайта.',
    en: { name: "Websites", description: "From concept and design to development and launch." },
    items: [
      {
        id: 'card', title: 'Сайт-визитка', price: 7000, usd: 100, pages: 1,
        en: {
          title: "One-page website",
          scope: "A single page with up to three sections introducing you and your services. I’ll add a contact button, adapt the layout for mobile and help launch the site.",
          example: "A photographer’s page with selected shots and a booking link."
        },
        scope: 'Одна страница до трёх блоков. Расскажу о вас, покажу услуги и добавлю кнопку для связи. Адаптирую под телефон и помогу с запуском.',
        example: 'Страница фотографа с подборкой снимков и записью на съёмку.'
      },
      {
        id: 'landing', title: 'Лендинг', price: 15000, usd: 200, pages: 1,
        en: {
          title: "Landing page",
          scope: "Up to six sections dedicated to one offer. I’ll plan the content, design and build the page, connect an enquiry form, test it on desktop and mobile, and publish it on your hosting account.",
          example: "A guided tour page with a route, itinerary and booking form."
        },
        scope: 'Одна страница до шести блоков для одного предложения. Продумываю структуру, рисую макет, верстаю и настраиваю форму заявки. Проверяю на телефоне и компьютере, публикую на вашем хостинге.',
        example: 'Страница авторского тура с маршрутом, программой и заявкой на поездку.', project: 'thailand'
      },
      {
        id: 'multi', title: 'Многостраничный сайт', price: 30000, usd: 400, pages: 5,
        en: {
          title: "Multi-page website",
          scope: "Two to five pages with a consistent look and navigation. Includes design, development, a contact form and launch. Checkout, customer accounts and e-commerce features are quoted separately.",
          example: "A car rental website with a fleet catalogue, vehicle details and rental terms."
        },
        scope: 'От двух до пяти страниц в едином стиле. Соберу навигацию, подготовлю макеты, сверстаю страницы, подключу форму и опубликую сайт. Каталог с оплатой и личный кабинет оцениваю отдельно.',
        example: 'Сайт автопроката с каталогом, карточками машин и условиями аренды.', project: 'mancars'
      },
      {
        id: 'folio', title: 'Сайт-портфолио', price: 10000, usd: 150, pages: 1,
        en: {
          title: "Portfolio website",
          scope: "One page with a gallery of up to five projects. We’ll select your work together. I’ll add descriptions, image previews, a mobile layout and publish the site.",
          example: "A designer’s portfolio with selected interfaces and a contact link."
        },
        scope: 'Одна страница с галереей до пяти работ. Отберу материалы вместе с вами, соберу карточки с описаниями и просмотром изображений. Настрою мобильную версию и опубликую сайт.',
        example: 'Портфолио дизайнера с подборкой интерфейсов и контактом для заказа.', project: 'portfolio'
      },
      {
        id: 'redesign', title: 'Редизайн сайта', price: 10000, usd: 150,
        en: {
          title: "Website redesign",
          scope: "I’ll review your current page, simplify navigation and refresh the visual style. Includes desktop and mobile Figma layouts for one page of up to six sections. Development is quoted separately.",
          example: "Make pricing and booking easier to find on a garage’s homepage."
        },
        scope: 'Изучу текущую страницу, упрощу навигацию и обновлю визуальный стиль. Передам макеты одной страницы до шести блоков для компьютера и телефона в Figma. Вёрстку оценю отдельно.',
        example: 'Обновить главную страницу автосервиса, чтобы посетители сразу видели цены и запись.'
      },
      {
        id: 'figma', title: 'Дизайн сайта в Figma', price: 8000, usd: 100,
        en: {
          title: "Website design in Figma",
          scope: "One page with up to four sections in desktop and mobile layouts. You’ll get an editable Figma file with colours, typography and components ready for development.",
          example: "A car detail page with specifications and rental dates."
        },
        scope: 'Подготовлю структуру и макеты одной страницы до четырёх блоков для двух размеров экрана. Передам исходник с цветами, шрифтами и компонентами для вёрстки.',
        example: 'Макет страницы автомобиля с характеристиками и выбором срока аренды.', project: 'mancars'
      },
      {
        id: 'fix', title: 'Доработка сайта', price: 2000, usd: 30,
        en: {
          title: "Website updates",
          scope: "I’ll review your existing site, fix one specific issue and test the result in the browser.",
          example: "Fix a mobile menu that covers the page content."
        },
        scope: 'Разберу одну локальную проблему на действующем сайте, внесу изменения и проверю их в браузере. Сначала посмотрю, как устроен ваш сайт.',
        example: 'Исправить меню, которое перекрывает контент на телефоне.'
      },
      {
        id: 'support', title: 'Поддержка сайта', price: 3000, usd: 50, unit: 'мес.',
        en: {
          title: "Website support", unit: "month",
          scope: "Up to three hours each month for content updates, price changes and small layout adjustments. I’ll send a summary of completed tasks at the end of the month.",
          example: "Keep a café menu up to date and add seasonal specials."
        },
        scope: 'До трёх часов в месяц на обновление текстов, фотографий, цен и небольшие изменения вёрстки. В конце месяца передам список выполненных задач.',
        example: 'Обновлять меню кофейни и добавлять сезонные предложения.'
      }
    ]
  },
  {
    name: 'Дизайн для бизнеса',
    description: 'Интерфейсы, презентации, реклама и оформление соцсетей.',
    en: { name: "Business design", description: "Interfaces, slide decks, ads and social media graphics." },
    items: [
      {
        id: 'banner', title: 'Рекламный баннер', price: 1000, usd: 15,
        en: {
          title: "Ad banner",
          scope: "One static banner sized for your platform. I’ll highlight the main message and deliver a ready-to-publish PNG or JPG.",
          example: "A summer sale banner for an online shop."
        },
        scope: 'Соберу один статичный макет под размер вашей площадки. Расставлю акценты в тексте и подготовлю готовый к публикации PNG или JPG.',
        example: 'Баннер о летней распродаже для главной страницы магазина.'
      },
      {
        id: 'product', title: 'Карточка товара', price: 700, usd: 10,
        en: {
          title: "Product listing image",
          scope: "One cover image for a marketplace listing. I’ll edit your photo, highlight key selling points and export it to the platform’s specifications.",
          example: "A headphone listing with a close-up and battery life details."
        },
        scope: 'Один главный слайд для маркетплейса. Обработаю ваше фото, выделю ключевые свойства товара и подготовлю файл под требования площадки.',
        example: 'Обложка для наушников с крупным фото и временем работы.'
      },
      {
        id: 'vk', title: 'Оформление VK', price: 3000, usd: 40,
        en: {
          title: "VK community design",
          scope: "A profile picture, desktop and mobile covers, and three post templates. Includes exported graphics and an editable Figma file.",
          example: "A fitness studio community with templates for class schedules, offers and news."
        },
        scope: 'Сделаю аватар, обложку для компьютера и телефона и три шаблона публикаций. Передам графику и редактируемый файл в Figma.',
        example: 'Сообщество фитнес-студии с шаблонами расписания, акций и новостей.'
      },
      {
        id: 'tg', title: 'Оформление Telegram-канала', price: 2000, usd: 30,
        en: {
          title: "Telegram channel design",
          scope: "A profile picture and two editable Figma post templates. I’ll choose colours and typography that work on small screens.",
          example: "A channel with distinct styles for tips and announcements."
        },
        scope: 'Подготовлю аватар и два редактируемых шаблона для постов в Figma. Подберу цвета и шрифты с учётом того, как публикации выглядят на телефоне.',
        example: 'Канал эксперта с разным оформлением для советов и анонсов.'
      },
      {
        id: 'slides', title: 'Презентация', price: 400, usd: 6, unit: 'слайд',
        en: {
          title: "Presentation design", unit: "slide",
          scope: "I’ll turn your text and images into a consistent slide deck with clear headings and visual hierarchy. Includes a PDF and editable Figma file. Complex diagrams are quoted separately.",
          example: "A ten-slide sales proposal for a potential client."
        },
        scope: 'Оформлю готовые тексты и изображения в едином стиле, расставлю заголовки и акценты. Передам презентацию в PDF и макет в Figma. Сложные схемы оценю отдельно.',
        example: 'Коммерческое предложение на десять слайдов для потенциального клиента.'
      },
      {
        id: 'pricelist', title: 'Прайс-лист', price: 1500, usd: 20,
        en: {
          title: "Price list",
          scope: "One page with your services and prices grouped by category. Includes a print-ready PDF and an image to share in chats.",
          example: "A barbershop price list grouped by stylist level."
        },
        scope: 'Сгруппирую услуги и цены на одной странице, выделю важные условия. Подготовлю PDF для печати и картинку для отправки в мессенджере.',
        example: 'Прайс барбершопа с разбивкой по категориям мастеров.'
      },
      {
        id: 'menu', title: 'Меню ресторана', price: 3000, usd: 40,
        en: {
          title: "Restaurant menu",
          scope: "Up to two pages using the dish names, descriptions, weights and prices you provide. Includes print and digital files.",
          example: "A double-sided breakfast and drinks menu."
        },
        scope: 'Сверстаю до двух страниц с готовыми названиями блюд, составом, весом и ценами. Подготовлю файлы для печати и просмотра на экране.',
        example: 'Двустороннее меню с завтраками и напитками.'
      },
      {
        id: 'business-card', title: 'Дизайн визитки', price: 1000, usd: 15,
        en: {
          title: "Business card design",
          scope: "A two-sided card with your logo, contact details and QR code. I’ll deliver a PDF with the bleed required by your printer. Printing is separate.",
          example: "A business card with a QR code for online bookings."
        },
        scope: 'Подготовлю двустороннюю визитку с вашим логотипом, контактами и QR-кодом. Передам PDF с вылетами по требованиям типографии. Печать оплачивается отдельно.',
        example: 'Личная визитка мастера со ссылкой на онлайн-запись.'
      },
      {
        id: 'ui', title: 'Интерфейс приложения', price: 15000, usd: 200,
        en: {
          title: "App interface design",
          scope: "One user journey with up to five main screens. I’ll design reusable components and a clickable prototype in Figma. App development is separate.",
          example: "Find a song, play it and save it to favourites."
        },
        scope: 'Спроектирую один пользовательский сценарий до пяти основных экранов. В Figma соберу компоненты и свяжу экраны в кликабельный прототип. Программирование приложения в стоимость не входит.',
        example: 'Путь от поиска песни до экрана плеера и сохранения в избранное.', project: 'pulse'
      }
    ]
  },
  {
    name: 'AI-контент',
    description: 'Предметные фото, рекламные изображения и короткие ролики.',
    en: { name: "AI content", description: "Product shots, campaign visuals and short videos." },
    items: [
      {
        id: 'portraits', title: 'Нейрофотосессия', price: 1500, usd: 20,
        en: {
          title: "AI portraits",
          scope: "Three portraits in one style based on your photos. We’ll agree on the look, then I’ll select and retouch the best images.",
          example: "A set of professional portraits for a profile and personal website."
        },
        scope: 'По вашим фотографиям создам три портрета в одном образе. Согласуем стилистику, я отберу удачные кадры и доработаю детали.',
        example: 'Серия деловых портретов для профиля и личного сайта.'
      },
      {
        id: 'still', title: 'Предметная AI-съёмка', price: 2000, usd: 30,
        en: {
          title: "AI product photography",
          scope: "Two images of one product, based on a photo you provide. I’ll create the setting and check the shape, colour and label against the original.",
          example: "Two shots of a perfume bottle surrounded by citrus fruit."
        },
        scope: 'По исходной фотографии одного товара создам два кадра в согласованном окружении. Проверю форму, цвет и надписи по оригиналу.',
        example: 'Два кадра флакона духов среди цитрусов для новой коллекции.'
      },
      {
        id: 'creative', title: 'Рекламный AI-креатив', price: 1500, usd: 20,
        en: {
          title: "AI ad creative",
          scope: "One concept and a finished image for a single platform. I’ll plan the composition around your message and logo.",
          example: "A summer lemonade launch poster with a giant glass by the sea."
        },
        scope: 'Предложу идею, создам одно изображение под вашу кампанию и подготовлю его для одной площадки с учётом текста и логотипа.',
        example: 'Афиша запуска летнего лимонада с гигантским стаканом у моря.'
      },
      {
        id: 'character', title: 'AI-персонаж бренда', price: 3000, usd: 40,
        en: {
          title: "AI brand mascot",
          scope: "I’ll design one character from one angle, refine the details by hand and deliver a finished PNG. Additional poses and expressions are quoted separately.",
          example: "A café mascot for social posts and stickers."
        },
        scope: 'Придумаю внешний вид героя, создам один образ в одном ракурсе и доработаю детали вручную. Передам финальный PNG. Дополнительные позы и эмоции оценю отдельно.',
        example: 'Талисман кофейни для постов и наклеек.'
      },
      {
        id: 'retouch', title: 'Обработка и восстановление фото', price: 500, usd: 8, unit: 'фото',
        en: {
          title: "Photo editing and restoration", unit: "photo",
          scope: "Colour correction, noise reduction and minor repairs for one photo. I’ll quote more extensive restoration after reviewing the original.",
          example: "Remove small scratches from a scanned family photo."
        },
        scope: 'Для одного снимка поправлю цвет, уберу шум и мелкие дефекты. Сложное восстановление утраченных фрагментов оценю после просмотра оригинала.',
        example: 'Убрать небольшие царапины со скана семейного фото.'
      },
      {
        id: 'video', title: 'Рекламный AI-ролик', price: 3000, usd: 40,
        en: {
          title: "Short AI video ad",
          scope: "One scene of up to ten seconds based on your image. I’ll animate the visuals, add a title and deliver an MP4 in one aspect ratio. Voiceovers, extra scenes and custom 3D work like ZÉLO and VYRA H1 are quoted separately.",
          example: "A vertical product teaser with animated typography for social media."
        },
        scope: 'Одна сцена до десяти секунд по вашему изображению. Добавлю движение и титр, подготовлю MP4 в одном формате. Озвучку, дополнительные сцены и 3D-графику, как в роликах ZÉLO и VYRA H1, оценю отдельно.',
        example: 'Вертикальный тизер продукта с анимированным текстом для соцсетей.'
      }
    ]
  }
];
