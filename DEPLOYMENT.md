# 🆓 FREE Deployment Guide

## ✅ Option 1: Render.com (EASIEST - 100% FREE)

### Step-by-Step:

1. **Go to [render.com](https://render.com)** and sign up with GitHub (FREE account)

2. **Click "New +"** → Select **"Web Service"**

3. **Connect GitHub repository**:
   - Select `Careerflow2025/simplebot`

4. **Configure (Render will auto-detect most settings)**:
   - **Name**: `locummeds-whatsapp-bot`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Select **FREE**

5. **Click "Create Web Service"**

6. **Wait 2-3 minutes** for deployment

7. **Click the URL** provided by Render (e.g., `https://locummeds-whatsapp-bot.onrender.com`)

8. **Scan the QR code** with your WhatsApp!

9. **Done!** Bot is live 24/7 for FREE

### ⚠️ Important Notes:
- **Free tier spins down after 15 minutes of inactivity**
- Bot will restart when a new message arrives (may take 30-60 seconds to wake up)
- You'll need to re-scan QR code after each restart
- For true 24/7 without restarts, consider Option 2

---

## ✅ Option 2: Oracle Cloud (FREE Forever - No Credit Card)

**Best for**: True 24/7 operation with no restarts

### Step-by-Step:

1. **Sign up at [oracle.com/cloud/free](https://www.oracle.com/cloud/free/)**
   - Free tier includes 2 VMs (no credit card required after trial)

2. **Create a VM Instance**:
   - Shape: VM.Standard.E2.1.Micro (Always Free)
   - Image: Ubuntu 22.04
   - Remember your SSH key

3. **SSH into your server**:
   ```bash
   ssh ubuntu@<your-vm-ip>
   ```

4. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs git
   ```

5. **Clone your repository**:
   ```bash
   git clone https://github.com/Careerflow2025/simplebot.git
   cd simplebot
   npm install
   ```

6. **Install PM2 (keeps bot running 24/7)**:
   ```bash
   sudo npm install -g pm2
   pm2 start index.js --name whatsapp-bot
   pm2 save
   pm2 startup
   ```

7. **Open port 3000 in Oracle firewall**:
   - Go to Instance → Subnet → Security List
   - Add Ingress Rule: Port 3000, Source 0.0.0.0/0

8. **Visit** `http://<your-vm-ip>:3000` and scan QR code

9. **Done!** Bot runs 24/7 forever FREE

---

## ✅ Option 3: Glitch.com (EASIEST - No GitHub needed)

1. Go to [glitch.com](https://glitch.com) and sign in (FREE)

2. Click **"New Project"** → **"Import from GitHub"**

3. Paste: `https://github.com/Careerflow2025/simplebot`

4. Wait for import

5. Click **"Show"** → Opens your bot URL

6. Scan QR code

7. Done!

**Note**: Glitch also sleeps after 5 minutes of inactivity

---

## ✅ Option 4: Koyeb (FREE - No Credit Card)

1. Go to [koyeb.com](https://www.koyeb.com) and sign up (FREE)

2. Click **"Create App"**

3. Select **"GitHub"** and connect `Careerflow2025/simplebot`

4. Configure:
   - Builder: Buildpack
   - Build command: `npm install`
   - Run command: `npm start`

5. Click **"Deploy"**

6. Visit the provided URL and scan QR code

---

## 🏆 Comparison:

| Platform | Free? | 24/7? | Credit Card? | Ease |
|----------|-------|-------|--------------|------|
| **Render.com** | ✅ Yes | ⚠️ Sleeps | ❌ No | ⭐⭐⭐⭐⭐ |
| **Oracle Cloud** | ✅ Yes | ✅ Yes | ❌ No (after trial) | ⭐⭐⭐ |
| **Glitch.com** | ✅ Yes | ⚠️ Sleeps | ❌ No | ⭐⭐⭐⭐⭐ |
| **Koyeb** | ✅ Yes | ⚠️ Limited | ❌ No | ⭐⭐⭐⭐ |

---

## 🔥 RECOMMENDED: Render.com

**Why?**
- No credit card needed
- GitHub auto-deploy
- 5-minute setup
- Professional URL
- Free SSL certificate

**Only downside**: Sleeps after 15 min (wakes up when message arrives)

For **true 24/7**, use **Oracle Cloud** (takes 20 minutes to set up but runs forever free).