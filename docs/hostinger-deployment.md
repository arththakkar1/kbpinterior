# Deploying KBP Interior Projects on Hostinger

This repository is configured as a standard **Next.js 16 Node.js server** (`npm run build` + `npm run start`), requiring **Node.js `>=20.9.0`** (use **Node.js 22 LTS** or **20 LTS** on Hostinger).

> **Note:** Next.js cannot run on classic PHP-only shared hosting. Use either **Hostinger Node.js Web App Hosting** or a **Hostinger KVM VPS**.

---

## Required Environment Variables

Set these in Hostinger before building/starting (see `.env.example`):

| Variable | Example / Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` (used for canonical URLs, Open Graph, `sitemap.xml`, and `robots.txt`) |
| `NEXT_PUBLIC_API_URL` | `https://insightful-yellow-sandpiper-52.hostingersite.com/api/` (your PocketBase API URL) |
| `ADMIN_EMAIL` | PocketBase superuser email used for `/admin` |
| `ADMIN_PASSWORD` | PocketBase superuser password (never commit this) |
| `UPLOAD_DIR` | `./uploads` (legacy local upload fallback; new uploads go straight to PocketBase) |

> If `NEXT_PUBLIC_SITE_URL` is omitted, SEO canonicals, `sitemap.xml`, and `robots.txt` fall back to `https://kbpinterior-opal.vercel.app`.

---

## Option 1 — Hostinger Node.js Web App Hosting (GitHub)

1. In Hostinger **hPanel → Websites → Add Website → Node.js Web App**.
2. Connect GitHub repository: `arththakkar1/kbpinterior` (branch `main`).
3. Configure build settings:
   - **Node.js version:** `22.x` (or `20.x`)
   - **Install command:** `npm install` (or `npm ci`)
   - **Build command:** `npm run build`
   - **Start command:** `npm run start`
   - **Root directory:** `.` (project root)
4. Add the environment variables from the table above.
5. Deploy and connect your custom domain with SSL enabled.

---

## Option 2 — Hostinger KVM VPS (Ubuntu + PM2 + Nginx)

```bash
# 1. Install Node.js 22 LTS and PM2 (once)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx
sudo npm install -g pm2

# 2. Clone repo and install dependencies
git clone https://github.com/arththakkar1/kbpinterior.git /var/www/kbpinterior
cd /var/www/kbpinterior
npm ci

# 3. Create .env.local with the required variables above
nano .env.local

# 4. Build and start with PM2
npm run build
pm2 start npm --name "kbpinterior" -- start
pm2 save
pm2 startup
```

### Minimal Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable HTTPS with Certbot:

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Optional: Updating on VPS Later

```bash
cd /var/www/kbpinterior
git pull origin main
npm ci
npm run build
pm2 restart kbpinterior
```

---

## Post-Deploy Verification Checklist

- `GET /api/health` returns `{"ok":true}`
- `/`, `/about`, `/projects`, `/kbp-modular-kitchen`, `/contact` load cleanly
- `/sitemap.xml` and `/robots.txt` use your live `NEXT_PUBLIC_SITE_URL`
- `/admin/about/founder` logs in cleanly over HTTPS (cookie `Secure` flag uses `x-forwarded-proto`)
- Submitting a test enquiry on `/contact` saves in PocketBase and appears under `/admin/inquiries`
- Optional performance boost: put **Cloudflare** (free tier) in front of your domain to cache static assets and absorb traffic spikes
