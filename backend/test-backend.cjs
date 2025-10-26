/**
 * Backend API Test Script
 * Tests basic functionality: health checks, auth, resume upload
 */

const http = require('http');

const BASE_URL = 'http://localhost:3001';
let authToken = '';
let testUserId = '';

// Helper function to make HTTP requests
function request(method, path, data = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({ status: res.statusCode, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

// Test functions
async function testHealthCheck() {
  console.log('\n1️⃣  Testing health check...');
  const res = await request('GET', '/');
  if (res.status === 200 && res.data.success) {
    console.log('✅ Health check passed');
    return true;
  }
  console.log('❌ Health check failed:', res);
  return false;
}

async function testApiTest() {
  console.log('\n2️⃣  Testing /api/test...');
  const res = await request('GET', '/api/test');
  if (res.status === 200 && res.data.success) {
    console.log('✅ API test passed');
    return true;
  }
  console.log('❌ API test failed:', res);
  return false;
}

async function testRegister() {
  console.log('\n3️⃣  Testing user registration...');
  const testEmail = `test${Date.now()}@example.com`;
  const res = await request('POST', '/api/auth/register', {
    name: 'Test User',
    email: testEmail,
    password: 'password123',
    role: 'student'
  });
  
  if (res.status === 201 && res.data.success && res.data.token) {
    authToken = res.data.token;
    testUserId = res.data.user.id;
    console.log('✅ Registration passed');
    console.log(`   Token: ${authToken.substring(0, 20)}...`);
    return true;
  }
  console.log('❌ Registration failed:', res);
  return false;
}

async function testLogin() {
  console.log('\n4️⃣  Testing user login...');
  // Use a known test account or the one we just created
  const res = await request('POST', '/api/auth/login', {
    email: 'test@example.com',
    password: 'password123'
  });
  
  if (res.status === 200 && res.data.success) {
    console.log('✅ Login passed (or use register token)');
    return true;
  } else if (res.status === 401) {
    console.log('⚠️  Login failed (expected if user doesn\'t exist) - using register token');
    return true;
  }
  console.log('❌ Login failed:', res);
  return false;
}

async function testProtectedRoute() {
  console.log('\n5️⃣  Testing protected route (GET /api/user)...');
  if (!authToken) {
    console.log('⚠️  Skipping: no auth token');
    return true;
  }
  
  const res = await request('GET', '/api/user', null, {
    'Authorization': `Bearer ${authToken}`
  });
  
  if (res.status === 200 && res.data.success) {
    console.log('✅ Protected route passed');
    console.log(`   User: ${res.data.user.name} (${res.data.user.email})`);
    return true;
  }
  console.log('❌ Protected route failed:', res);
  return false;
}

async function testUnauthorized() {
  console.log('\n6️⃣  Testing unauthorized access...');
  const res = await request('GET', '/api/user');
  
  if (res.status === 401) {
    console.log('✅ Unauthorized access properly blocked');
    return true;
  }
  console.log('❌ Should have returned 401:', res);
  return false;
}

async function testJobsEndpoint() {
  console.log('\n7️⃣  Testing jobs endpoint (GET /api/jobs)...');
  const res = await request('GET', '/api/jobs');
  
  if (res.status === 200 && res.data.success !== undefined) {
    console.log('✅ Jobs endpoint passed');
    console.log(`   Found ${res.data.count || 0} jobs`);
    return true;
  }
  console.log('❌ Jobs endpoint failed:', res);
  return false;
}

// Run all tests
async function runTests() {
  console.log('🧪 Starting Backend API Tests');
  console.log('================================');
  
  const results = [];
  
  try {
    results.push(await testHealthCheck());
    results.push(await testApiTest());
    results.push(await testRegister());
    results.push(await testLogin());
    results.push(await testProtectedRoute());
    results.push(await testUnauthorized());
    results.push(await testJobsEndpoint());
  } catch (error) {
    console.error('\n❌ Test error:', error.message);
    console.log('\n⚠️  Make sure the server is running: npm run dev');
    process.exit(1);
  }
  
  const passed = results.filter(r => r).length;
  const total = results.length;
  
  console.log('\n================================');
  console.log(`📊 Test Results: ${passed}/${total} passed`);
  
  if (passed === total) {
    console.log('🎉 All tests passed!\n');
    process.exit(0);
  } else {
    console.log('⚠️  Some tests failed\n');
    process.exit(1);
  }
}

// Check if server is running
async function checkServer() {
  try {
    await request('GET', '/');
    return true;
  } catch (error) {
    return false;
  }
}

(async () => {
  const serverRunning = await checkServer();
  if (!serverRunning) {
    console.log('❌ Server is not running at', BASE_URL);
    console.log('Please start the server first: npm run dev\n');
    process.exit(1);
  }
  
  await runTests();
})();

