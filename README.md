# Mirangel

Сайт питомника британских короткошёрстных и длинношёрстных кошек.

## Стек
- React + Vite
- React Router
- Decap CMS
- Cloudflare Pages

## Локальный запуск
```bash
npm install
npm run dev
```

## Сборка
```bash
npm run build
```

## Администрирование
Панель находится по адресу `/admin/`. Перед использованием GitHub backend необходимо настроить OAuth proxy (например, Cloudflare Worker) и указать его `base_url` и `auth_endpoint` в `public/admin/config.yml`.

## Контент
Карточки животных находятся в `content/cats/`, новости — в `content/news/`. Фотографии CMS сохраняет в `public/images/uploads/`.

## Перед публикацией
Замените демонстрационные тексты, контакты и добавьте реальные фотографии питомника.