import { spawn } from 'child_process';
import { createInterface } from 'readline';

async function testServer() {
  // Start the server process
  const serverProcess = spawn('npm', ['run', 'dev'], {
    stdio: ['pipe', 'pipe', 'pipe']
  });

  const rl = createInterface({
    input: serverProcess.stdout,
    crlfDelay: Infinity
  });

  // Listen for server output
  rl.on('line', (line) => {
    console.log('Server output:', line);
  });

  // Send test requests
  const testRequests = [
    {
      method: 'tools/list',
      params: {}
    },
    {
      method: 'resources/list',
      params: {}
    },
    {
      method: 'tools/call',
      params: {
        name: 'get_company',
        arguments: {
          companyId: '123'
        }
      }
    },
    {
      method: 'resources/read',
      params: {
        uri: 'tracxn://raw',
        params: {
          path: '/companies/123'
        }
      }
    }
  ];

  for (const request of testRequests) {
    console.log('\nSending request:', request.method);
    serverProcess.stdin.write(JSON.stringify(request) + '\n');
    // Wait a bit between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Clean up after 10 seconds
  setTimeout(() => {
    serverProcess.kill();
    process.exit(0);
  }, 10000);
}

testServer().catch(console.error); 
testServer().catch(console.error); 