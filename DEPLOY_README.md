# 🚀 Deploy SkillPath - Quick Guide

## ⚡ Fastest Way (5 minutes)

### Option 1: Deploy to Vercel + Render (Recommended, FREE)

**Backend (Render):**
1. Go to https://render.com and sign up
2. Click **New +** → **Web Service**
3. Connect your GitHub repo or upload code
4. Settings:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `node server.js`
   - Env Var: `OPENROUTER_API_KEY` = your key
5. Copy your backend URL

**Frontend (Vercel):**
1. Go to https://vercel.com/new
2. Import your project
3. Settings:
   - Root Directory: `frontend`
   - Build: `npm run build`
   - Output: `dist`
   - Env Var: `VITE_API_URL` = `https://your-backend.onrender.com/api`
4. Click Deploy!

**You get:** `https://your-app.vercel.app` 🎉

---

## 🎯 Alternative Options

- **Netlify Drop**: Drag & drop `frontend/dist` folder (fastest, but temporary)
- **Railway + Cloudflare Pages**: Similar to Render + Vercel
- **ngrok**: Quick demo tunnel (works while your PC is on)

---

## 📖 Full Instructions

See [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) for detailed step-by-step instructions.

## 🛠️ Local Development

```bash
# Backend
cd backend && npm start

# Frontend (in another terminal)
cd frontend && npm run dev
```

---

## 🔗 Useful Links

- Get OpenRouter API key: https://openrouter.ai (free tier available)
- Render: https://render.com
- Vercel: https://vercel.com
- Netlify: https://netlify.com
