# VPS Deployment Guide — nicolassalloum.me

## 1. Server Requirements

- Ubuntu 22.04 LTS or Ubuntu 24.04 LTS
- 1 vCPU minimum
- 1GB RAM minimum
- 20GB SSD minimum
- Public IPv4 address
- SSH access
- Root or sudo user

Recommended VPS providers: Hetzner, DigitalOcean, Vultr, Linode, Contabo.

## 2. DNS Setup in Cloudflare

Create these DNS records:

```text
Type: A
Name: @
Value: YOUR_VPS_IP
Proxy: DNS only or Proxied

Type: A
Name: www
Value: YOUR_VPS_IP
Proxy: DNS only or Proxied
```

## 3. Install Server Packages

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx git ufw certbot python3-certbot-nginx curl
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

## 4. Configure Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## 5. Clone Project

```bash
sudo mkdir -p /var/www/nicolassalloum.me
sudo chown -R $USER:$USER /var/www/nicolassalloum.me
git clone https://github.com/YOUR_USERNAME/nixotech-portfolio.git /var/www/nicolassalloum.me
cd /var/www/nicolassalloum.me
npm install
npm run build
```

## 6. Configure Nginx

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/nicolassalloum.me
sudo ln -s /etc/nginx/sites-available/nicolassalloum.me /etc/nginx/sites-enabled/nicolassalloum.me
sudo nginx -t
sudo systemctl reload nginx
```

## 7. Enable SSL

```bash
sudo certbot --nginx -d nicolassalloum.me -d www.nicolassalloum.me
sudo certbot renew --dry-run
```

## 8. Update Deployment Later

```bash
cd /var/www/nicolassalloum.me
git pull origin main
npm install
npm run build
sudo systemctl reload nginx
```

## 9. Test

Open:

```text
https://nicolassalloum.me
```

Check:

- HTTPS works
- `www` redirects correctly
- Routes reload correctly
- Mobile layout works
- Contact page renders
- Lighthouse SEO/accessibility/performance scores
