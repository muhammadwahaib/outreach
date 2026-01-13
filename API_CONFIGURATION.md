# API Configuration

## Production API URL

The React app is now configured to use the live Django API at:

**Production API:** `https://wdhd12345.pythonanywhere.com/api`

## Environment Variables

### For Development

If you want to use a local Django server for development:

1. Create a `.env` file in the `outreach_react` directory:
   ```env
   REACT_APP_API_URL=http://127.0.0.1:8000/api
   ```

2. Restart the React development server:
   ```bash
   npm start
   ```

### For Production

The default API URL is now set to production. No `.env` file needed unless you want to override it.

To use production API (default):
- No configuration needed - it's already set in `src/services/api.js`

To override with a custom URL:
1. Create a `.env` file:
   ```env
   REACT_APP_API_URL=https://wdhd12345.pythonanywhere.com/api
   ```

2. Rebuild the app:
   ```bash
   npm run build
   ```

## API Endpoints

All API endpoints are configured in `src/services/api.js`:

- **Auth:** `/api/token/`, `/api/token/refresh/`
- **Campaigns:** `/api/campaigns/`
- **Campaign Steps:** `/api/campaign-steps/`
- **Templates:** `/api/templates/`
- **Leads:** `/api/leads/`
- **Logs:** `/api/outreach-logs/`
- **Scheduler:** `/api/scheduler-runs/`
- **Analytics:** `/api/analytics/overview/`, `/api/analytics/campaigns/`, etc.

## Testing the Connection

1. Start the React app:
   ```bash
   npm start
   ```

2. Open browser console and check for API requests

3. Try logging in - the app will connect to:
   `https://wdhd12345.pythonanywhere.com/api/token/`

## Troubleshooting

### CORS Errors

If you see CORS errors, make sure Django `CORS_ALLOWED_ORIGINS` includes your React app domain.

### Connection Refused

- Check if Django API is accessible: `https://wdhd12345.pythonanywhere.com/api/`
- Verify the API URL in browser console
- Check network tab for failed requests

### 401 Unauthorized

- Token might be expired - try logging in again
- Check if Django JWT authentication is working

---

**Current Configuration:** Production API (`https://wdhd12345.pythonanywhere.com/api`)
