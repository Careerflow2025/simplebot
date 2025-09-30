# 🔐 URGENT: Change Your Root Password

## ⚠️ YOUR PASSWORD WAS EXPOSED!

You shared your root credentials in a conversation. Anyone could access your server now.

## Change Password NOW (takes 30 seconds):

### Step 1: SSH into your VPS
```bash
ssh root@88.223.94.13
```

### Step 2: Change password
```bash
passwd
```

### Step 3: Enter a NEW strong password
Examples of strong passwords:
- `Locum#Meds$2025!WhatsApp`
- `Career@Flow#Secure!99`
- `MyBot$Strong#Pass2025!`

**Requirements:**
- At least 12 characters
- Mix of uppercase, lowercase, numbers, symbols
- Don't reuse old passwords
- Don't share it again!

---

## 🔒 Additional Security (Recommended):

### Disable password login, use SSH keys only:
```bash
# Generate SSH key on your local computer
ssh-keygen -t rsa -b 4096

# Copy to VPS
ssh-copy-id root@88.223.94.13

# Disable password authentication
nano /etc/ssh/sshd_config
# Change: PasswordAuthentication yes → PasswordAuthentication no
# Save and exit (Ctrl+X, Y, Enter)

# Restart SSH
systemctl restart sshd
```

### Enable automatic security updates:
```bash
apt-get install -y unattended-upgrades
dpkg-reconfigure --priority=low unattended-upgrades
```

### Install fail2ban (blocks brute force attacks):
```bash
apt-get install -y fail2ban
systemctl enable fail2ban
systemctl start fail2ban
```

---

## ✅ After Changing Password:

Your bot will continue running - password change doesn't affect PM2 processes.

Check bot status:
```bash
pm2 status
pm2 logs whatsapp-bot
```

Access bot:
```
http://88.223.94.13:3000
```