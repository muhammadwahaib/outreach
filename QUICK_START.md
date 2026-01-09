# Quick Start - View Your Data

## Option 1: Use Login Page (Recommended)

1. **Make sure Django is running:**
   ```bash
   cd outreach_core
   python manage.py runserver
   ```

2. **Get your Django superuser credentials:**
   - If you don't have one, create it:
     ```bash
     python manage.py createsuperuser
     ```

3. **Open React app:**
   - Go to `http://localhost:3000/login`
   - Enter your username and password
   - Click "Sign In"
   - You'll be redirected to the dashboard with all your data!

## Option 2: Temporarily Disable Auth (Quick Test)

If you just want to see data quickly without logging in:

1. **Edit `outreach_core/outreach_core/crm/api_views.py`**
2. **Comment out `permission_classes` in each ViewSet:**
   ```python
   # permission_classes = [IsAuthenticated]
   ```
3. **Restart Django server**
4. **Refresh React app** - data will appear!

⚠️ **Remember to re-enable auth before production!**

## Troubleshooting

### "Invalid credentials" error
- Make sure you're using the correct Django superuser username/password
- Check Django admin works: `http://127.0.0.1:8000/admin/`

### Still seeing 403 errors
- Check browser console (F12) for errors
- Verify Django server is running
- Check Network tab to see API responses

### No data showing
- Check Django admin to verify data exists
- Check browser console for API errors
- Verify API endpoints are working: `curl http://127.0.0.1:8000/api/campaigns/`


