# LocumMeds WhatsApp Recruitment Bot

Automated WhatsApp bot that sends recruitment responses to candidates mentioning healthcare-related keywords.

## Features

- ✅ **QR Code Authentication** - Easy setup by scanning QR code with WhatsApp
- ✅ **Smart Detection** - Automatically detects healthcare-related messages
- ✅ **30-Second Delay** - Waits 30 seconds before sending response (appears more natural)
- ✅ **No Duplicates** - Each number receives the message only once
- ✅ **Professional Template** - Predefined recruitment response message
- ✅ **Web Dashboard** - Monitor bot status via browser
- ✅ **Keywords Monitored**: locummeds, GP, nurse, dental, doctor, healthcare, recruitment, apply, position, job, vacancy, dentist, pharmacist, medical, locum

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Bot

```bash
npm start
```

### 3. Scan QR Code

- Open WhatsApp on your phone
- Go to **Linked Devices** (Settings > Linked Devices)
- Tap **Link a Device**
- Scan the QR code displayed in your terminal

### 4. Done!

The bot is now active and will automatically respond to healthcare-related messages after 30 seconds.

## How It Works

1. **Message Received** - Bot monitors all incoming messages
2. **Keyword Detection** - Checks if message contains healthcare keywords
3. **30-Second Wait** - Delays response to appear natural
4. **Auto-Reply** - Sends the recruitment template message
5. **Track Replies** - Records the number to prevent duplicate messages

## Auto-Reply Message

```
Dear Candidate,

Thank you for applying for this position, could you provide us with your most recent CV?

In the meantime, we would also appreciate it if you could share the following details:
• Email address
• Postcode
• Availability to start

We look forward to receiving your response.
```

## Dashboard

Access the web dashboard at `http://localhost:3000` to:
- Check bot status
- View monitored keywords
- Verify bot is active

## 🆓 FREE Deployment Options

### 🏆 Option 1: Render.com (RECOMMENDED - 100% FREE)

**Best for**: Quick setup, no credit card required

1. Go to [render.com](https://render.com) and sign up with GitHub (FREE)
2. Click **"New +"** → Select **"Web Service"**
3. Connect GitHub repository: `Careerflow2025/simplebot`
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Select **FREE**
5. Click **"Create Web Service"**
6. Visit the provided URL and scan QR code
7. **Done!** Bot is live 24/7

**Note**: Free tier sleeps after 15 min of inactivity, but wakes instantly when messages arrive.

### 🌐 Option 2: Oracle Cloud (TRUE 24/7 - FREE Forever)

**Best for**: Always-on operation, no restarts

1. Sign up at [oracle.com/cloud/free](https://www.oracle.com/cloud/free/) (no credit card after trial)
2. Create VM Instance: VM.Standard.E2.1.Micro (Always Free)
3. SSH into server and install:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs git
   git clone https://github.com/Careerflow2025/simplebot.git
   cd simplebot
   npm install
   sudo npm install -g pm2
   pm2 start index.js --name whatsapp-bot
   pm2 save
   pm2 startup
   ```
4. Open port 3000 in firewall
5. Visit `http://<your-vm-ip>:3000` and scan QR code

### ⚡ Option 3: Glitch.com (EASIEST - 100% FREE)

**Best for**: Absolute beginners

1. Go to [glitch.com](https://glitch.com) and sign in (FREE)
2. Click **"New Project"** → **"Import from GitHub"**
3. Paste: `https://github.com/Careerflow2025/simplebot`
4. Click **"Show"** → Opens your bot
5. Scan QR code
6. **Done!**

### 🚀 Option 4: Local Machine (Testing)

```bash
npm start
```

Keep terminal open and computer on.

---

📖 **Detailed deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions.

## Important Notes

⚠️ **First-Time Setup**: You'll need to scan the QR code once to authenticate. The session will be saved for future runs.

⚠️ **Keep Running**: The bot needs to stay running to monitor messages. Use cloud hosting or PM2 for 24/7 operation.

⚠️ **WhatsApp Terms**: Ensure your use complies with WhatsApp's Terms of Service. This bot is for personal/business communication automation.

⚠️ **Rate Limits**: WhatsApp may flag accounts sending too many automated messages. This bot includes safeguards (30-second delay, one message per number).

## Customization

### Change the Auto-Reply Message

Edit the `AUTO_REPLY_MESSAGE` constant in `index.js`:

```javascript
const AUTO_REPLY_MESSAGE = `Your custom message here`;
```

### Modify Keywords

Edit the `HEALTHCARE_KEYWORDS` array in `index.js`:

```javascript
const HEALTHCARE_KEYWORDS = [
  'your', 'custom', 'keywords'
];
```

### Adjust Delay Time

Change the timeout value (currently 30000ms = 30 seconds):

```javascript
setTimeout(async () => {
  // Send message
}, 30000); // Change this value (in milliseconds)
```

## Troubleshooting

### QR Code Not Showing
- Check your internet connection
- Restart the bot with `npm start`

### Bot Not Responding
- Verify bot is running (`http://localhost:3000`)
- Check console logs for errors
- Ensure WhatsApp is connected (green checkmark in Linked Devices)

### Authentication Failed
- Delete `.wwebjs_auth/` folder
- Restart and scan QR code again

### Bot Stops After Computer Sleep
- Use cloud hosting for 24/7 operation
- Or use PM2 on a VPS

## License

ISC

## Support

For issues or questions, contact: akh@quranakh.com