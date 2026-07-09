const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function runCommand(command, cwd) {
  console.log(`Running: ${command} in ${cwd}`);
  execSync(command, { cwd, stdio: 'inherit' });
}

function build() {
  console.log('--- Starting Unified Build ---');

  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }

  // 1. Build unified frontend
  console.log('\n--- Building Unified Frontend ---');
  const frontendPath = path.join(ROOT_DIR, 'frontend');
  runCommand('npm install', frontendPath);
  runCommand('npm run build', frontendPath);
  
  // Copy to root dist
  fs.cpSync(
    path.join(frontendPath, 'dist'),
    DIST_DIR,
    { recursive: true }
  );

  console.log('\n--- Build Complete ---');
  console.log('The production build is in the /dist folder.');
}

build();
