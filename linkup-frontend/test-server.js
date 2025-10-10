const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting LinkUp Frontend Development Server...');
console.log('📁 Working directory:', process.cwd());

const child = spawn('npm', ['run', 'dev'], {
  cwd: process.cwd(),
  stdio: 'inherit',
  shell: true
});

child.on('error', (error) => {
  console.error('❌ Error starting server:', error);
});

child.on('close', (code) => {
  console.log(`📊 Server process exited with code ${code}`);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  child.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down server...');
  child.kill('SIGTERM');
  process.exit(0);
});
