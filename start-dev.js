const { spawn } = require('child_process');
const http = require('http');

const checkServer = (port) => {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}`, () => {
      resolve(true);
    });

    req.on('error', () => {
      resolve(false);
    });

    req.setTimeout(() => {
      req.destroy();
      resolve(false);
    }, 100);
  });
};

const waitForServer = async (port, maxAttempts = 30) => {
  for (let i = 0; i < maxAttempts; i++) {
    const isReady = await checkServer(port);
    if (isReady) {
      console.log(`Server is ready on port ${port}`);
      return true;
    }
    console.log(`Waiting for server... (${i + 1}/${maxAttempts})`);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  return false;
};

async function start() {
  console.log('Starting SmartSlide Studio...');

  const viteProcess = spawn('npm', ['run', 'dev:renderer'], {
    shell: true,
    stdio: 'inherit'
  });

  const serverReady = await waitForServer(5173);
  
  if (!serverReady) {
    console.error('Failed to start Vite server');
    process.exit(1);
  }

  const electronProcess = spawn('npm', ['run', 'dev:main'], {
    shell: true,
    stdio: 'inherit'
  });

  electronProcess.on('error', (err) => {
    console.error('Electron failed to start:', err);
    process.exit(1);
  });

  process.on('SIGINT', () => {
    viteProcess.kill();
    electronProcess.kill();
    process.exit();
  });
}

start();
