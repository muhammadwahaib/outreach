# Deployment Guide - Outreach CRM Frontend

This guide explains how to deploy the Outreach CRM React frontend to Netlify using GitHub and CI/CD.

## 📋 Prerequisites

1. **GitHub Account** - Your code should be in a GitHub repository
2. **Netlify Account** - Sign up at [netlify.com](https://www.netlify.com)
3. **Django Backend** - Your Django API should be deployed and accessible

## 🚀 Quick Deployment Steps

### Option 1: Automatic Deployment via Netlify UI (Recommended)

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for Netlify deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select "GitHub" and authorize Netlify
   - Choose your repository: `muhammadwahaib/outreach`
   - Select branch: `main` or `master`

3. **Configure Build Settings**
   - **Base directory**: `outreach_react`
   - **Build command**: `npm run build`
   - **Publish directory**: `outreach_react/build`

4. **Set Environment Variables**
   - Go to: Site settings → Build & deploy → Environment variables
   - Add: `REACT_APP_API_URL` = `https://your-django-backend.com/api`
   - Example: `https://outreach-api.railway.app/api` or your backend URL

5. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your app

### Option 2: Manual Deployment via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Build the app**
   ```bash
   cd outreach_react
   npm install
   npm run build
   ```

4. **Deploy**
   ```bash
   netlify deploy --prod --dir=build
   ```

### Option 3: CI/CD with GitHub Actions

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds and deploys to Netlify on push to main/master.

**Setup:**

1. **Get Netlify Auth Token**
   - Go to: Netlify → User settings → Applications → New access token
   - Copy the token

2. **Get Netlify Site ID**
   - Go to: Your site → Site settings → General → Site details
   - Copy the Site ID

3. **Add GitHub Secrets**
   - Go to: GitHub repository → Settings → Secrets and variables → Actions
   - Add secrets:
     - `NETLIFY_AUTH_TOKEN`: Your Netlify auth token
     - `NETLIFY_SITE_ID`: Your Netlify site ID
     - `REACT_APP_API_URL`: Your Django backend API URL (optional, can be set in Netlify)

4. **Push to main branch**
   ```bash
   git push origin main
   ```
   - GitHub Actions will automatically build and deploy

## 🔧 Configuration

### Environment Variables

Set these in Netlify Dashboard (Site settings → Environment variables):

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Django backend API URL | `https://api.example.com/api` |

### Build Settings

The `netlify.toml` file is already configured with:
- Build command: `npm run build`
- Publish directory: `build`
- SPA redirects for React Router
- Security headers
- Cache headers for static assets

## 📝 Local Development

1. **Create `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

2. **Set API URL** in `.env`
   ```
   REACT_APP_API_URL=http://127.0.0.1:8000/api
   ```

3. **Run development server**
   ```bash
   npm start
   ```

## 🔍 Troubleshooting

### Build Fails

- **Check Node version**: Netlify uses Node 18 (configured in `netlify.toml`)
- **Check build logs**: Go to Netlify → Deploys → Click on failed deploy
- **Verify environment variables**: Ensure `REACT_APP_API_URL` is set

### CORS Errors

- Ensure your Django backend has CORS configured to allow your Netlify domain
- Add your Netlify URL to `CORS_ALLOWED_ORIGINS` in Django settings

### Routing Issues (404 on refresh)

- The `netlify.toml` already includes SPA redirect rules
- If issues persist, check that the redirect rule is working

### API Connection Issues

- Verify `REACT_APP_API_URL` is set correctly in Netlify
- Check that your Django backend is accessible from the internet
- Verify CORS settings in Django

## 🔐 Security Notes

- Never commit `.env` files to Git (already in `.gitignore`)
- Use Netlify environment variables for production secrets
- Ensure your Django backend has proper CORS configuration
- Use HTTPS for production API URLs

## 📚 Additional Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## 🎯 Next Steps

After deployment:
1. Test login functionality
2. Verify all API endpoints work
3. Test routing and navigation
4. Monitor Netlify build logs
5. Set up custom domain (optional)

---

**Need Help?** Check the build logs in Netlify dashboard or open an issue in the repository.
