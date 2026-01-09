# Git Authentication Fix for Windows

If you're getting authentication errors when pushing to GitHub, use one of these solutions:

## 🔐 Solution 1: Use Personal Access Token (Recommended)

GitHub no longer accepts passwords. You need a Personal Access Token (PAT).

### Step 1: Create Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `Outreach CRM Deployment`
4. Select scopes:
   - ✅ `repo` (Full control of private repositories)
5. Click **"Generate token"**
6. **Copy the token immediately** (you won't see it again!)

### Step 2: Use Token When Pushing

When Git asks for credentials:
- **Username**: Your GitHub username (`muhammadwahaib`)
- **Password**: Paste your Personal Access Token (not your GitHub password)

### Step 3: Store Credentials (Optional)

```powershell
# Store credentials in Windows Credential Manager
git config --global credential.helper manager-core
```

## 🔑 Solution 2: Switch to SSH (Alternative)

### Step 1: Generate SSH Key

```powershell
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Press Enter to accept default location
# Optionally set a passphrase
```

### Step 2: Add SSH Key to GitHub

```powershell
# Copy your public key
cat ~/.ssh/id_ed25519.pub
# Or on Windows:
type $env:USERPROFILE\.ssh\id_ed25519.pub
```

1. Copy the output
2. Go to: https://github.com/settings/keys
3. Click **"New SSH key"**
4. Paste your key and save

### Step 3: Change Remote to SSH

```powershell
cd D:\aixcelence\SDRAIXCSOFT\outreach_react
git remote set-url origin git@github.com:muhammadwahaib/outreach.git
git remote -v  # Verify
```

### Step 4: Test SSH Connection

```powershell
ssh -T git@github.com
# Should say: "Hi muhammadwahaib! You've successfully authenticated..."
```

## 🛠️ Solution 3: Fix Windows Credential Manager

If credential manager isn't working:

```powershell
# Remove old credentials
git credential-manager-core erase
# Or manually delete from Windows Credential Manager:
# Control Panel → Credential Manager → Windows Credentials
# Find and delete github.com entries

# Reconfigure
git config --global credential.helper manager-core
git config --global credential.https://github.com.helper manager-core
```

## ✅ Quick Test

After setting up authentication:

```powershell
cd D:\aixcelence\SDRAIXCSOFT\outreach_react
git push origin main
```

## 🐛 Troubleshooting

### "Authentication failed"

- **Using HTTPS?** Make sure you're using a Personal Access Token, not password
- **Using SSH?** Verify your SSH key is added to GitHub
- **Token expired?** Generate a new token

### "Permission denied"

- Check repository permissions
- Verify token has `repo` scope
- Ensure you're pushing to the correct repository

### "Could not read Username"

- Clear stored credentials: `git credential-manager-core erase`
- Try pushing again and enter credentials manually
- Or switch to SSH (Solution 2)

## 📝 Recommended Approach

**For Windows + GitHub:**
1. Use **Personal Access Token** (Solution 1) - Easiest
2. Or use **SSH** (Solution 2) - More secure long-term

Both work great! Choose what's easier for you.

---

**Need help?** Check GitHub docs: https://docs.github.com/en/authentication
