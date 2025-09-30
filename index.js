const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');

// Express server for health checks and keeping service alive
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>LocumMeds WhatsApp Bot</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
        .status { padding: 20px; background: #e8f5e9; border-radius: 8px; margin-bottom: 20px; }
        .instructions { background: #f5f5f5; padding: 20px; border-radius: 8px; }
        h1 { color: #2e7d32; }
        code { background: #fff; padding: 2px 6px; border-radius: 3px; }
      </style>
    </head>
    <body>
      <h1>🤖 LocumMeds WhatsApp Bot</h1>
      <div class="status">
        <h2>Status: ${botReady ? '✅ Active' : '⏳ Initializing...'}</h2>
        <p>Bot is ${botReady ? 'ready and monitoring messages' : 'starting up'}</p>
      </div>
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

Thank you for applying for this position, could you provide us with your most recent CV?

In the meantime, we would also appreciate it if you could share the following details:
• Email address
• Postcode
• Availability to start

We look forward to receiving your response.`;

let botReady = false;

// QR Code generation for authentication
client.on('qr', (qr) => {
  console.log('\n╔══════════════════════════════════════════════════════╗');
  console.log('║          SCAN THIS QR CODE WITH WHATSAPP            ║');
  console.log('╚══════════════════════════════════════════════════════╝\n');
  qrcode.generate(qr, { small: true });
  console.log('\n📱 Open WhatsApp > Linked Devices > Link a Device');
  console.log('🔗 Scan the QR code above to authenticate\n');
});

// Client ready
client.on('ready', () => {
  botReady = true;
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