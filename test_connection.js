/**
 * Connection Diagnostic Tool
 * 
 * Run this in browser console or as a Node script to diagnose React-Django connection issues
 */

const API_BASE_URL = 'http://127.0.0.1:8000/api';

async function testConnection() {
  console.log('🔍 Starting Connection Diagnostics...\n');
  console.log('='.repeat(60));
  
  const results = {
    djangoServer: false,
    cors: false,
    apiEndpoints: {},
    auth: false,
    network: false
  };

  // Test 1: Django Server Reachability
  console.log('\n1️⃣ Testing Django Server...');
  try {
    const response = await fetch('http://127.0.0.1:8000/admin/', {
      method: 'GET',
      mode: 'no-cors' // This will always succeed, but we can check if server responds
    });
    console.log('✅ Django server is reachable');
    results.djangoServer = true;
  } catch (error) {
    console.log('❌ Django server NOT reachable');
    console.log('   Error:', error.message);
    console.log('   → Check if Django is running: cd outreach_core && python manage.py runserver');
    return results;
  }

  // Test 2: CORS Configuration
  console.log('\n2️⃣ Testing CORS Configuration...');
  try {
    const response = await fetch(`${API_BASE_URL}/campaigns/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.status === 403) {
      console.log('✅ CORS is working (403 = auth required, which is expected)');
      results.cors = true;
    } else if (response.status === 200) {
      console.log('✅ CORS is working (200 = success)');
      results.cors = true;
    } else if (response.status === 0) {
      console.log('❌ CORS BLOCKED - Response status 0 indicates CORS failure');
      console.log('   → Check Django CORS settings in settings.py');
      console.log('   → Verify CORS_ALLOWED_ORIGINS includes http://localhost:3000');
    } else {
      console.log(`⚠️ Unexpected status: ${response.status}`);
      results.cors = true; // Server responded, so CORS might be OK
    }
  } catch (error) {
    if (error.message.includes('CORS') || error.message.includes('Failed to fetch')) {
      console.log('❌ CORS ERROR:', error.message);
      console.log('   → Check Django CORS settings');
      console.log('   → Verify django-cors-headers is installed');
    } else {
      console.log('❌ Network error:', error.message);
    }
  }

  // Test 3: API Endpoints
  console.log('\n3️⃣ Testing API Endpoints...');
  const endpoints = [
    { name: 'Campaigns', url: '/campaigns/' },
    { name: 'Leads', url: '/leads/' },
    { name: 'Templates', url: '/templates/' },
    { name: 'Logs', url: '/outreach-logs/' }
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint.url}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      results.apiEndpoints[endpoint.name] = {
        status: response.status,
        ok: response.ok,
        exists: response.status !== 404
      };

      if (response.status === 404) {
        console.log(`❌ ${endpoint.name}: 404 Not Found`);
      } else if (response.status === 403) {
        console.log(`✅ ${endpoint.name}: 403 Forbidden (auth required - expected)`);
      } else if (response.status === 200) {
        console.log(`✅ ${endpoint.name}: 200 OK`);
      } else {
        console.log(`⚠️ ${endpoint.name}: ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ ${endpoint.name}: Error - ${error.message}`);
      results.apiEndpoints[endpoint.name] = { error: error.message };
    }
  }

  // Test 4: Authentication
  console.log('\n4️⃣ Testing Authentication...');
  try {
    const response = await fetch(`${API_BASE_URL}/campaigns/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test_token'
      }
    });
    
    if (response.status === 401) {
      console.log('✅ Auth system working (401 = invalid token)');
      results.auth = true;
    } else if (response.status === 403) {
      console.log('✅ Auth system working (403 = forbidden)');
      results.auth = true;
    } else {
      console.log(`⚠️ Auth status: ${response.status}`);
    }
  } catch (error) {
    console.log('❌ Auth test error:', error.message);
  }

  // Test 5: Network Details
  console.log('\n5️⃣ Network Information...');
  console.log('   API Base URL:', API_BASE_URL);
  console.log('   Current Origin:', window.location.origin);
  console.log('   Protocol:', window.location.protocol);
  
  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 DIAGNOSTIC SUMMARY');
  console.log('='.repeat(60));
  console.log('Django Server:', results.djangoServer ? '✅ Running' : '❌ Not Running');
  console.log('CORS Config:', results.cors ? '✅ Working' : '❌ Blocked');
  console.log('API Endpoints:', Object.keys(results.apiEndpoints).length > 0 ? '✅ Tested' : '❌ Not Tested');
  console.log('Auth System:', results.auth ? '✅ Working' : '⚠️ Unknown');
  
  // Recommendations
  console.log('\n💡 RECOMMENDATIONS:');
  if (!results.djangoServer) {
    console.log('   1. Start Django: cd outreach_core && python manage.py runserver');
  }
  if (!results.cors) {
    console.log('   2. Check CORS settings in outreach_core/outreach_core/settings.py');
    console.log('      - Verify CORS_ALLOWED_ORIGINS includes http://localhost:3000');
    console.log('      - Verify corsheaders is in INSTALLED_APPS');
    console.log('      - Verify CorsMiddleware is in MIDDLEWARE');
  }
  if (Object.values(results.apiEndpoints).some(e => e.status === 404)) {
    console.log('   3. Check API URLs in outreach_core/outreach_core/crm/urls.py');
  }
  
  return results;
}

// Run if in browser
if (typeof window !== 'undefined') {
  window.testConnection = testConnection;
  console.log('💡 Run testConnection() in console to diagnose connection issues');
}

// Export for Node.js
if (typeof module !== 'undefined') {
  module.exports = { testConnection };
}


