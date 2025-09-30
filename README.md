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

## Deployment Options

### Option 1: Railway.app (Recommended - Free Tier Available)

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub repository
4. Railway will auto-detect Node.js and deploy
5. Set up a custom domain or use Railway's provided URL
6. Visit the URL and scan QR code to authenticate

**Note**: Railway provides persistent storage for WhatsApp session data.

### Option 2: Render.com (Free Tier)

1. Create account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Deploy and visit the URL to scan QR code

### Option 3: Heroku

1. Install Heroku CLI
2. Create `Procfile`:
   ```
   web: node index.js
   ```
3. Deploy:
   ```bash
   heroku create locummeds-whatsapp-bot
   heroku buildpacks:add heroku/nodejs
   heroku buildpacks:add jontewks/puppeteer
   git push heroku main
   ```

### Option 4: VPS (DigitalOcean, Linode, AWS EC2)

```bash
# SSH into your server
ssh user@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone your bot
git clone <your-repo-url>
cd simplebot

# Install dependencies
npm install

# Install PM2 for process management
sudo npm install -g pm2

# Start bot with PM2
pm2 start index.js --name whatsapp-bot
pm2 save
pm2 startup
```

### Option 5: Local Machine (Development/Testing)

```bash
npm start
```

Keep the terminal window open and your computer on.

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