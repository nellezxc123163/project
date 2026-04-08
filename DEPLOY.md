# 🚀 Деплой SkillPath в интернет

## Вариант 1: Railway (бэкенд) + Vercel (фронтенд) — РЕКОМЕНДУЕТСЯ

### Шаг 1: Деплой бэкенда на Railway

1. Зайдите на https://railway.app и войдите через GitHub
2. Нажмите **New Project** → **Deploy from GitHub repo**
3. Выберите ваш репозиторий
4. Настройки:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Добавьте переменные окружения (Variables):
   - `OPENROUTER_API_KEY` = `sk-or-v1-b3f18e4...` (ваш ключ из backend/.env)
   - `PORT` = `3001`
6. Нажмите **Deploy**
7. Скопируйте URL бэкенда (вида: `https://skillpath-backend.up.railway.app`)

> ✅ Railway бесплатный: $5 кредитов/месяц (хватит надолго)

### Шаг 2: Деплой фронтенда на Vercel

1. Зайдите на https://vercel.com/new
2. Импортируйте ваш GitHub репозиторий
3. Настройки:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variable**:
     - `VITE_API_URL` = `https://ваш-backend.up.railway.app/api`
4. Нажмите **Deploy**

**Результат:** Ваш сайт доступен по адресу `https://skillpath.vercel.app` 🎉

---

## Вариант 2: Fly.io (бэкенд) + Netlify (фронтенд)

### Шаг 1: Деплой бэкенда на Fly.io

```bash
# Установка flyctl
brew install flyctl

# Авторизация
fly auth signup  # или fly auth login

# Инициализация приложения
cd backend
fly launch --name skillpath-backend

# Добавление переменных окружения
fly secrets set OPENROUTER_API_KEY=sk-or-v1-b3f18e4...

# Деплой
fly deploy
```

Получите URL: `https://skillpath-backend.fly.dev`

### Шаг 2: Деплой фронтенда на Netlify

```bash
# Установка CLI
npm install -g netlify-cli

# Сборка и деплой
cd frontend
VITE_API_URL=https://skillpath-backend.fly.dev/api npm run build
netlify deploy --prod --dir=dist
```

Или просто перетащите папку `frontend/dist` на https://app.netlify.com/drop

---

## Вариант 3: Koyeb (бэкенд) + Cloudflare Pages (фронтенд)

### Шаг 1: Деплой бэкенда на Koyeb

1. https://app.koyeb.com → New Service
2. Выберите GitHub репозиторий
3. Настройки:
   - **Builder**: Buildpack
   - **Run command**: `node server.js`
   - **Exposed port**: `3001`
   - **Environment variables**:
     - `OPENROUTER_API_KEY` = ваш ключ
4. Deploy → скопируйте URL

### Шаг 2: Деплой фронтенда на Cloudflare Pages

1. https://pages.cloudflare.com → Create a page
2. Подключите GitHub
3. Настройки:
   - **Build command**: `cd frontend && npm install && npm run build`
   - **Build output directory**: `frontend/dist`
   - **Environment variables**: `VITE_API_URL=https://ваш-backend.koyeb.app/api`

---

## Вариант 4: Временный доступ через туннель (быстро, на 1-2 часа)

### Используем ngrok

```bash
# Терминал 1: бэкенд
cd backend && npm start

# Терминал 2: фронтенд
cd frontend && npm run dev

# Терминал 3: публичный туннель
npx ngrok http 5173
```

Получите ссылку: `https://abc123.ngrok-free.app`

> ⚠️ Работает только пока включен ваш Mac!

### Используем Cloudflare Tunnel (бесплатно, без регистрации)

```bash
brew install cloudflared
cloudflared tunnel --url http://localhost:5173
```

### Используем localtunnel

```bash
npm install -g localtunnel
lt --port 5173
```

Получите ссылку вида: `https://abc-123.loca.lt`

---

## Вариант 5: Полностью статический сайт (без бэкенда)

Если нужно **только показать** сайт без AI-функционала:

```bash
cd frontend && npm run build
```

Затем перетащите папку `frontend/dist` на:
- https://app.netlify.com/drop (мгновенно)
- Или загрузите на GitHub Pages
- Или на Vercel/Cloudflare Pages

> ⚠️ Без бэкенда не будет работать генерация roadmap и тестов

---

## Проверка после деплоя

1. Откройте URL вашего фронтенда
2. Выберите специальность
3. Добавьте навыки
4. Нажмите "Создать дорожную карту"
5. Если работает — отлично! 🎉

## Если что-то не работает

**Ошибка "Network Error" или "Failed to fetch":**
- Проверьте что `VITE_API_URL` указан правильно
- Откройте консоль браузера (F12) и посмотрите ошибки
- Проверьте логи бэкенда на Railway/Fly.io/Koyeb

**Ошибка API:**
- Убедитесь что `OPENROUTER_API_KEY` установлен на бэкенде
- Проверьте что бэкенд доступен: откройте `https://ваш-backend/api/roadmap/specialties`

**CORS ошибки:**
- Бэкенд уже настроен с CORS, проблем быть не должно
- Проверьте что URL бэкенда начинается с `https://`

---

## Полезные ссылки

- Получить OpenRouter API key: https://openrouter.ai (бесплатно)
- Railway: https://railway.app
- Vercel: https://vercel.com
- Fly.io: https://fly.io
- Koyeb: https://koyeb.com
- Netlify: https://netlify.com
- Cloudflare Pages: https://pages.cloudflare.com
