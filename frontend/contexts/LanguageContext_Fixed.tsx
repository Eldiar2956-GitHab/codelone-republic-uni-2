// import React, { createContext, useContext, useState, useEffect } from 'react';
// import type { ReactNode } from 'react';

// type Language = 'ru' | 'ky';

// interface LanguageContextType {
//   language: Language;
//   setLanguage: (lang: Language) => void;
//   t: (key: TranslationKey) => string;
// }

// type TranslationKey =
//   // Agro Scanner
//   | 'agro.title'
//   | 'agro.uploadButton'
//   | 'agro.analyzing'
//   | 'agro.scanning'
//   | 'agro.aiHeader'
//   | 'agro.aiResponse'
//   | 'agro.weatherBadge'
//   | 'agro.waitMessage'
//   | 'agro.error429'
//   | 'agro.error401'
//   | 'agro.error500'
//   | 'agro.errorDefault'
//   | 'agro.connectionError'

//   // Agro Weather Status
//   | 'agro.frost'
//   | 'agro.heavy_rain'
//   | 'agro.rain'
//   | 'agro.wind'
//   | 'agro.ideal'
//   | 'agro.ok'

//   // Language
//   | 'language.select'
//   | 'language.russian'
//   | 'language.kyrgyz'

//   // Navigation
//   | 'nav.marketplace'
//   | 'nav.weather'
//   | 'nav.chatbot'
//   | 'nav.agroscanner'
//   | 'nav.brand'

//   // Common
//   | 'common.close'
//   | 'common.cancel'
//   | 'common.save'
//   | 'common.loading'
//   | 'common.error'
//   | 'common.success'

//   // Weather
//   | 'weather.title'
//   | 'weather.loading'
//   | 'weather.error'

//   // Chat
//   | 'chat.title'
//   | 'chat.placeholder'
//   | 'chat.send'
//   | 'chat.typing'
//   | 'chat.consultant'
//   | 'chat.error'
//   | 'chat.newConversation'
//   | 'chat.noMessages'
//   | 'chat.welcome'
//   | 'chat.assistantDesc'
//   | 'chat.startButton'
//   | 'chat.sendButton'

//   // Marketplace
//   | 'marketplace.title'
//   | 'marketplace.search'
//   | 'marketplace.filter'
//   | 'marketplace.price'
//   | 'marketplace.region'
//   | 'marketplace.farmer'
//   | 'marketplace.addToCart'
//   | 'marketplace.removeFromCart'
//   | 'marketplace.hero'
//   | 'marketplace.heroSubtitle'
//   | 'marketplace.productsTitle'
//   | 'marketplace.noResults'
//   | 'marketplace.contacts'
//   | 'marketplace.followUs'
//   | 'marketplace.footer'
//   | 'marketplace.location'
//   | 'marketplace.subtitle'
//   | 'marketplace.ourProducts'
//   | 'marketplace.aboutUs'
//   | 'marketplace.aboutText'

//   // Product
//   | 'product.addTitle'
//   | 'product.name'
//   | 'product.description'
//   | 'product.price'
//   | 'product.region'
//   | 'product.farmer'
//   | 'product.image'
//   | 'product.addButton'
//   | 'product.closeButton'
//   | 'product.addProduct'
//   | 'product.alertName'
//   | 'product.alertImage'

//   // Rules
//   | 'rules.title'
//   | 'rules.subtitle'
//   | 'rules.directSales'
//   | 'rules.ethics'
//   | 'rules.quality'
//   | 'rules.payment'
//   | 'rules.reviews'
//   | 'rules.support'
//   | 'rules.agreeButton'

//   // Reviews
//   | 'reviews.title'
//   | 'reviews.add'
//   | 'reviews.cancel'
//   | 'reviews.none'
//   | 'reviews.fillAllFields'
//   | 'reviews.namePlaceholder'
//   | 'reviews.ratingLabel'
//   | 'reviews.ratingTitle'
//   | 'reviews.reviewPlaceholder'
//   | 'reviews.submitButton'
//   | 'reviews.rating1'
//   | 'reviews.rating2'
//   | 'reviews.rating3'
//   | 'reviews.rating4'
//   | 'reviews.rating5'

//   // Cart
//   | 'cart.checkoutButton'
//   | 'cart.total'
//   | 'cart.clearButton'
//   | 'cart.continueShopping'
//   | 'cart.empty'
//   | 'cart.thankYou'
//   | 'cart.title'
//   | 'cart.orderAccepted'
//   | 'cart.testingMessage';

// const translations: Record<Language, Partial<Record<TranslationKey, string>>> = {
//   ru: {
//     // Agro
//     'agro.title': 'Agro_AI Scanner.🇰🇬',
//     'agro.uploadButton': 'Загрузить фото растения',
//     'agro.analyzing': 'Анализ...',
//     'agro.scanning': '🔍 Изучение растения и проверка прогноза погоды...',
//     'agro.aiHeader': 'Технологии распознавания предоставлены Kindwise AI',
//     'agro.aiResponse': 'Ответ агронома:',
//     'agro.weatherBadge': 'Учтен прогноз погоды',
//     'agro.waitMessage': '⏳ Подождите 1 минуту перед следующим анализом.',
//     'agro.error429': '⏳ Слишком много запросов. Подождите 1 минуту.',
//     'agro.error401': '❌ Ошибка авторизации API.',
//     'agro.error500': '🔧 Ошибка сервера.',
//     'agro.errorDefault': '⚠️ Ошибка анализа.',
//     'agro.connectionError': 'Ошибка подключения.',

//     // Agro Weather Status
//     'agro.frost': 'Заморозки! Укройте растения',
//     'agro.heavy_rain': 'Сильный дождь (полив не нужен)',
//     'agro.rain': ' Возможны осадки (химия будет смыта)',
//     'agro.wind': 'Сильный ветер',
//     'agro.ideal': 'Идеальное время для посадки и обработки сада.',
//     'agro.ok': 'Подходящие условия для работы.',

//     // Language
//     'language.select': 'Выбрать язык',
//     'language.russian': 'Русский',
//     'language.kyrgyz': 'Кыргызский',

//     // Navigation
//     'nav.marketplace': 'Маркетплейс',
//     'nav.weather': 'Погода',
//     'nav.chatbot': 'Чат-бот',
//     'nav.agroscanner': 'Агросканер',
//     'nav.brand': 'AgroMind',

//     // Common
//     'common.close': 'Закрыть',
//     'common.cancel': 'Отмена',
//     'common.save': 'Сохранить',
//     'common.loading': 'Загрузка...',
//     'common.error': 'Ошибка',
//     'common.success': 'Успех',

//     // Weather
//     'weather.title': 'Прогноз погоды',
//     'weather.loading': 'Загрузка погоды...',
//     'weather.error': 'Ошибка загрузки погоды',

//     // Chat
//     'chat.title': 'Агро Ассистент',
//     'chat.placeholder': 'Введите ваш вопрос...',
//     'chat.send': 'Отправить',
//     'chat.typing': 'Печатает...',
//     'chat.consultant': 'Агроном-консультант AgroMind',
//     'chat.error': 'Ошибка AI консультации',
//     'chat.newConversation': 'Новый разговор',
//     'chat.noMessages': 'Нет сообщений',
//     'chat.welcome': 'Добро пожаловать в AgroMind AI!',
//     'chat.assistantDesc': 'AI ассистент для агроконсультаций.',
//     'chat.startButton': 'Начать чат',
//     'chat.sendButton': 'Отправить',

//     // Marketplace
//     'marketplace.title': 'Агро маркетплейс',
//     'marketplace.search': 'Поиск товаров...',
//     'marketplace.filter': 'Фильтры',
//     'marketplace.price': 'Цена',
//     'marketplace.region': 'Регион',
//     'marketplace.farmer': 'Фермер',
//     'marketplace.addToCart': 'В корзину',
//     'marketplace.removeFromCart': 'Удалить',
//     'marketplace.hero': 'Добро пожаловать в Agro Marketplace',
//     'marketplace.heroSubtitle': 'Свежие продукты от фермеров',
//     'marketplace.productsTitle': 'Наши продукты',
//     'marketplace.noResults': 'Продукты не найдены',
//     'marketplace.contacts': 'Контакты',
//     'marketplace.followUs': 'Следите за нами',
//     'marketplace.footer': '© 2026 AgroMind',
//     'marketplace.location': 'Бишкек, Кыргызстан',
//     'marketplace.subtitle': 'Продукты от фермеров',
//     'marketplace.ourProducts': 'Наши продукты',
//     'marketplace.aboutUs': 'О нас',
//     'marketplace.aboutText': 'Платформа прямых продаж',

//     // Product
//     'product.addTitle': 'Добавить продукт',
//     'product.name': 'Название:',
//     'product.description': 'Описание:',
//     'product.price': 'Цена:',
//     'product.region': 'Регион:',
//     'product.farmer': 'Фермер:',
//     'product.image': 'Изображение:',
//     'product.addButton': 'Добавить',
//     'product.closeButton': 'Закрыть',
//     'product.addProduct': 'Добавить продукт',
//     'product.alertName': 'Введите название и цену',
//     'product.alertImage': 'Выберите изображение',

//     // Rules
//     'rules.title': 'Правила',
//     'rules.subtitle': 'Ознакомьтесь',
//     'rules.directSales': 'Прямые продажи',
//     'rules.ethics': 'Этика',
//     'rules.quality': 'Качество',
//     'rules.payment': 'Оплата',
//     'rules.reviews': 'Отзывы',
//     'rules.support': 'Поддержка',
//     'rules.agreeButton': 'Согласен',

//     // Reviews
//     'reviews.title': 'Отзывы',
//     'reviews.add': 'Добавить',
//     'reviews.cancel': 'Отмена',
//     'reviews.none': 'Нет отзывов',
//     'reviews.fillAllFields': 'Заполните все поля',
//     'reviews.namePlaceholder': 'Имя',
//     'reviews.ratingLabel': 'Оценка',
//     'reviews.ratingTitle': 'Выбор оценки',
//     'reviews.reviewPlaceholder': 'Отзыв...',
//     'reviews.submitButton': 'Отправить',
//     'reviews.rating1': '★ Плохо',
//     'reviews.rating2': '★★',
//     'reviews.rating3': '★★★',
//     'reviews.rating4': '★★★★',
//     'reviews.rating5': '★★★★★',

//     // Cart
//     'cart.checkoutButton': 'Оформить заказ',
//     'cart.total': 'Итого',
//     'cart.clearButton': 'Очистить',
//     'cart.continueShopping': 'Назад',
//     'cart.empty': 'Корзина пуста',
//     'cart.thankYou': 'Спасибо!',
//     'cart.title': 'Корзина',
//     'cart.orderAccepted': 'Заказ принят',
//     'cart.testingMessage': 'Модуль в тестовом режиме',
//   },

//   ky:{
//     // Agro
//     'agro.title': 'Agro_AI Scanner.🇰🇬',
//     'agro.uploadButton': 'Өсүмдүк фотосун жүктөңүз',
//     'agro.analyzing': 'Анализ...',
//     'agro.scanning': '🔍 Өсүмдүктү изилдөө...',
//     'agro.aiHeader': 'Kindwise AI технологиясы',
//     'agro.aiResponse': 'Агроном жообу:',
//     'agro.weatherBadge': 'Аба ырайы эске алынды',
//     'agro.waitMessage': '⏳ 1 мүнөт күтүңүз',
//     'agro.error429': '⏳ Өтө көп суроо',
//     'agro.error401': '❌ Авторизация катасы',
//     'agro.error500': '🔧 Сервер катасы',
//     'agro.errorDefault': '⚠️ Анализ катасы',
//     'agro.connectionError': 'Байланыш катасы',

//     // Agro Weather Status
//     'agro.frost': 'Үшүк жүрөт! Өсүмдүктөрдү жабыңыз',
//     'agro.heavy_rain': 'Катуу жамгыр (сугаруунун кереги жок)',
//     'agro.rain': 'Жаан жаашы мүмкүн (дарыны жууп кетет)',
//     'agro.wind': 'Катуу шамал',
//     'agro.ideal': 'Отургузуу үчүн эң сонун убакыт.',
//     'agro.ok': 'Иш үчүн ыңгайлуу шарттар.',

//     // Language
//     'language.select': 'Тилди тандаңыз',
//     'language.russian': 'Орус тили',
//     'language.kyrgyz': 'Кыргыз тили',

//     // Navigation
//     'nav.marketplace': 'Маркетплейс',
//     'nav.weather': 'Аба ырайы',
//     'nav.chatbot': 'Чат-бот',
//     'nav.agroscanner': 'Агросканер',
//     'nav.brand': 'AgroMind',

//     // Common
//     'common.close': 'Жабуу',
//     'common.cancel': 'Жокко чыгаруу',
//     'common.save': 'Сактоо',
//     'common.loading': 'Жүктөлүүдө...',
//     'common.error': 'Ката',
//     'common.success': 'Ийгилик',

//     // Weather
//     'weather.title': 'Аба ырайы',
//     'weather.loading': 'Жүктөлүүдө...',
//     'weather.error': 'Ката',

//     // Cart
//     'cart.checkoutButton': 'Буюртма берүү',
//     'cart.total': 'Жыйынтык',
//     'cart.clearButton': 'Тазалоо',
//     'cart.continueShopping': 'Артка',
//     'cart.empty': 'Себет бош',
//     'cart.thankYou': 'Рахмат!',
//     'cart.title': 'Себет',
//     'cart.orderAccepted': 'Кабыл алынды',
//     'cart.testingMessage': 'Тест режиминде',
//   },
// };

// const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const [language, setLanguage] = useState<Language>(() => {
//     const saved = localStorage.getItem('language');
//     return (saved as Language) || 'ru';
//   });

//   useEffect(() => {
//     localStorage.setItem('language', language);
//   }, [language]);

//   const t = (key: TranslationKey): string => {
//     return translations[language][key] || key;
//   };

//   return (
//     <LanguageContext.Provider value={{ language, setLanguage, t }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };

// export const useLanguage = () => {
//   const context = useContext(LanguageContext);
//   if (!context) {
//     throw new Error('useLanguage must be used within a LanguageProvider');
//   }
//   return context;
// };

// export default LanguageProvider;



import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type Language = 'ru' | 'ky';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

type TranslationKey =
  // Agro Scanner
  | 'agro.title'
  | 'agro.uploadButton'
  | 'agro.analyzing'
  | 'agro.scanning'
  | 'agro.aiHeader'
  | 'agro.aiResponse'
  | 'agro.weatherBadge'
  | 'agro.waitMessage'
  | 'agro.error429'
  | 'agro.error401'
  | 'agro.error500'
  | 'agro.errorDefault'
  | 'agro.connectionError'

  // Agro Weather Status
  | 'agro.frost'
  | 'agro.heavy_rain'
  | 'agro.rain'
  | 'agro.wind'
  | 'agro.ideal'
  | 'agro.ok'

  // Language
  | 'language.select'
  | 'language.russian'
  | 'language.kyrgyz'

  // Navigation
  | 'nav.marketplace'
  | 'nav.weather'
  | 'nav.chatbot'
  | 'nav.agroscanner'
  | 'nav.brand'

  // Common
  | 'common.close'
  | 'common.cancel'
  | 'common.save'
  | 'common.loading'
  | 'common.error'
  | 'common.success'

  // Weather
  | 'weather.title'
  | 'weather.loading'
  | 'weather.error'

  // Chat
  | 'chat.title'
  | 'chat.placeholder'
  | 'chat.send'
  | 'chat.typing'
  | 'chat.consultant'
  | 'chat.error'
  | 'chat.newConversation'
  | 'chat.noMessages'
  | 'chat.welcome'
  | 'chat.assistantDesc'
  | 'chat.startButton'
  | 'chat.sendButton'

  // Marketplace
  | 'marketplace.title'
  | 'marketplace.search'
  | 'marketplace.filter'
  | 'marketplace.price'
  | 'marketplace.region'
  | 'marketplace.farmer'
  | 'marketplace.addToCart'
  | 'marketplace.removeFromCart'
  | 'marketplace.hero'
  | 'marketplace.heroSubtitle'
  | 'marketplace.productsTitle'
  | 'marketplace.noResults'
  | 'marketplace.contacts'
  | 'marketplace.followUs'
  | 'marketplace.footer'
  | 'marketplace.location'
  | 'marketplace.subtitle'
  | 'marketplace.ourProducts'
  | 'marketplace.aboutUs'
  | 'marketplace.aboutText'

  // Product
  | 'product.addTitle'
  | 'product.name'
  | 'product.description'
  | 'product.price'
  | 'product.region'
  | 'product.farmer'
  | 'product.image'
  | 'product.addButton'
  | 'product.closeButton'
  | 'product.addProduct'
  | 'product.alertName'
  | 'product.alertImage'

  // Rules
  | 'rules.title'
  | 'rules.subtitle'
  | 'rules.directSales'
  | 'rules.ethics'
  | 'rules.quality'
  | 'rules.payment'
  | 'rules.reviews'
  | 'rules.support'
  | 'rules.agreeButton'

  // Reviews
  | 'reviews.title'
  | 'reviews.add'
  | 'reviews.cancel'
  | 'reviews.none'
  | 'reviews.fillAllFields'
  | 'reviews.namePlaceholder'
  | 'reviews.ratingLabel'
  | 'reviews.ratingTitle'
  | 'reviews.reviewPlaceholder'
  | 'reviews.submitButton'
  | 'reviews.rating1'
  | 'reviews.rating2'
  | 'reviews.rating3'
  | 'reviews.rating4'
  | 'reviews.rating5'

  // Cart
  | 'cart.checkoutButton'
  | 'cart.total'
  | 'cart.clearButton'
  | 'cart.continueShopping'
  | 'cart.empty'
  | 'cart.thankYou'
  | 'cart.title'
  | 'cart.orderAccepted'
  | 'cart.testingMessage';

const translations: Record<Language, Partial<Record<TranslationKey, string>>> = {
  ru: {
    'agro.title': 'AgroScan.🇰🇬',
    'agro.uploadButton': 'Загрузить фото растения',
    'agro.analyzing': 'Анализ...',
    'agro.scanning': '🔍 Изучение растения и проверка прогноза погоды...',
    'agro.aiHeader': 'Технологии распознавания предоставлены Kindwise AI',
    'agro.aiResponse': 'Ответ агронома:',
    'agro.weatherBadge': 'Учтен прогноз погоды',
    'agro.waitMessage': '⏳ Подождите 1 минуту перед следующим анализом.',
    'agro.error429': '⏳ Слишком много запросов. Подождите 1 минуту.',
    'agro.error401': '❌ Ошибка авторизации API.',
    'agro.error500': '🔧 Ошибка сервера.',
    'agro.errorDefault': '⚠️ Ошибка анализа.',
    'agro.connectionError': 'Ошибка подключения.',
    'agro.frost': 'Заморозки! Укройте растения',
    'agro.heavy_rain': 'Сильный дождь (полив не нужен)',
    'agro.rain': ' Возможны осадки (химия будет смыта)',
    'agro.wind': 'Сильный ветер',
    'agro.ideal': 'Идеальное время для посадки и обработки сада.',
    'agro.ok': 'Подходящие условия для работы.',
    'language.select': 'Выбрать язык',
    'language.russian': 'Русский',
    'language.kyrgyz': 'Кыргызский',
    'nav.marketplace': 'Маркетплейс',
    'nav.weather': 'Погода',
    'nav.chatbot': 'Чат-бот',
    'nav.agroscanner': 'Агросканер',
    'nav.brand': 'CodeLone',
    'common.close': 'Закрыть',
    'common.cancel': 'Отмена',
    'common.save': 'Сохранить',
    'common.loading': 'Загрузка...',
    'common.error': 'Ошибка',
    'common.success': 'Успех',
    'weather.title': 'Прогноз погоды',
    'weather.loading': 'Загрузка погоды...',
    'weather.error': 'Ошибка загрузки погоды',
    'chat.title': 'Агро Ассистент',
    'chat.placeholder': 'Введите ваш вопрос...',
    'chat.send': 'Отправить',
    'chat.typing': 'Печатает...',
    'chat.consultant': 'Агроном-консультант AgroScan',
    'chat.error': 'Ошибка AI консультации',
    'chat.newConversation': 'Новый разговор',
    'chat.noMessages': 'Нет сообщений',
    'chat.welcome': 'Добро пожаловать в AgroScan AI!',
    'chat.assistantDesc': 'AI ассистент для агроконсультаций.',
    'chat.startButton': 'Начать чат',
    'chat.sendButton': 'Отправить',
    'marketplace.title': 'Агро маркетплейс',
    'marketplace.search': 'Поиск товаров...',
    'marketplace.filter': 'Фильтры',
    'marketplace.price': 'Цена',
    'marketplace.region': 'Регион',
    'marketplace.farmer': 'Фермер',
    'marketplace.addToCart': 'В корзину',
    'marketplace.removeFromCart': 'Удалить',
    'marketplace.hero': 'Добро пожаловать в Agro Marketplace',
    'marketplace.heroSubtitle': 'Свежие продукты от фермеров',
    'marketplace.productsTitle': 'Наши продукты',
    'marketplace.noResults': 'Продукты не найдены',
    'marketplace.contacts': 'Контакты',
    'marketplace.followUs': 'Следите за нами',
    'marketplace.footer': '© 2026 AgroScan',
    'marketplace.location': 'Бишкек, Кыргызстан',
    'marketplace.subtitle': 'Продукты от фермеров',
    'marketplace.ourProducts': 'Наши продукты',
    'marketplace.aboutUs': 'О нас',
    'marketplace.aboutText': 'Платформа прямых продаж',
    'product.addTitle': 'Добавить продукт',
    'product.name': 'Название:',
    'product.description': 'Описание:',
    'product.price': 'Цена:',
    'product.region': 'Регион:',
    'product.farmer': 'Фермер:',
    'product.image': 'Изображение:',
    'product.addButton': 'Добавить',
    'product.closeButton': 'Закрыть',
    'product.addProduct': 'Добавить продукт',
    'product.alertName': 'Введите название и цену',
    'product.alertImage': 'Выберите изображение',
    'rules.title': 'Правила',
    'rules.subtitle': 'Ознакомьтесь',
    'rules.directSales': 'Прямые продажи',
    'rules.ethics': 'Этика',
    'rules.quality': 'Качество',
    'rules.payment': 'Оплата',
    'rules.reviews': 'Отзывы',
    'rules.support': 'Поддержка',
    'rules.agreeButton': 'Согласен',
    'reviews.title': 'Отзывы',
    'reviews.add': 'Добавить',
    'reviews.cancel': 'Отмена',
    'reviews.none': 'Нет отзывов',
    'reviews.fillAllFields': 'Заполните все поля',
    'reviews.namePlaceholder': 'Имя',
    'reviews.ratingLabel': 'Оценка',
    'reviews.ratingTitle': 'Выбор оценки',
    'reviews.reviewPlaceholder': 'Отзыв...',
    'reviews.submitButton': 'Отправить',
    'reviews.rating1': '★ Плохо',
    'reviews.rating2': '★★',
    'reviews.rating3': '★★★',
    'reviews.rating4': '★★★★',
    'reviews.rating5': '★★★★★',
    'cart.checkoutButton': 'Оформить заказ',
    'cart.total': 'Итого',
    'cart.clearButton': 'Очистить',
    'cart.continueShopping': 'Назад',
    'cart.empty': 'Корзина пуста',
    'cart.thankYou': 'Спасибо!',
    'cart.title': 'Корзина',
    'cart.orderAccepted': 'Заказ принят',
    'cart.testingMessage': 'Модуль в тестовом режиме',
  },

  ky: {
    // Agro
    'agro.title': 'AgroScan.🇰🇬',
    'agro.uploadButton': 'Өсүмдүк фотосун жүктөңүз',
    'agro.analyzing': 'Анализ...',
    'agro.scanning': '🔍 Өсүмдүктү изилдөө...',
    'agro.aiHeader': 'Kindwise AI технологиясы',
    'agro.aiResponse': 'Агроном жообу:',
    'agro.weatherBadge': 'Аба ырайы эске алынды',
    'agro.waitMessage': '⏳ 1 мүнөт күтүңүз',
    'agro.error429': '⏳ Өтө көп суроо',
    'agro.error401': '❌ Авторизация катасы',
    'agro.error500': '🔧 Сервер катасы',
    'agro.errorDefault': '⚠️ Анализ катасы',
    'agro.connectionError': 'Байланыш катасы',
    'agro.frost': 'Үшүк жүрөт! Өсүмдүктөрдү жабыңыз',
    'agro.heavy_rain': 'Катуу жамгыр (сугаруунун кереги жок)',
    'agro.rain': 'Жаан жаашы мүмкүн (дарыны жууп кетет)',
    'agro.wind': 'Катуу шамал',
    'agro.ideal': 'Отургузуу үчүн эң сонун убакыт.',
    'agro.ok': 'Иш үчүн ыңгайлуу шарттар.',

    // Language
    'language.select': 'Тилди тандаңыз',
    'language.russian': 'Орус тили',
    'language.kyrgyz': 'Кыргыз тили',

    // Navigation
    'nav.marketplace': 'Маркетплейс',
    'nav.weather': 'Аба ырайы',
    'nav.chatbot': 'Чат-бот',
    'nav.agroscanner': 'Агросканер',
    'nav.brand': 'CodeLone',

    // Common
    'common.close': 'Жабуу',
    'common.cancel': 'Жокко чыгаруу',
    'common.save': 'Сактоо',
    'common.loading': 'Жүктөлүүдө...',
    'common.error': 'Ката',
    'common.success': 'Ийгилик',

    // Weather
    'weather.title': 'Аба ырайы',
    'weather.loading': 'Жүктөлүүдө...',
    'weather.error': 'Ката',

    // Chat
    'chat.title': 'Агро Ассистент',
    'chat.placeholder': 'Сурооңузду жазыңыз...',
    'chat.send': 'Жиберүү',
    'chat.typing': 'Жазып жатат...',
    'chat.consultant': 'CodeLone агроном-консультанты',
    'chat.error': 'AI консультация катасы',
    'chat.newConversation': 'Жаңы маек',
    'chat.noMessages': 'Каттар жок',
    'chat.welcome': 'AgroAI гa кош келиңиз!',
    'chat.assistantDesc': 'Агро-консультация үчүн AI ассистент.',
    'chat.startButton': 'Чатты баштоо',
    'chat.sendButton': 'Жиберүү',

    // Marketplace
    'marketplace.title': 'Агро маркетплейс',
    'marketplace.search': 'Товарларды издөө...',
    'marketplace.filter': 'Фильтрлер',
    'marketplace.price': 'Баасы',
    'marketplace.region': 'Регион',
    'marketplace.farmer': 'Дыйкан',
    'marketplace.addToCart': 'Себетке салуу',
    'marketplace.removeFromCart': 'Өчүрүү',
    'marketplace.hero': 'Agro Marketplace дүйнөсүнө кош келиңиз',
    'marketplace.heroSubtitle': 'Дыйкандардан жаңы азыктар',
    'marketplace.productsTitle': 'Биздин товарлар',
    'marketplace.noResults': 'Товарлар табылган жок',
    'marketplace.contacts': 'Байланыштар',
    'marketplace.followUs': 'Бизге катталыңыз',
    'marketplace.footer': '© 2026 CodeLone',
    'marketplace.location': 'Бишкек, Кыргызстан',
    'marketplace.subtitle': 'Дыйкандардан түз азыктар',
    'marketplace.ourProducts': 'Биздин продукциялар',
    'marketplace.aboutUs': 'Биз жөнүндө',
    'marketplace.aboutText': 'Түз сатуу платформасы',

    // Product
    'product.addTitle': 'Товар кошуу',
    'product.name': 'Аталышы:',
    'product.description': 'Сүрөттөмөсү:',
    'product.price': 'Баасы:',
    'product.region': 'Регион:',
    'product.farmer': 'Дыйкан:',
    'product.image': 'Сүрөт:',
    'product.addButton': 'Кошуу',
    'product.closeButton': 'Жабуу',
    'product.addProduct': 'Продукт кошуу',
    'product.alertName': 'Аталышын жана баасын жазыңыз',
    'product.alertImage': 'Сүрөт тандаңыз',

    // Rules
    'rules.title': 'Эрежелер',
    'rules.subtitle': 'Таанышып чыгыңыз',
    'rules.directSales': 'Түз сатуу',
    'rules.ethics': 'Этика',
    'rules.quality': 'Сапат',
    'rules.payment': 'Төлөм',
    'rules.reviews': 'Пикирлер',
    'rules.support': 'Колдоо',
    'rules.agreeButton': 'Макулмун',

    // Reviews
    'reviews.title': 'Пикирлер',
    'reviews.add': 'Кошуу',
    'reviews.cancel': 'Жокко чыгаруу',
    'reviews.none': 'Пикирлер жок',
    'reviews.fillAllFields': 'Бардык талааларды толтуруңуз',
    'reviews.namePlaceholder': 'Атыңыз',
    'reviews.ratingLabel': 'Баалоо',
    'reviews.ratingTitle': 'Баа тандаңыз',
    'reviews.reviewPlaceholder': 'Пикир калтырыңыз...',
    'reviews.submitButton': 'Жиберүү',
    'reviews.rating1': '★ Начар',
    'reviews.rating2': '★★',
    'reviews.rating3': '★★★',
    'reviews.rating4': '★★★★',
    'reviews.rating5': '★★★★★',

    // Cart
    'cart.checkoutButton': 'Буюртма берүү',
    'cart.total': 'Жыйынтык',
    'cart.clearButton': 'Тазалоо',
    'cart.continueShopping': 'Артка',
    'cart.empty': 'Себет бош',
    'cart.thankYou': 'Рахмат!',
    'cart.title': 'Себет',
    'cart.orderAccepted': 'Кабыл алынды',
    'cart.testingMessage': 'Тест режиминде',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ru';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations['ru'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageProvider;