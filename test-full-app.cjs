const http = require('http');

console.log('🧪 Testing CareerX Full Application...\n');

// Test backend directly
function testBackend() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3001,
      path: '/api/test',
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log('✅ Backend API: WORKING');
          console.log('   Response:', JSON.parse(data).message);
          resolve(true);
        } else {
          console.log('❌ Backend API: ERROR - Status:', res.statusCode);
          resolve(false);
        }
      });
    });

    req.on('error', (e) => {
      console.log('❌ Backend API: NOT RUNNING');
      resolve(false);
    });

    req.setTimeout(3000, () => {
      console.log('❌ Backend API: TIMEOUT');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Test frontend
function testFrontend() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 8080,
      path: '/',
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      if (res.statusCode === 200) {
        console.log('✅ Frontend: WORKING');
        console.log('   Available at: http://localhost:8080');
        resolve(true);
      } else {
        console.log('❌ Frontend: ERROR - Status:', res.statusCode);
        resolve(false);
      }
    });

    req.on('error', (e) => {
      console.log('❌ Frontend: NOT RUNNING');
      resolve(false);
    });

    req.setTimeout(3000, () => {
      console.log('❌ Frontend: TIMEOUT');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Test API through proxy
function testProxy() {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 8080,
      path: '/api/test',
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log('✅ Frontend-Backend Proxy: WORKING');
          console.log('   Response:', JSON.parse(data).message);
          resolve(true);
        } else {
          console.log('❌ Frontend-Backend Proxy: ERROR - Status:', res.statusCode);
          resolve(false);
        }
      });
    });

    req.on('error', (e) => {
      console.log('❌ Frontend-Backend Proxy: NOT WORKING');
      resolve(false);
    });

    req.setTimeout(3000, () => {
      console.log('❌ Frontend-Backend Proxy: TIMEOUT');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Run all tests
async function runTests() {
  console.log('🔍 Testing CareerX Application Components...\n');
  
  const backendOk = await testBackend();
  const frontendOk = await testFrontend();
  const proxyOk = await testProxy();
  
  console.log('\n📊 Test Results:');
  console.log('================');
  console.log(`Backend API: ${backendOk ? '✅ WORKING' : '❌ NOT WORKING'}`);
  console.log(`Frontend: ${frontendOk ? '✅ WORKING' : '❌ NOT WORKING'}`);
  console.log(`Proxy Connection: ${proxyOk ? '✅ WORKING' : '❌ NOT WORKING'}`);
  
  if (frontendOk) {
    console.log('\n🚀 Your CareerX Application is ready!');
    console.log('   Open your browser and go to: http://localhost:8080');
    console.log('   Features available:');
    console.log('   - Landing page with beautiful UI');
    console.log('   - User authentication (signup/login)');
    console.log('   - Dashboard with career tracking');
    console.log('   - Resume analyzer');
    console.log('   - Mock interview practice');
    console.log('   - Skill gap analysis');
    console.log('   - Company insights');
  } else {
    console.log('\n⚠️  Please start the frontend server: npm run dev');
  }
  
  if (backendOk) {
    console.log('\n🔧 Backend API is running and ready!');
    console.log('   API endpoints available:');
    console.log('   - POST /api/auth/register');
    console.log('   - POST /api/auth/login');
    console.log('   - GET /api/user');
    console.log('   - POST /api/resume/upload');
    console.log('   - POST /api/skill-gap/analyze');
    console.log('   - POST /api/interview/start');
    console.log('   - GET /api/companies');
  } else {
    console.log('\n⚠️  Please start the backend server: cd backend && node backend-server.cjs');
  }
}

runTests();
