# Login Troubleshooting Guide

## Quick Fixes

### 1. Check Django Server
Make sure Django is running:
```bash
cd outreach_core
python manage.py runserver
```
Should see: `Starting development server at http://127.0.0.1:8000/`

### 2. Test Login Endpoint Directly
```bash
cd outreach_core
python test_login_simple.py admin yourpassword
```

### 3. Check Browser Console
Open browser DevTools (F12) → Console tab
Look for:
- Network errors
- CORS errors
- Detailed error messages

### 4. Verify Superuser Exists
```bash
cd outreach_core
python manage.py createsuperuser
```

## Common Issues

### Issue: "Cannot connect to server"
**Solution:**
- Make sure Django is running on `http://127.0.0.1:8000`
- Check firewall settings
- Verify the URL in `services/api.js` is correct

### Issue: "Invalid username or password"
**Solution:**
- Verify superuser credentials
- Check Django admin: `http://127.0.0.1:8000/admin/`
- Try creating a new superuser

### Issue: CORS Error
**Solution:**
- Check `settings.py` has `CORS_ALLOWED_ORIGINS` with `http://localhost:3000`
- Restart Django server after changing CORS settings

### Issue: 404 Not Found
**Solution:**
- Verify token endpoint exists: `http://127.0.0.1:8000/api/token/`
- Check `urls.py` has token routes configured

### Issue: 500 Server Error
**Solution:**
- Check Django console for error messages
- Verify `rest_framework_simplejwt` is installed
- Check `INSTALLED_APPS` includes required packages

## Debug Steps

1. **Test Endpoint Manually:**
   ```bash
   curl -X POST http://127.0.0.1:8000/api/token/ \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"yourpassword"}'
   ```

2. **Check Network Tab:**
   - Open DevTools → Network tab
   - Try logging in
   - Look at the `/api/token/` request
   - Check request URL, headers, and response

3. **Check React Console:**
   - Look for detailed error messages
   - Check if token is being stored in localStorage

4. **Verify Token Storage:**
   - After login attempt, check browser console:
   ```javascript
   localStorage.getItem('access_token')
   ```

## Expected Behavior

✅ **Success:**
- Status: 200
- Response: `{"access": "...", "refresh": "..."}`
- Token stored in localStorage
- Redirect to dashboard

❌ **Failure:**
- Status: 400/401
- Response: `{"detail": "No active account found..."}`
- Error message displayed
- Stay on login page

## Still Not Working?

1. Check Django logs for detailed errors
2. Verify all dependencies are installed
3. Try clearing browser cache/localStorage
4. Check if other API endpoints work (after disabling auth temporarily)


