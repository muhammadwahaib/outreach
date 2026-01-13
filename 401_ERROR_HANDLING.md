# 401 Unauthorized Error Handling

## What Are 401 Errors?

401 Unauthorized errors occur when:
1. **User is not logged in** - No authentication token in localStorage
2. **Token expired** - JWT access token has expired (default: 5 minutes)
3. **Invalid token** - Token is corrupted or malformed
4. **Token not sent** - API request didn't include Authorization header

## How It's Handled

### Automatic Redirect (Implemented)

The API interceptor in `src/services/api.js` now automatically handles 401 errors:

```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear tokens
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('username');
      
      // Redirect to login (if not already there)
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
```

### What Happens

1. **API call fails with 401**
2. **Interceptor catches it**
3. **Clears authentication data**
4. **Redirects to `/login`**
5. **User can log in again**

## Expected Behavior

### Normal Flow (User Logged In)
```
User → Protected Route → API Call → 200 OK → Data Loaded
```

### Expired Token Flow
```
User → Protected Route → API Call → 401 → Clear Tokens → Redirect to Login
```

### Not Logged In Flow
```
User → Protected Route → Check Token → No Token → Redirect to Login
```

## Django Logs

Seeing 401 errors in Django logs is **normal** when:
- User's token expired
- User refreshed page after token expired
- User manually navigated to protected route without login

**Example Django log:**
```
Unauthorized: /api/campaigns/
[09/Jan/2026 18:50:15] "GET /api/campaigns/ HTTP/1.1" 401 183
```

This is **expected behavior** - Django correctly rejects unauthenticated requests.

## Troubleshooting

### Issue: Constant 401 Errors

**Possible Causes:**
1. Token not being stored after login
2. Token being cleared immediately
3. CORS issues preventing token from being sent

**Solution:**
1. Check browser DevTools → Application → Local Storage
2. Verify `access_token` exists after login
3. Check Network tab → Request Headers → Should see `Authorization: Bearer <token>`

### Issue: Redirect Loop

**Possible Causes:**
1. Login page also making API calls
2. Token validation failing on login page

**Solution:**
- Login page should NOT make authenticated API calls
- Check that login page doesn't use ProtectedRoute

### Issue: Token Expires Too Quickly

**Default JWT Settings:**
- Access token: 5 minutes
- Refresh token: 1 day

**To Extend (Django settings.py):**
```python
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),  # 1 hour
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),     # 7 days
}
```

## Best Practices

1. **Don't worry about 401s in logs** - They're handled automatically
2. **Token refresh** - Can be implemented for seamless experience (future enhancement)
3. **Error messages** - Components should handle errors gracefully
4. **User experience** - Redirect to login is better than showing error messages

## Future Enhancements

1. **Automatic Token Refresh**
   - Use refresh token to get new access token
   - Seamless user experience (no redirect)

2. **Token Validation in ProtectedRoute**
   - Check token expiration before allowing access
   - Prevent unnecessary API calls

3. **Better Error Messages**
   - Show "Session expired" message before redirect
   - Allow user to retry login

---

**Status:** ✅ 401 errors are now handled automatically  
**User Impact:** Seamless redirect to login when token expires  
**Developer Impact:** No need to handle 401s in every component
