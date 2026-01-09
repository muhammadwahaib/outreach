# GitHub Repository Setup Guide

This guide will help you push the Outreach CRM React frontend to GitHub and prepare it for deployment.

## 📋 Prerequisites

1. **Git installed** on your machine
2. **GitHub account** created
3. **Repository created** at: https://github.com/muhammadwahaib/outreach

## 🚀 Initial Setup

### Step 1: Initialize Git (if not already done)

```bash
cd D:\aixcelence\SDRAIXCSOFT\outreach_react
git init
```

### Step 2: Add Remote Repository

```bash
git remote add origin https://github.com/muhammadwahaib/outreach.git
```

Or if you prefer SSH:
```bash
git remote add origin git@github.com:muhammadwahaib/outreach.git
```

### Step 3: Verify Remote

```bash
git remote -v
```

You should see:
```
origin  https://github.com/muhammadwahaib/outreach.git (fetch)
origin  https://github.com/muhammadwahaib/outreach.git (push)
```

## 📦 First Commit

### Step 1: Check Status

```bash
git status
```

### Step 2: Add Files

```bash
# Add all files (except those in .gitignore)
git add .

# Or add specific files
git add package.json
git add src/
git add public/
git add netlify.toml
git add .github/
git add .env.example
git add README.md
git add DEPLOYMENT.md
```

### Step 3: Commit

```bash
git commit -m "Initial commit: Outreach CRM React frontend

- React 19 with modern hooks
- JWT authentication
- Campaign, Lead, and Log management
- Netlify deployment configuration
- GitHub Actions CI/CD workflow"
```

### Step 4: Push to GitHub

```bash
# If this is the first push
git push -u origin main

# Or if your default branch is master
git branch -M main
git push -u origin main
```

## 🔄 Subsequent Updates

After making changes:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with descriptive message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## 🌿 Branch Strategy

### Create a Feature Branch

```bash
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "Add new feature"
git push -u origin feature/new-feature
```

### Switch Back to Main

```bash
git checkout main
```

## 🔍 Verify Upload

1. Go to: https://github.com/muhammadwahaib/outreach
2. Check that files are visible
3. Verify folder structure:
   ```
   outreach/
   ├── outreach_react/
   │   ├── src/
   │   ├── public/
   │   ├── package.json
   │   ├── netlify.toml
   │   └── ...
   └── README.md (optional)
   ```

## ⚠️ Important Notes

### .gitignore

The `.gitignore` file is configured to exclude:
- `node_modules/` - Dependencies (don't commit)
- `build/` - Build output (generated)
- `.env` - Environment variables (sensitive)
- `.env.local` - Local environment overrides

### Never Commit

- `.env` files with real API keys
- `node_modules/` folder
- Build artifacts (they're generated)

### Always Commit

- `package.json` and `package-lock.json`
- Source code (`src/`)
- Configuration files (`netlify.toml`, `.github/`)
- Documentation (`README.md`, `DEPLOYMENT.md`)

## 🐛 Troubleshooting

### "Repository not found"

- Check repository URL is correct
- Verify you have access to the repository
- Check authentication (GitHub username/password or SSH key)

### "Permission denied"

- Set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Or use HTTPS with Personal Access Token

### "Branch diverged"

```bash
# Pull latest changes first
git pull origin main --rebase

# Then push
git push
```

### "Large file warning"

If you accidentally committed large files:
```bash
# Remove from git history (be careful!)
git rm --cached large-file.zip
git commit -m "Remove large file"
git push
```

## 📚 Next Steps

After pushing to GitHub:

1. ✅ **Verify files are on GitHub**
2. ✅ **Set up Netlify deployment** (see [DEPLOYMENT.md](./DEPLOYMENT.md))
3. ✅ **Configure GitHub Actions** (workflow is already in `.github/workflows/deploy.yml`)
4. ✅ **Add environment variables** in Netlify dashboard

## 🔐 Security Checklist

Before pushing:

- [ ] No `.env` files committed
- [ ] No API keys in code
- [ ] No passwords in code
- [ ] `.gitignore` is working correctly
- [ ] Sensitive data is in environment variables only

---

**Need Help?** Check GitHub documentation: https://docs.github.com/en/get-started
