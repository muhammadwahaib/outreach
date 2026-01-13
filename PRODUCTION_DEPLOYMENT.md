# Production Deployment - React + Django

## ✅ Current Configuration

**Django API (Live):** `https://wdhd12345.pythonanywhere.com/api`  
**React App:** Configured to use production API

## API Endpoints

All React API calls now point to:
- **Base URL:** `https://wdhd12345.pythonanywhere.com/api`
- **Auth:** `https://wdhd12345.pythonanywhere.com/api/token/`
- **Campaigns:** `https://wdhd12345.pythonanywhere.com/api/campaigns/`
- **Leads:** `https://wdhd12345.pythonanywhere.com/api/leads/`
- **Analytics:** `https://wdhd12345.pythonanywhere.com/api/analytics/`

## Testing the Connection

### 1. Start React Development Server

```bash
cd outreach_react
npm start
```

### 2. Test Login

1. Open `http://localhost:3000/login`
2. Enter your credentials
3. Check browser console for API requests
4. Should see requests to: `https://wdhd12345.pythonanywhere.com/api/token/`

### 3. Verify API Connection

Open browser DevTools → Network tab:
- All API requests should go to `wdhd12345.pythonanywhere.com`
- No CORS errors should appear
- Responses should be 200 OK (after login)

## For Local Development

If you want to use a local Django server:

1. Create `.env` file in `outreach_react/`:
   ```env
   REACT_APP_API_URL=http://127.0.0.1:8000/api
   ```

2. Restart React server:
   ```bash
   npm start
   ```

## For Production Build (Netlify)

The production build will automatically use:
- `https://wdhd12345.pythonanywhere.com/api`

No additional configuration needed.

## CORS Configuration

Make sure Django `CORS_ALLOWED_ORIGINS` includes:
- `https://sdr.aixcellence.co` (your React domain)
- `http://localhost:3000` (for local testing)

## Troubleshooting

### CORS Errors

If you see CORS errors:
1. Check Django `CORS_ALLOWED_ORIGINS` in `settings.py`
2. Verify your React domain is in the list
3. Reload Django web app on PythonAnywhere

### Connection Refused

1. Verify Django is running: `https://wdhd12345.pythonanywhere.com/api/`
2. Check browser console for exact error
3. Verify API URL in network requests

### 401 Unauthorized

1. Try logging in again
2. Check if tokens are being stored in localStorage
3. Verify JWT authentication is working on Django

---

**Status:** ✅ React app configured to use production Django API
