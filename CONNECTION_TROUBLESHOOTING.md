# React-Django Connection Troubleshooting Guide

## 🔍 Quick Diagnostic

### Step 1: Run Django Diagnostic
```bash
cd outreach_core
python test_api_connection.py
```

This will check:
- ✅ CORS configuration
- ✅ REST Framework setup
- ✅ API URL routing
- ✅ Server status
- ✅ Database connection

### Step 2: Run React Diagnostic

**In Browser Console** (F12):
```javascript
// Copy and paste the test_connection.js code, then run:
testConnection()
```

Or open `test_connection.js` in browser console.

## 🐛 Common Issues & Solutions

### Issue 1: "Failed to fetch" or CORS Error

**Symptoms:**
- Browser console shows: `Access to fetch at 'http://127.0.0.1:8000/api/...' from origin 'http://localhost:3000' has been blocked by CORS policy`
- Network tab shows CORS error

**Solution:**
1. Check `outreach_core/outreach_core/settings.py`:
   ```python
   INSTALLED_APPS = [
       ...
       'corsheaders',  # Must be present
       ...
   ]
   
   MIDDLEWARE = [
       ...
       'corsheaders.middleware.CorsMiddleware',  # Must be early in list
       ...
   ]
   
   # For development:
   CORS_ALLOW_ALL_ORIGINS = True
   
   # OR for production:
   CORS_ALLOWED_ORIGINS = [
       'http://localhost:3000',
       'http://127.0.0.1:3000',
   ]
   ```

2. Verify `django-cors-headers` is installed:
   ```bash
   pip list | grep django-cors-headers
   # If not found:
   pip install django-cors-headers
   ```

3. Restart Django server after changes

### Issue 2: "404 Not Found" for API Endpoints

**Symptoms:**
- API calls return 404
- Endpoints not found

**Solution:**
1. Check `outreach_core/outreach_core/urls.py`:
   ```python
   urlpatterns = [
       ...
       path('api/', include('outreach_core.crm.urls')),  # Must include this
       ...
   ]
   ```

2. Check `outreach_core/outreach_core/crm/urls.py`:
   ```python
   router = DefaultRouter()
   router.register(r'campaigns', ...)  # Must have router
   
   urlpatterns = [
       path('', include(router.urls)),  # Must include router.urls
   ]
   ```

3. Verify URL structure:
   - Should be: `http://127.0.0.1:8000/api/campaigns/`
   - NOT: `http://127.0.0.1:8000/campaigns/`

### Issue 3: "403 Forbidden" (Expected but Want to Test)

**Symptoms:**
- All API calls return 403
- This is NORMAL if not authenticated

**Solution:**
1. This is expected behavior (JWT auth required)
2. To test without auth, temporarily disable in `api_views.py`:
   ```python
   # Temporarily comment out:
   # permission_classes = [IsAuthenticated]
   ```

3. Or get a JWT token:
   ```bash
   curl -X POST http://127.0.0.1:8000/api/token/ \
     -H "Content-Type: application/json" \
     -d '{"username": "your_username", "password": "your_password"}'
   ```

### Issue 4: Django Server Not Running

**Symptoms:**
- "Connection refused" errors
- Network tab shows failed requests

**Solution:**
```bash
cd outreach_core
python manage.py runserver
```

Verify it's running:
```bash
curl http://127.0.0.1:8000/admin/
# Should return HTML (or 302 redirect)
```

### Issue 5: Wrong API URL in React

**Symptoms:**
- Requests going to wrong URL
- Network tab shows different URL than expected

**Solution:**
1. Check `outreach_react/src/services/api.js`:
   ```javascript
   const API_BASE_URL = 'http://127.0.0.1:8000/api';
   // Should match Django server URL
   ```

2. Verify React is using correct URL:
   - Open browser DevTools → Network tab
   - Check request URL
   - Should be: `http://127.0.0.1:8000/api/...`

### Issue 6: Port Conflicts

**Symptoms:**
- Server won't start
- "Address already in use"

**Solution:**
1. Find process using port 8000:
   ```bash
   # Windows:
   netstat -ano | findstr :8000
   
   # Kill process (replace PID):
   taskkill /PID <PID> /F
   ```

2. Or use different port:
   ```bash
   python manage.py runserver 8001
   # Then update React API_BASE_URL to port 8001
   ```

### Issue 7: React Not Loading

**Symptoms:**
- React app shows blank page
- No errors in console

**Solution:**
1. Check React server is running:
   ```bash
   cd outreach_react
   npm start
   ```

2. Verify React is on correct port:
   - Should be: `http://localhost:3000`
   - Check terminal output

3. Clear browser cache:
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## 🔧 Step-by-Step Debugging

### 1. Verify Django is Running
```bash
cd outreach_core
python manage.py runserver
# Should see: "Starting development server at http://127.0.0.1:8000/"
```

### 2. Test Django API Directly
```bash
# In new terminal:
curl http://127.0.0.1:8000/api/campaigns/
# Should return 403 (auth required) or 200 (if no auth)
```

### 3. Check CORS Headers
```bash
curl -H "Origin: http://localhost:3000" \
     -H "Access-Control-Request-Method: GET" \
     -H "Access-Control-Request-Headers: Content-Type" \
     -X OPTIONS \
     http://127.0.0.1:8000/api/campaigns/ -v
# Should see CORS headers in response
```

### 4. Test from Browser Console
```javascript
// Open browser console (F12) on React app
fetch('http://127.0.0.1:8000/api/campaigns/')
  .then(r => console.log('Status:', r.status))
  .catch(e => console.error('Error:', e))
```

### 5. Check Network Tab
1. Open DevTools → Network tab
2. Make request from React app
3. Check:
   - Request URL (should be correct)
   - Request Method (GET, POST, etc.)
   - Response Status (200, 403, 404, etc.)
   - Response Headers (check for CORS headers)

## 📋 Checklist

Before reporting issues, verify:

- [ ] Django server is running (`python manage.py runserver`)
- [ ] React server is running (`npm start`)
- [ ] `django-cors-headers` is installed
- [ ] `corsheaders` is in `INSTALLED_APPS`
- [ ] `CorsMiddleware` is in `MIDDLEWARE`
- [ ] `CORS_ALLOWED_ORIGINS` includes `http://localhost:3000` OR `CORS_ALLOW_ALL_ORIGINS = True`
- [ ] API URLs are included in main `urls.py`
- [ ] `API_BASE_URL` in React matches Django server URL
- [ ] No firewall blocking localhost connections
- [ ] Browser console shows no CORS errors

## 🚨 Emergency Fixes

### Quick CORS Fix (Development Only)
Add to `settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True
```

### Disable Auth Temporarily (Testing Only)
In `api_views.py`, comment out:
```python
# permission_classes = [IsAuthenticated]
```

### Reset Everything
```bash
# Stop all servers (Ctrl+C)

# Restart Django
cd outreach_core
python manage.py runserver

# Restart React (new terminal)
cd outreach_react
npm start

# Clear browser cache
# Hard refresh: Ctrl+Shift+R
```

## 📞 Still Not Working?

1. Run both diagnostic tools:
   - `python test_api_connection.py` (Django)
   - `testConnection()` (Browser console)

2. Check error messages:
   - Django terminal output
   - React terminal output
   - Browser console
   - Browser Network tab

3. Share diagnostic results for help


