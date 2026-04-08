# 🚀 Подробный гайд по деплою SkillPath

## Лучший способ: Railway + Vercel (бесплатно, стабильно)

### Часть 1: Деплой бэкенда на Railway

**Почему Railway?**
- $5 бесплатных кредитов каждый месяц
- Не засыпает как Render
- Простая настройка через GitHub
- Автоматические деплои

**Пошагово:**

1. **Регистрация**
   - Откройте https://railway.app
   - Нажмите "Login" → "Login with GitHub"
   - Авторизуйтесь через GitHub

2. **Создание проекта**
   - Нажмите **New Project**
   - Выберите **Deploy from GitHub repo**
   - Выберите ваш репозиторий `skillpath`

3. **Настройка бэкенда**
   - Railway автоматически обнаружит `backend/package.json`
   - Нажмите на сервис → Settings
   - **Root Directory**: установите `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`

4. **Переменные окружения**
   - Перейдите во вкладку **Variables**
   - Нажмите **Add Variable**
   - Добавьте:
     ```
     OPENROUTER_API_KEY = sk-or-v1-b3f18e4...  (ваш ключ из backend/.env)
     PORT = 3001
     ```

5. **Деплой**
   - Нажмите **Deploy**
   - Подождите 1-2 минуты
   - Скопируйте URL (вида: `https://skillpath-backend.up.railway.app`)

6. **Проверка**
   - Откройте: `https://ваш-backend.up.railway.app/api/roadmap/specialties`
   - Должен вернуться JSON со списком специальностей

---

### Часть 2: Деплой фронтенда на Vercel

**Почему Vercel?**
- Полностью бесплатно
- Автоматические HTTPS
- Быстрый CDN
- Простая настройка

**Пошагово:**

1. **Регистрация**
   - Откройте https://vercel.com
   - Нажмите "Sign Up" → "Continue with GitHub"

2. **Импорт проекта**
   - Нажмите **Add New...** → **Project**
   - Найдите ваш репозиторий `skillpath`
   - Нажмите **Import**

3. **Настройки сборки**
   - **Framework Preset**: Выберите `Vite`
   - **Root Directory**: нажмите "Edit" → установите `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Переменные окружения**
   - Нажмите **Environment Variables**
   - Добавьте:
     ```
     Key: VITE_API_URL
     Value: https://ваш-backend.up.railway.app/api
     ```
   - ⚠️ Важно: в конце должен быть `/api`, без слэша на конце!

5. **Деплой**
   - Нажмите **Deploy**
   - Подождите 1-2 минуты
   - Готово! Ваш URL: `https://skillpath-xxx.vercel.app`

---

## Альтернатива: Fly.io + Netlify

### Бэкенд на Fly.io

```bash
# 1. Установка
brew install flyctl

# 2. Регистрация
fly auth signup

# 3. Инициализация
cd backend
fly launch --name skillpath-backend --region ams

# 4. Добавление ключа
fly secrets set OPENROUTER_API_KEY=sk-or-v1-b3f18e4...

# 5. Деплой
fly deploy
```

URL будет: `https://skillpath-backend.fly.dev`

### Фронтенд на Netlify

```bash
# Установка CLI
npm install -g netlify-cli

# Деплой
cd frontend
VITE_API_URL=https://skillpath-backend.fly.dev/api npm run build
netlify deploy --prod --dir=dist
```

Или просто: https://app.netlify.com/drop → перетащите `frontend/dist`

---

## Быстрый вариант: Туннель (пока включен Mac)

### ngrok (1 час бесплатно)

```bash
# Терминал 1
cd backend && npm start

# Терминал 2  
cd frontend && npm run dev

# Терминал 3
npx ngrok http 5173
```

Ссылка: `https://abc123.ngrok-free.app`

### Cloudflare Tunnel (бесплатно, без лимита времени)

```bash
brew install cloudflared
cloudflared tunnel --url http://localhost:5173
```

### localtunnel (бесплатно)

```bash
npm install -g localtunnel
lt --port 5173
```

Ссылка: `https://abc-123.loca.lt`

---

## Troubleshooting

### "Network Error" в консоли
**Проблема:** Фронтенд не может достучаться до бэкенда

**Решение:**
1. Проверьте что `VITE_API_URL` установлен правильно
2. Откройте `https://ваш-backend/api/roadmap/specialties` — должен вернуться JSON
3. Если бэкенд не отвечает — проверьте его логи на Railway

### "OPENROUTER_API_KEY is not defined"
**Проблема:** Бэкенд не знает API ключ

**Решение:**
1. На Railway: Variables → добавьте `OPENROUTER_API_KEY`
2. После добавления переменных Railway автоматически перезапустит сервис

### CORS ошибки
**Проблема:** Браузер блокирует запросы

**Решение:**
- CORS уже настроен в `backend/server.js`
- Убедитесь что URL бэкенда начинается с `https://`
- Проверьте что нет опечаток в `VITE_API_URL`

### Пустой экран после деплоя
**Проблема:** Vercel/Netlify показывает пустую страницу

**Решение:**
1. Откройте Console (F12) → посмотрите ошибки
2. Часто проблема в том что `VITE_API_URL` не был установлен при сборке
3. На Vercel: Settings → Environment Variables → добавьте `VITE_API_URL` → Redeploy
4. На Netlify: Site settings → Environment variables → добавьте → Trigger deploy

---

## Проверка работоспособности

После деплоя проверьте:

1. ✅ Главная страница открывается
2. ✅ Можно выбрать специальность
3. ✅ Можно добавить навыки
4. ✅ Кнопка "Создать дорожную карту" работает
5. ✅ AI генерирует roadmap (занимает 10-30 секунд)
6. ✅ Можно пройти тест

Если всё работает — поздравляю! 🎉
