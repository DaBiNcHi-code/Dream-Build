# Dream Build — сайт строительной компании

Одностраничный лендинг: HTML, CSS и немного JavaScript. Без сборщиков и зависимостей.

## Структура

```
.
├── index.html
├── static/
│   ├── css/style.css
│   ├── js/main.js
│   └── videos/build-lending.mp4
└── README.md
```

## Запуск

Открой `index.html` в браузере (двойной клик или перетащи файл в окно браузера).

Если видео не воспроизводится — подними локальный сервер:

```bash
cd /Users/tretyakov/projects/tretyakov-downloads-full-stack-developer-telegram
python3 -m http.server 8080
```

Сайт: [http://localhost:8080](http://localhost:8080)

## Секции

- **Hero** — фоновое видео, заголовок, кнопка «Связаться»
- **Услуги** — 4 карточки
- **О компании** — текст и статистика
- **Контакты** — телефон, email, адрес, форма
