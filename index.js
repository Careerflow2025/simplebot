const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const QRCode = require('qrcode');
const express = require('express');

// Express server for health checks and keeping service alive
const app = express();
const PORT = process.env.PORT || 3000;

// Store QR code for web display
let currentQR = null;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>LocumMeds WhatsApp Bot</title>
      <meta http-equiv="refresh" content="3">
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; text-align: center; }
        .status { padding: 20px; background: #e8f5e9; border-radius: 8px; margin-bottom: 20px; }
        .qr-container { padding: 30px; background: #fff; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .qr-container img { max-width: 300px; height: auto; border: 2px solid #ddd; padding: 10px; background: white; }
        .instructions { background: #f5f5f5; padding: 20px; border-radius: 8px; text-align: left; }
        h1 { color: #2e7d32; }
        .alert { padding: 15px; background: #fff3cd; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107; }
      </style>
    </head>
    <body>
      <h1>🤖 LocumMeds WhatsApp Bot</h1>
      <div class="status">
        <h2>Status: ${botReady ? '✅ Active' : '⏳ Initializing...'}</h2>
        <p>Bot is ${botReady ? 'ready and monitoring messages' : 'starting up'}</p>
      </div>
      ${currentQR ? `
        <div class="qr-container">
          <h2>📱 Scan QR Code with WhatsApp</h2>
          <img src="${currentQR}" alt="WhatsApp QR Code" />
          <div class="alert">
            <strong>How to scan:</strong><br>
            1. Open WhatsApp on your phone<br>
            2. Go to Settings → Linked Devices<br>
            3. Tap "Link a Device"<br>
            4. Scan the QR code above
          </div>
        </div>
      ` : ''}
      <div class="instructions">
        <h3>How it works:</h3>
        <ul>
          <li>When someone sends a message containing healthcare keywords (GP, nurse, dental, locummeds, etc.)</li>
          <li>The bot waits 30 seconds</li>
          <li>Then sends an automated recruitment response</li>
          <li>Each number receives the message only once per conversation</li>
        </ul>
        <h3>Monitored Keywords:</h3>
        <p>locummeds, GP, nurse, dental, doctor, healthcare, recruitment, apply, position, job, vacancy</p>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', botReady });
});

// Initialize WhatsApp client
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--disable-gpu'
    ]
  }
});

// Store replied numbers to prevent duplicate messages
const repliedNumbers = new Set();
const pendingReplies = new Map(); // Track scheduled replies

// Healthcare-related keywords
const HEALTHCARE_KEYWORDS = [
  'locummeds',
  'gp',
  'nurse',
  'dental',
  'doctor',
  'healthcare',
  'recruitment',
  'apply',
  'position',
  'job',
  'vacancy',
  'dentist',
  'pharmacist',
  'medical',
  'locum'
];

// Auto-reply message template
const AUTO_REPLY_MESSAGE = `Dear Candidate,

Thank you for applying for this position, could you provide us with your *most recent CV?*

In the meantime, we would also appreciate it if you could share the following details:
• *Email address*
• *Postcode*
• *Availability to start*

We look forward to receiving your response.`;

let botReady = false;

// QR Code generation for authentication
client.on('qr', async (qr) => {
  console.log('\n╔══════════════════════════════════════════════════════╗');
  console.log('║          SCAN QR CODE WITH WHATSAPP                 ║');
  console.log('╚══════════════════════════════════════════════════════╝\n');

  // Generate compact terminal QR code
  qrcode.generate(qr, { small: true });

  // Generate web-friendly QR code
  try {
    currentQR = await QRCode.toDataURL(qr, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    console.log('\n📱 EASIER OPTION: Open your browser at:');
    console.log(`   👉 http://localhost:${PORT}`);
    console.log('   Scan the cleaner QR code from your browser!\n');
  } catch (err) {
    console.error('Failed to generate web QR code:', err);
  }

  console.log('📱 WhatsApp → Settings → Linked Devices → Link a Device');
  console.log('🔗 Then scan the QR code\n');
});

// Client ready
client.on('ready', () => {
  botReady = true;
  currentQR = null; // Clear QR code when authenticated
  console.log('✅ WhatsApp Bot is ready and monitoring messages!');
  console.log(`🌐 Access dashboard at: http://localhost:${PORT}`);
});

// Handle authentication
client.on('authenticated', () => {
  console.log('✅ Authentication successful!');
});

client.on('auth_failure', (msg) => {
  console.error('❌ Authentication failed:', msg);
  botReady = false;
});

client.on('disconnected', (reason) => {
  console.log('❌ Client disconnected:', reason);
  botReady = false;
  // Clear all pending replies
  pendingReplies.forEach(timeoutId => clearTimeout(timeoutId));
  pendingReplies.clear();
});

// Message handler
client.on('message', async (message) => {
  try {
    // Get message details
    const chat = await message.getChat();
    const contact = await message.getContact();
    const messageBody = message.body.toLowerCase();
    const senderNumber = message.from;

    // Skip if this is my own message or a group chat
    if (message.fromMe || chat.isGroup) {
      return;
    }

    // Check if we've already replied to this number
    if (repliedNumbers.has(senderNumber)) {
      console.log(`⏭️  Skipping ${contact.pushname || senderNumber} - already replied`);
      return;
    }

    // Check if message contains healthcare keywords
    const containsHealthcareKeyword = HEALTHCARE_KEYWORDS.some(keyword =>
      messageBody.includes(keyword)
    );

    if (containsHealthcareKeyword) {
      console.log(`\n🎯 Healthcare keyword detected from ${contact.pushname || senderNumber}`);
      console.log(`📝 Message: "${message.body}"`);
      console.log(`⏰ Scheduling reply in 30 seconds...`);

      // Cancel any existing pending reply for this number
      if (pendingReplies.has(senderNumber)) {
        clearTimeout(pendingReplies.get(senderNumber));
      }

      // Schedule reply after 30 seconds
      const timeoutId = setTimeout(async () => {
        try {
          await chat.sendMessage(AUTO_REPLY_MESSAGE);
          repliedNumbers.add(senderNumber);
          pendingReplies.delete(senderNumber);
          console.log(`✅ Auto-reply sent to ${contact.pushname || senderNumber}`);
        } catch (error) {
          console.error(`❌ Failed to send reply to ${senderNumber}:`, error.message);
        }
      }, 30000); // 30 seconds delay

      pendingReplies.set(senderNumber, timeoutId);
    }
  } catch (error) {
    console.error('❌ Error handling message:', error.message);
  }
});

// Error handling
client.on('error', (error) => {
  console.error('❌ Client error:', error);
});

// Start Express server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`🌐 Dashboard: http://localhost:${PORT}`);
});

// Initialize WhatsApp client
console.log('🔄 Initializing WhatsApp Bot...');
client.initialize();

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n\n🛑 Shutting down gracefully...');
  pendingReplies.forEach(timeoutId => clearTimeout(timeoutId));
  pendingReplies.clear();
  await client.destroy();
  process.exit(0);
});