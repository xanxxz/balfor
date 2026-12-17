# BALFOR

Сайт на Next.js и TypeScript. Форма на `/contacts/` отправляет заявки через `POST /api/contact/` по SMTP. База данных не нужна.

## Запуск и размещение

Проект рассчитан на Node.js 22. Для размещения нужны исходники и серверная сборка Next.js. Задайте переменные из следующего раздела до сборки и выполните из корня проекта:

```bash
npm ci
npm run build
npm start -- --hostname 127.0.0.1 --port 3000
```

Направьте HTTPS-трафик с домена на этот процесс, включая `/api/contact/` и `/_next/`. Для запуска на корневом домене оставьте `NEXT_PUBLIC_BASE_PATH` пустым, а `BALFOR_STATIC_EXPORT` незаданным. Файлы из `out/` не содержат сервер формы.

Для локальной разработки используйте `npm ci` и `npm run dev`. По умолчанию сайт будет на `http://localhost:3000`.

## Переменные окружения

Задайте их в окружении приложения или в `.env.local` в корне проекта. Шаблон есть в [`.env.example`](.env.example).

```dotenv
NEXT_PUBLIC_SITE_URL=https://bal-for.ru/
NEXT_PUBLIC_SITE_INDEXABLE=true
NEXT_PUBLIC_CONTACT_FORM_ENABLED=true

SMTP_HOST=mail.pantus.ru
SMTP_PORT=465
SMTP_USER=mail@bal-for.ru
SMTP_PASSWORD=
SMTP_FROM=mail@bal-for.ru
SMTP_TO=sale@bal-for.ru
```

- В `NEXT_PUBLIC_SITE_URL` укажите фактический HTTPS-адрес. Он используется для канонических URL и sitemap. После изменения `NEXT_PUBLIC_*` соберите сайт заново.
- В `SMTP_PASSWORD` впишите пароль приложения для `mail@bal-for.ru`. Пароль хранится на сервере и не коммитится. После изменения SMTP достаточно перезапустить приложение.
- Для отправки нужен исходящий TCP 465 до `mail.pantus.ru`. Это имя совпадает с TLS-сертификатом почтового сервера. Если `SMTP_TO` не задан, письма идут на `sale@bal-for.ru`.

## После размещения

1. Откройте `/contacts/`, отправьте тестовую заявку и подтвердите получение письма на `SMTP_TO`.
2. Проверьте, что `/robots.txt` и `/sitemap.xml` открываются по HTTPS и содержат адрес рабочего домена.
3. Если форма возвращает **503**, проверьте переменные SMTP. При **502** смотрите ошибку SMTP в логах процесса Next.js и проверьте доступность порта 465 с хостинга.

## Где менять проект

- [`src/app/`](src/app/) — страницы, метаданные и маршрут формы.
- [`src/content/balfor.json`](src/content/balfor.json) — тексты. [`src/lib/contacts.ts`](src/lib/contacts.ts) — контакты.
- [`ContactSection.tsx`](src/components/ContactSection/ContactSection.tsx) — форма. [`contact-route.ts`](src/server/contact-route.ts) — проверка заявки и отправка письма.
- [`public/`](public/) — изображения, видео и документы.
