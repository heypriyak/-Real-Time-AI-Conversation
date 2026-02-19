# Quick Start Guide

## 🚀 Get Started in 3 Minutes

### 1️⃣ Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

### 2️⃣ Configure the Project

Open terminal in the project folder and run:

```bash
# Create environment file
copy .env.example .env
```

Edit `.env` file and paste your API key:
```
OPENAI_API_KEY=sk-your-actual-key-here
PORT=3001
```

### 3️⃣ Install & Run

**Option A - Automatic (Recommended):**
```bash
# Install all dependencies
npm run install-all

# Then open 2 terminals:

# Terminal 1 - Start Backend
npm run dev

# Terminal 2 - Start Frontend
npm run client
```

**Option B - Manual:**
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..

# Run backend (Terminal 1)
node server/index.js

# Run frontend (Terminal 2)
cd client
npm run dev
```

### 4️⃣ Open & Use

1. Open browser to http://localhost:5173
2. Allow microphone access when prompted
3. Click "Start Adventure" 
4. Click "Push to Talk" and speak
5. Enjoy the conversation!

## ⚡ Quick Tips

- **Browser**: Use Chrome or Edge for best speech recognition
- **Microphone**: Speak clearly, reduce background noise
- **Timer**: 60 seconds, automatically ends or click "Stop"
- **Tool Calls**: Watch for background changes, emojis, and zoom effects

## 🆘 Common Issues

**"WebSocket connection failed"**
- Make sure backend is running (`npm run dev`)
- Check if port 3001 is available

**"No speech recognition"**
- Allow microphone permissions
- Use Chrome/Edge browser
- Check if microphone is working

**"OpenAI API error"**
- Verify API key in `.env` file
- Check OpenAI account has credits
- Ensure no spaces in the API key

## 📞 Need Help?

1. Read the full [README.md](README.md)
2. Check browser console (F12) for errors
3. Verify all steps were completed
4. Restart both servers

**Have fun with your AI conversation!** 🎈
