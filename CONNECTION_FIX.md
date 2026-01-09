# Fix "Cannot Connect to Server" Error

## Quick Diagnosis

### Step 1: Open Browser Console
1. Open React app: `http://localhost:3000`
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. Try logging in
5. Look for error messages

### Step 2: Check Network Tab
1. In DevTools, go to **Network** tab
2. Try logging in again
3. Look for the `/api/token/` request
4. Check:
   - **Status**: Should be 200 (success) or 400/401 (auth error)
   - **Request URL**: Should be `http://127.0.0.1:8000/api/token/`
   - **CORS Headers**: Look for `Access-Control-Allow-Origin`

### Step 3: Test Connection Manually
Open `test_connection.html` in your browser:
```bash
# In outreach_react folder
# Open test_connection.html in browser
```

Or test with curl:
```bash
curl -X POST http://127.0.0.1:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"password\":\"yourpassword\"}"
```

## Common Fixes

### Fix 1: Restart Django Server
```bash
cd outreach_core
python manage.py runserver
```
Make sure you see: `Starting development server at http://127.0.0.1:8000/`

### Fix 2: Check CORS Settings
In `outreach_core/outreach_core/settings.py`, make sure:
```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
]
```

Then **restart Django server**.

### Fix 3: Temporarily Allow All Origins (Development Only)
If CORS is still blocking, temporarily add to `settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True  # ONLY for development!
```

**⚠️ Remove this before production!**

### Fix 4: Check Browser Console
Look for these specific errors:

**"Failed to fetch" or "Network Error"**
- Django server not running
- Firewall blocking connection
- Wrong URL

**CORS Error**
- CORS not configured correctly
- Origin mismatch (localhost vs 127.0.0.1)

**401 Unauthorized**
- Wrong username/password
- Superuser doesn't exist

**404 Not Found**
- Token endpoint not configured
- Wrong URL path

## Verify Django is Running

1. Open: `http://127.0.0.1:8000/admin/`
2. Should see Django admin login page
3. If not, Django is not running

## Verify Token Endpoint

1. Open: `http://127.0.0.1:8000/api/token/`
2. Should see a form or JSON error (not 404)
3. If 404, check `urls.py` has token routes

## Still Not Working?

1. **Check Django logs** in the terminal where `runserver` is running
2. **Check browser console** for detailed errors
3. **Try test_connection.html** to isolate the issue
4. **Verify superuser exists**: `python manage.py createsuperuser`

## Expected Behavior

✅ **Success:**
- Network tab shows 200 status
- Console shows "Login successful"
- Redirects to dashboard
- Token stored in localStorage

❌ **Failure:**
- Network tab shows error
- Console shows detailed error message
- Stays on login page


