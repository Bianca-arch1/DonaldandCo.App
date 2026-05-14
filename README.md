# Donald & Co. Accounting Services — Client App

> Numbers made simple — Receipts · KM Tracker · Bookkeeping

---

## 🚀 How to go live (step by step, no coding needed)

### What you need (all free)
- A computer (Mac or Windows)
- A GitHub account → https://github.com (free)
- A Vercel account → https://vercel.com (free)
- Node.js installed → https://nodejs.org (download the LTS version)

---

### Step 1 — Install Node.js
1. Go to https://nodejs.org
2. Click the big green **LTS** button and download it
3. Run the installer (just click Next, Next, Finish)
4. To check it worked, open Terminal (Mac) or Command Prompt (Windows) and type:
   ```
   node -v
   ```
   You should see a version number like `v20.x.x`

---

### Step 2 — Put the app files on your computer
1. Download and unzip the project folder (donald-co-app)
2. Open Terminal / Command Prompt
3. Navigate to the folder:
   ```
   cd path/to/donald-co-app
   ```
4. Install dependencies:
   ```
   npm install
   ```
5. Test it locally:
   ```
   npm start
   ```
   Your app will open at http://localhost:3000 — check it looks right, then close it with Ctrl+C.

---

### Step 3 — Put the code on GitHub
1. Go to https://github.com and sign in (or create a free account)
2. Click the **+** button → **New repository**
3. Name it `donald-co-app`, set it to **Private**, click **Create repository**
4. Back in your Terminal, run these commands one by one:
   ```
   git init
   git add .
   git commit -m "Initial build"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/donald-co-app.git
   git push -u origin main
   ```
   (Replace YOUR_USERNAME with your actual GitHub username)

---

### Step 4 — Deploy to Vercel (go live!)
1. Go to https://vercel.com and sign up with your GitHub account
2. Click **Add New → Project**
3. Find `donald-co-app` in the list and click **Import**
4. Vercel auto-detects everything — just click **Deploy**
5. Wait ~1 minute ☕
6. Your app is live! Vercel gives you a URL like:
   ```
   https://donald-co-app.vercel.app
   ```

---

### Step 5 — Share with clients
Send clients the URL. On iPhone/Android they can:
1. Open the URL in Safari / Chrome
2. Tap **Share → Add to Home Screen**
3. The app installs like a real app on their phone 📱

---

### Custom domain (optional)
If you want `app.donaldcoaccounting.com`:
1. In Vercel → your project → **Settings → Domains**
2. Add `app.donaldcoaccounting.com`
3. Add the DNS record Vercel gives you in your domain settings (GoDaddy, Wix, etc.)

---

### Updating the app
Whenever you want to make changes:
1. Edit the files
2. Run `git add . && git commit -m "Update" && git push`
3. Vercel automatically re-deploys in ~1 minute

---

## 📁 Project structure

```
donald-co-app/
├── public/
│   ├── index.html       ← App shell
│   ├── manifest.json    ← PWA config (app name, icon, colours)
│   └── sw.js            ← Service worker (offline support)
├── src/
│   ├── App.js           ← Main app + routing
│   ├── components/
│   │   ├── Sidebar.js   ← Navigation
│   │   └── Topbar.js    ← Header bar
│   └── pages/
│       ├── Dashboard.js ← Overview screen
│       ├── Receipts.js  ← AI scanner
│       ├── KMTracker.js ← KM logging
│       ├── Bookkeeping.js ← Expense ledger
│       └── Clients.js   ← Admin client management
└── vercel.json          ← Vercel routing config
```

---

## 🔑 Next features to add (ask Claude Code!)
- Real user login (Supabase Auth — free)
- Real database to store receipts & trips (Supabase — free up to 500MB)
- Real AI receipt scanning using Claude API
- Email notifications to clients
- EOFY questionnaire forms
- Xero / MYOB integration

---

Built with React · Hosted on Vercel · PWA ready
