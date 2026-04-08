#!/bin/bash

echo "🚀 SkillPath - Быстрый деплой"
echo "==============================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Инициализация Git репозитория..."
    git init
    git add .
    git commit -m "Initial commit - SkillPath project"
    echo "✅ Git репозиторий создан!"
    echo ""
fi

echo "Выберите способ деплоя:"
echo ""
echo "1️⃣  Railway (бэкенд) + Vercel (фронтенд) - РЕКОМЕНДУЕТСЯ"
echo "2️⃣  Fly.io (бэкенд) + Netlify (фронтенд)"
echo "3️⃣  ngrok туннель (временно, для демонстрации)"
echo "4️⃣  Cloudflare Tunnel (бесплатно, без лимита)"
echo "5️⃣  Показать подробные инструкции"
echo ""

read -p "Ваш выбор (1-5): " choice

case $choice in
    1)
        echo ""
        echo "📋 Шаг 1: Деплой бэкенда на Railway"
        echo "------------------------------------"
        echo "1. Зайдите на https://railway.app"
        echo "2. Войдите через GitHub"
        echo "3. New Project → Deploy from GitHub repo"
        echo "4. Выберите ваш репозиторий"
        echo "5. Настройки сервиса:"
        echo "   - Root Directory: backend"
        echo "   - Build Command: npm install"
        echo "   - Start Command: node server.js"
        echo "6. Variables → добавьте:"
        echo "   OPENROUTER_API_KEY = sk-or-v1-... (ваш ключ)"
        echo "   PORT = 3001"
        echo "7. Deploy → скопируйте URL"
        echo ""
        read -p "URL вашего бэкенда (например: https://xxx.up.railway.app): " backend_url
        
        if [ -z "$backend_url" ]; then
            echo "⚠️  Вы не ввели URL бэкенда"
            exit 1
        fi
        
        echo ""
        echo "📋 Шаг 2: Деплой фронтенда на Vercel"
        echo "-------------------------------------"
        echo "1. Установите Vercel CLI: npm i -g vercel"
        echo "2. Выполните: cd frontend && vercel"
        echo "3. При настройках укажите переменную:"
        echo "   VITE_API_URL=${backend_url}/api"
        echo ""
        echo "Или через веб-интерфейс:"
        echo "1. Зайдите на https://vercel.com/new"
        echo "2. Импортируйте проект"
        echo "3. Root Directory: frontend"
        echo "4. Environment Variables:"
        echo "   VITE_API_URL=${backend_url}/api"
        echo "5. Deploy!"
        echo ""
        ;;
    
    2)
        echo ""
        echo "📋 Шаг 1: Деплой бэкенда на Fly.io"
        echo "-----------------------------------"
        echo ""
        
        if ! command -v fly &> /dev/null; then
            echo "⚠️  flyctl не установлен"
            echo "Установите: brew install flyctl"
            echo ""
            read -p "Продолжить? (y/n): " install_fly
            
            if [ "$install_fly" = "y" ]; then
                brew install flyctl
                fly auth signup
            else
                exit 1
            fi
        fi
        
        echo "Выполните команды:"
        echo "  cd backend"
        echo "  fly launch --name skillpath-backend"
        echo "  fly secrets set OPENROUTER_API_KEY=sk-or-v1-..."
        echo "  fly deploy"
        echo ""
        
        read -p "URL вашего бэкенда (например: https://xxx.fly.dev): " backend_url
        
        echo ""
        echo "📋 Шаг 2: Деплой фронтенда на Netlify"
        echo "--------------------------------------"
        echo "1. Зайдите на https://app.netlify.com/drop"
        echo "2. Перед деплоем:"
        echo "   cd frontend"
        echo "   VITE_API_URL=${backend_url}/api npm run build"
        echo "3. Перетащите папку dist на Netlify Drop"
        echo ""
        ;;
    
    3)
        echo ""
        echo "🔌 Запуск через ngrok..."
        echo ""
        
        if ! command -v ngrok &> /dev/null; then
            echo "⚠️  ngrok не установлен"
            echo "Скачайте: https://ngrok.com/download"
            echo "Или: brew install ngrok"
            exit 1
        fi
        
        echo "Запуск бэкенда..."
        cd backend && npm start &
        BACKEND_PID=$!
        
        sleep 2
        
        echo "Запуск фронтенда..."
        cd ../frontend && npm run dev &
        FRONTEND_PID=$!
        
        sleep 2
        
        echo ""
        echo "Запуск ngrok туннеля..."
        echo "Нажмите Ctrl+C для остановки"
        echo ""
        
        ngrok http 5173
        
        kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
        ;;
    
    4)
        echo ""
        echo "☁️  Запуск через Cloudflare Tunnel..."
        echo ""
        
        if ! command -v cloudflared &> /dev/null; then
            echo "⚠️  cloudflared не установлен"
            echo "Установите: brew install cloudflared"
            exit 1
        fi
        
        echo "Запуск бэкенда..."
        cd backend && npm start &
        BACKEND_PID=$!
        
        sleep 2
        
        echo "Запуск фронтенда..."
        cd ../frontend && npm run dev &
        FRONTEND_PID=$!
        
        sleep 2
        
        echo ""
        echo "Запуск Cloudflare Tunnel..."
        echo "Нажмите Ctrl+C для остановки"
        echo ""
        
        cloudflared tunnel --url http://localhost:5173
        
        kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
        ;;
    
    5)
        echo ""
        echo "📖 Открытие подробных инструкций..."
        echo ""
        cat DEPLOY_GUIDE.md
        ;;
    
    *)
        echo "❌ Неверный выбор"
        exit 1
        ;;
esac

echo ""
echo "✨ Готово!"
echo "Если нужна помощь - читайте DEPLOY_GUIDE.md"
