#!/bin/bash

# WhatsApp Bot VPS Deployment Script (CentOS/Rocky/AlmaLinux)
# Run this on your VPS with: bash deploy-centos.sh

set -e  # Exit on error

echo "================================================"
echo "  WhatsApp Bot - Automated VPS Deployment"
echo "  (CentOS/Rocky/AlmaLinux)"
echo "================================================"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then
   echo "⚠️  Please run as root: bash deploy-centos.sh"
   exit 1
fi

echo "Step 1: Node.js is already installed..."
echo "✅ Node.js: $(node -v)"

echo ""
echo "Step 2: Installing required packages..."
yum install -y git curl

echo ""
echo "Step 3: Cloning WhatsApp bot repository..."
cd ~
if [ -d "simplebot" ]; then
    echo "⚠️  Directory exists, pulling latest changes..."
    cd simplebot
    git pull
else
    git clone https://github.com/Careerflow2025/simplebot.git
    cd simplebot
fi

echo ""
echo "Step 4: Installing bot dependencies..."
npm install

echo ""
echo "Step 5: Installing PM2 for 24/7 operation..."
if ! command -v pm2 &> /dev/null; then
    npm install -g pm2
    echo "✅ PM2 installed"
else
    echo "✅ PM2 already installed"
fi

echo ""
echo "Step 6: Configuring firewall..."
if command -v firewall-cmd &> /dev/null; then
    systemctl start firewalld 2>/dev/null || true
    firewall-cmd --permanent --add-port=3000/tcp
    firewall-cmd --permanent --add-port=80/tcp
    firewall-cmd --permanent --add-port=443/tcp
    firewall-cmd --reload
    echo "✅ Firewalld configured"
else
    echo "⚠️  No firewall detected - make sure port 3000 is open"
fi

echo ""
echo "Step 7: Starting WhatsApp bot with PM2..."
pm2 delete whatsapp-bot 2>/dev/null || true  # Delete if exists
pm2 start index.js --name whatsapp-bot
pm2 save
pm2 startup systemd -u root --hp /root | tail -1 | bash  # Auto-run on reboot

echo ""
echo "================================================"
echo "  ✅ DEPLOYMENT COMPLETE!"
echo "================================================"
echo ""
echo "🌐 Open your browser at:"
echo "   👉 http://$(curl -s ifconfig.me):3000"
echo ""
echo "📱 Scan the QR code with WhatsApp!"
echo ""
echo "📊 Useful commands:"
echo "   - Check status:  pm2 status"
echo "   - View logs:     pm2 logs whatsapp-bot"
echo "   - Restart:       pm2 restart whatsapp-bot"
echo "   - Stop:          pm2 stop whatsapp-bot"
echo ""
echo "⚠️  IMPORTANT SECURITY STEP:"
echo "   Run this command to change your root password:"
echo "   👉 passwd"
echo ""
echo "================================================"