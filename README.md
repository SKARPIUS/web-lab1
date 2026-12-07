# Лабораторная работа № 1 — «Food Construct»

Главная страница сайта компании, доставляющей бизнес-ланчи в Москве, свёрстанная на HTML5 и оформленная с помощью CSS. Предмет: «Основы веб-технологий».

**Готовые ссылки для сдачи:**

- Сайт на хостинге: <https://skarpius.github.io/web-lab1/> (GitHub Pages), резервная копия — <https://food-construct-lab1.netlify.app/>
- Репозиторий с кодом: <https://github.com/SKARPIUS/web-lab1>

## Структура проекта

```
lab1/
├── index.html          # главная страница (лабораторная работа 1)
├── menu.html           # страница «Собрать ланч» (заглушка для следующих работ)
├── orders.html         # страница «Заказы» (заглушка для следующих работ)
├── css/
│   └── style.css       # все стили сайта
├── images/
│   └── 1683967488_d49474.jpg   # фотография блюд на главной странице
├── .htmlhintrc         # настройки HTMLHint
└── README.md
```

## Как открыть локально

Просто откройте `index.html` в браузере (двойной клик по файлу). Для проверки по локальному адресу можно запустить любой статический сервер, например:

```bash
python -m http.server 8000
```

и открыть <http://localhost:8000>.

## Как проверялся код

- HTML: валидатор W3C <https://validator.w3.org> — 0 ошибок и предупреждений для всех трёх страниц.
- HTMLHint (конфиг `.htmlhintrc`) — 0 ошибок.
- Проверена вёрстка на ширинах 1440, 1024, 768 и 390 px — горизонтальной прокрутки нет.

## Соответствие требованиям задания

| Требование | Где реализовано |
| --- | --- |
| `header` с заголовком `h1` и блоком `nav` | `index.html`, шапка сайта |
| Ссылки `a` в навигации, «Контакты» — якорь к футеру | `<a href="#contacts">` |
| `main` с основным содержимым | `index.html` |
| `section` «О нас»: `h2`, `img`, `p` | первый блок `main` |
| `section` «Преимущества»: `h2` и маркированный список `ul` (3 пункта) | второй блок `main` |
| `section` «Топ-5 популярных блюд»: `h2` и `table` (5 строк) | третий блок `main` |
| `footer` с контактными данными (`p`, `a`, `tel:`) | низ страницы |
| Google-шрифт, применённый ко всему тексту | Montserrat, подключён в `<head>` |
| CSS: `box-sizing: border-box` на универсальном селекторе | `css/style.css` |
| CSS: `margin`, `padding` у блоков | `css/style.css` |
| CSS: `font-family`, `font-size`, `font-weight`, `color` | `css/style.css` |
| CSS: `width`, `height` для изображения | `.about__image` |
| CSS: `padding`, `border`, `border-collapse: collapse`, `text-align` для таблицы | `.popular__table` |
| CSS: `text-decoration: none`, `font-family`, `font-size`, `color` и `:hover` для ссылок | `.nav__link`, `.footer__link` |
| CSS: `background-color: black`, `color: white` у футера | `.footer` |

## Публикация сайта

Требования лабораторной предполагают две ссылки: на хостинг и на репозиторий GitHub.

**GitHub Pages**

1. Создайте репозиторий на GitHub (например, `web-lab1`) и запушьте этот код:

   ```bash
   git remote add origin https://github.com/ВАШ_ЛОГИН/web-lab1.git
   git branch -M main
   git push -u origin main
   ```

2. В репозитории: **Settings → Pages → Source: Deploy from a branch → Branch: main, папка `/ (root)` → Save**.
3. Через минуту сайт будет доступен по адресу `https://ВАШ_ЛОГИН.github.io/web-lab1/`.

**Netlify** (вариант из задания)

1. Зайдите на <https://app.netlify.com/drop> и перетащите папку `lab1` — сайт опубликуется сразу, без репозитория.
2. Либо **Add new site → Import an existing project**, выберите репозиторий GitHub; build command оставьте пустым, publish directory — `/`.
