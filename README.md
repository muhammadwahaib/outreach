# Outreach CRM - React Control Panel

React-based administrative UI for the Outreach CRM system.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Django backend running on `http://127.0.0.1:8000`

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── index.js              # Entry point (React 19 createRoot)
├── App.js                # Main app with routing
├── App.css               # Global styles
├── components/
│   └── ErrorBoundary.jsx # Error catching component
├── pages/
│   ├── Campaigns.jsx     # Campaigns management
│   ├── Leads.jsx         # Leads management
│   └── Logs.jsx          # Outreach logs (read-only)
└── services/
    └── api.js            # Axios API client
```

## 🔌 API Integration

The app connects to Django REST API at `http://127.0.0.1:8000/api/`

**Endpoints Used**:
- `GET /api/campaigns/` - List campaigns
- `GET /api/leads/` - List leads
- `GET /api/outreach-logs/` - List logs
- `POST /api/leads/{id}/pause/` - Pause lead
- `POST /api/leads/{id}/resume/` - Resume lead

## 🎨 Features

- ✅ Campaign management
- ✅ Lead management with pause/resume
- ✅ Outreach logs viewing
- ✅ Status filtering
- ✅ Error handling
- ✅ Loading states
- ✅ Empty states

## 🐛 Troubleshooting

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for common issues and solutions.

### Quick Fixes

**Blank Page?**
- Check browser console (F12) for errors
- Verify Django backend is running
- Check React terminal for compilation errors

**API Errors?**
- Verify Django is running: `curl http://127.0.0.1:8000/admin/`
- Check CORS settings in Django
- Verify API URL in `src/services/api.js`

**Module Not Found?**
```bash
npm install
```

## 🔒 Authentication

Currently, API endpoints require JWT authentication. For development:
- API calls will return 403 (expected)
- To test with data, configure JWT tokens or temporarily disable auth

## 📝 Development Notes

- Uses React 19 with `createRoot` API
- React Router v7 for navigation
- Axios for API calls
- Error boundaries for error catching
- Graceful error handling throughout

## 🚀 Build for Production

```bash
npm run build
```

Output will be in `build/` directory.

## 🌐 Deployment

This app is configured for deployment to Netlify with CI/CD via GitHub Actions.

### Quick Deploy to Netlify

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Import from GitHub: `muhammadwahaib/outreach`
   - Set base directory: `outreach_react`
   - Set build command: `npm run build`
   - Set publish directory: `outreach_react/build`
   - Add environment variable: `REACT_APP_API_URL` = your Django backend URL

3. **Deploy!** Netlify will automatically build and deploy.

📖 **Full deployment guide**: See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📚 Related Documentation

- [Django Backend](../outreach_core/README.md)
- [API Documentation](../outreach_core/PHASE6_API_READY.md)
- [System Monitoring](../outreach_core/SYSTEM_MONITORING.md)
