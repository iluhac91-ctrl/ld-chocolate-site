# Ld_chocolate — Next.js сайт

Готовый одностраничный сайт для бренда корпусных конфет Ld_chocolate.

## Что внутри
- Next.js проект
- адаптивная главная страница
- блоки: hero, наборы, о бренде, вкусы, галерея, доставка, контакты
- уже подключены ваши ссылки: Instagram, Telegram, WhatsApp
- в `public/images` уже лежат выбранные фотографии из чата

## Как запустить локально
```bash
npm install
npm run dev
```

Потом открыть:
```bash
http://localhost:3000
```

## Как загрузить на Vercel
1. Создайте аккаунт на Vercel
2. Залейте этот проект в GitHub
3. В Vercel нажмите `Add New Project`
4. Выберите репозиторий
5. Нажмите `Deploy`

## Где менять цены
Файл:
- `app/page.js`

Ищите массив `products`.

## Где менять тексты
Файл:
- `app/page.js`

## Где менять фото
Папка:
- `public/images`

Если захотите заменить картинки, просто сохраните новые файлы с теми же именами или поменяйте пути в `app/page.js`.

## Текущие имена картинок
- `logo.jpg`
- `hero-dubai.jpg`
- `box-red-white.jpg`
- `process-table.jpg`
- `gift-boxes-lilac.jpg`
- `red-hearts.jpg`
- `cars-box.jpg`
- `box-9-hearts.jpg`
- `box-16-classic.jpg`
- `box-25-green.jpg`
- `gallery-classic.jpg`
- `gallery-assorted.jpg`

## Что можно добавить следующим шагом
- реальные цены
- отдельную страницу каталога
- видео-блок
- форму отправки заявок на почту или в Telegram
- SEO мета-теги и favicon
- политику конфиденциальности
