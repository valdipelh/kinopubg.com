# kinopubg.com — Альтернативы Кинопаб: смотри фильмы и сериалы онлайн

> Кинопаб не работает? Мы подскажем, где смотреть фильмы и сериалы без проблем.

<p align="center">
  <img src="public/seriescast/seriescast.jpg" alt="SeriesCast — главная рекомендация" width="600">
</p>

## Что такое kinopubg.com

kinopubg.ru — это сервис-агрегатор, который помогает найти, где посмотреть любой фильм или сериал онлайн. Мы собрали каталог из **12 000+ фильмов** и **8 000+ сериалов** с рейтингами, описаниями и прямыми ссылками на просмотровые платформы.

Сайт работает как навигатор по стриминговым сервисам: заходишь, находишь нужный фильм и видишь все площадки, где его можно посмотреть прямо сейчас.

## Почему люди ищут альтернативы Кинопаб

Кинопаб (kino.pub) — известный стриминговый сервис, который в 2026 году сталкивается с рядом проблем:

- **Блокировки провайдеров** — без VPN сервис не работает у большинства российских пользователей
- **VPN тоже блокируется** — Cloudflare отклоняет подключения через популярные VPN-сервисы
- **Ошибки авторизации** — код приходит, но не принимается; бесконечная загрузка после входа
- **Баги после обновлений** — приложения зависают, не грузят контент, вылетают
- **Нет официальных приложений** — в Google Play и App Store ничего не найти, установка только через APK и обходные пути
- **iOS/Apple TV** — поддержка практически отсутствует

Мы не являемся сервисом Кинопаб и не связаны с ним. Наш сайт помогает пользователям, у которых Кинопаб не работает, найти удобные альтернативы для просмотра.

## Рекомендуем: SeriesCast

<p align="center">
  <img src="public/logo/SeriesCast.png" alt="SeriesCast логотип" width="200">
</p>

**SeriesCast** — лучшая альтернатива Кинопаб на сегодня:

| | SeriesCast | Кинопаб |
|---|---|---|
| Бесплатный триал | 3 дня | Нет |
| Нужна банковская карта | Нет | Да |
| Нужен VPN | Нет | Да |
| Реклама | Нет | Нет |
| Цена | 0–300 ₽/мес | 150–300 ₽/мес |

Для активации бесплатного периода не нужна карта — достаточно подключить Telegram-бота. Никаких хитростей, никаких скрытых подписок.

### Как подключить SeriesCast — 3 простых шага

<p align="center">
  <img src="public/seriescast/pic1.png" alt="Шаг 1: Регистрация на SeriesCast" width="280">
  <img src="public/seriescast/pic2.png" alt="Шаг 2: Подтверждение E-mail" width="280">
  <img src="public/seriescast/pic3.png" alt="Шаг 3: Подключение Telegram-бота" width="280">
</p>

1. Зарегистрируйся на **seriescast.cc**
2. Подтверди свой E-mail
3. Подключи Telegram-бота — и получи **3 дня бесплатно**

## Что есть на сайте

### Фильмы — 12 000+

Полный каталог фильмов с рейтингами Кинопоиска и IMDb. Сортировка по рейтингу — от «Побега из Шоушенка» до новинок. У каждого фильма:

- Постер и описание
- Рейтинг Кинопоиск + IMDb
- Ссылки на просмотр: SeriesCast, Кинопоиск и все рабочие зеркала (Gold, Film, GG, CX, VIP, CFD)

### Сериалы — 8 000+

Каталог сериалов от «Друзей» до выходящих сейчас. Та же структура — рейтинг, описание, ссылки на все платформы.

### Подборки — 68 коллекций

Тематические подборки для тех, кто не знает, что посмотреть:

- По жанрам: фильмы про вампиров, космос, зомби, любовь, подростков...
- По наградам: лауреаты «Оскара», «Золотого глобуса», BAFTA, «Сезар»...
- Специальные: блокбастеры, лучшие экранизации, пересматриваем любимое...

## SEO-преимущества

Сайт оптимизирован под поисковые запросы, связанные с Кинопаб:

- **19 000+ статических страниц** — каждая проиндексирована поисковиками
- Уникальные title и description на каждой странице
- Canonical URL, Open Graph, Twitter Card
- Автоматический sitemap.xml и robots.txt
- Молниеносная загрузка — статический HTML, никаких JS-фреймворков
- Мобильно-адаптивный дизайн

## Техническая реализация

| Параметр | Значение |
|---|---|
| Фреймворк | Astro 6 (Static Site Generation) |
| Страниц | 19 782 |
| Время сборки | ~27 секунд |
| JS на клиенте | 0 КБ |
| Хостинг | Любой статический (Cloudflare Pages, Netlify, Vercel) |

### Структура проекта

```
src/
├── pages/
│   ├── index.astro              # Главная
│   ├── movies/                  # Фильмы (каталог + страницы)
│   ├── serials/                 # Сериалы (каталог + страницы)
│   ├── collections/             # Подборки
│   └── seriescast/              # Промо SeriesCast
├── components/                  # Карточки, ссылки, пагинация
├── layouts/                     # Базовый layout с SEO
├── styles/                      # Глобальные стили, тёмная тема
└── utils/                       # Парсер CSV, генератор ссылок
```

### Данные

Весь контент хранится в CSV-файлах в `data/`:

- `movies.csv` — 12 385 фильмов
- `serials.csv` — 8 477 сериалов
- `collections.csv` — 2 746 записей в 68 подборках

Ссылки на просмотровые платформы генерируются автоматически для каждого фильма и сериала.

## Быстрый старт

```bash
# Установка
npm install

# Разработка
npm run dev

# Сборка
npm run build

# Превью
npm run preview
```

Требуется Node.js 22+.

## Конкуренты и альтернативы

На сайте представлены ссылки на все основные платформы просмотра:

### Платные официальные

<p>
  <img src="public/logo/Кинопоиск HD.png" alt="Кинопоиск HD" width="48">
  <img src="public/logo/Okko.jpg" alt="Okko" width="48">
  <img src="public/logo/IVI.png" alt="IVI" width="48">
  <img src="public/logo/START.jpg" alt="START" width="48">
  <img src="public/logo/Wink.png" alt="Wink" width="48">
  <img src="public/logo/Premier.png" alt="Premier" width="48">
  <img src="public/logo/Амедиатека.png" alt="Амедиатека" width="48">
  <img src="public/logo/Netflix.png" alt="Netflix" width="48">
  <img src="public/logo/Apple TV+.png" alt="Apple TV+" width="48">
  <img src="public/logo/Amazon Prime Video.jpg" alt="Amazon Prime Video" width="48">
  <img src="public/logo/Disney+.webp" alt="Disney+" width="48">
</p>

**Кинопоиск HD** · **Okko** · **IVI** · **START** · **Wink** · **Premier** · **Амедиатека** · **Netflix** · **Apple TV+** · **Amazon Prime Video** · **Disney+**

### Доступные

<p>
  <img src="public/logo/SeriesCast.png" alt="SeriesCast" width="48">
  <img src="public/logo/Кинопаб.webp" alt="Кинопаб" width="48">
  <img src="public/logo/Soap4.me.png" alt="Soap4.me" width="48">
  <img src="public/logo/Lampa.png" alt="Lampa" width="48">
  <img src="public/logo/LazyMedia Deluxe.webp" alt="LazyMedia Deluxe" width="48">
  <img src="public/logo/Zona.png" alt="Zona" width="48">
  <img src="public/logo/Filmix.png" alt="Filmix" width="48">
</p>

**SeriesCast** (рекомендуем) · **Кинопаб** · **Soap4.me** · **Lampa** · **LazyMedia Deluxe** · **Zona** · **Filmix**

### Бесплатные с рекламой

<p>
  <img src="public/logo/HDrezka.webp" alt="HDrezka" width="48">
  <img src="public/logo/Rezka.png" alt="Rezka" width="48">
  <img src="public/logo/LordFilm.png" alt="LordFilm" width="48">
  <img src="public/logo/Kinogo.jpg" alt="Kinogo" width="48">
  <img src="public/logo/Seasonvar.png" alt="Seasonvar" width="48">
  <img src="public/logo/SerialZona.jpg" alt="SerialZona" width="48">
  <img src="public/logo/VseSeriali.jpg" alt="VseSeriali" width="48">
  <img src="public/logo/Zetflix.png" alt="Zetflix" width="48">
  <img src="public/logo/Kinokrad.jpg" alt="Kinokrad" width="48">
  <img src="public/logo/Baskino.webp" alt="Baskino" width="48">
  <img src="public/logo/Gidonline.png" alt="Gidonline" width="48">
</p>

**HDrezka** · **Rezka** · **LordFilm** · **Kinogo** · **Seasonvar** · **SerialZona** · **VseSeriali** · **Zetflix** · **Kinokrad** · **Baskino** · **Gidonline**

---

<p align="center">
  <strong>kinopubg.com</strong> — твой навигатор по стримингу.<br>
  Нашёл фильм → выбрал площадку → смотри.
</p>
