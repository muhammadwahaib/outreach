# 🚀 Quick Deploy to Netlify - 5 Minutes

Follow these steps to deploy your React app to Netlify:

## Step 1: Push to GitHub (2 minutes)

```bash
cd D:\aixcelence\SDRAIXCSOFT\outreach_react

# Initialize git if needed
git init

# Add remote (if not already added)
git remote add origin https://github.com/muhammadwahaib/outreach.git

# Add all files
git add .

# Commit
git commit -m "Ready for Netlify deployment"

# Push to GitHub
git push -u origin main
```

## Step 2: Connect to Netlify (2 minutes)

1. Go to: https://app.netlify.com
2. Click **"Add new site"** → **"Import an existing project"**
3. Select **"GitHub"** and authorize Netlify
4. Choose repository: **`muhammadwahaib/outreach`**
5. Configure build settings:
   - **Base directory**: `outreach_react`
   - **Build command**: `npm run build`
   - **Publish directory**: `outreach_react/build`
6. Click **"Deploy site"**

## Step 3: Set Environment Variable (1 minute)

1. Go to: **Site settings** → **Build & deploy** → **Environment variables**
2. Click **"Add variable"**
3. Add:
   - **Key**: `REACT_APP_API_URL`
   - **Value**: Your Django backend URL (e.g., `https://your-backend.com/api`)
4. Click **"Save"**
5. Go to **Deploys** → Click **"Trigger deploy"** → **"Clear cache and deploy site"**

## ✅ Done!

Your app will be live at: `https://your-site-name.netlify.app`

## 🔄 Automatic Deploys

Netlify will automatically deploy whenever you push to the `main` branch!

## 📝 Next Steps

- Set up custom domain (optional)
- Configure GitHub Actions for CI/CD (see [DEPLOYMENT.md](./DEPLOYMENT.md))
- Test all features on the live site

---

**Need help?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.
