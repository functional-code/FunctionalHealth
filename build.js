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

  // Clean dist
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(DIST_DIR);

  // 1. Copy Login and Dashboard
  console.log('\n--- Assembling Login and Dashboard ---');
  fs.cpSync(
    path.join(ROOT_DIR, 'Loginpage and dashboard'),
    DIST_DIR,
    { recursive: true }
  );

  // 2. Build and assemble FunctionalAccess (Service 01)
  console.log('\n--- Building FunctionalAccess ---');
  const faWebPath = path.join(ROOT_DIR, 'functionalAccess', 'functional-access-web');
  runCommand('npm install', faWebPath);
  runCommand('npm run build', faWebPath);
  fs.cpSync(
    path.join(faWebPath, 'dist'),
    path.join(DIST_DIR, 'functionalAccess'),
    { recursive: true }
  );

  // 3. Build and assemble Aurora (Service 02)
  console.log('\n--- Building Aurora ---');
  const auroraPath = path.join(ROOT_DIR, 'AI chatbot');
  runCommand('npm install', auroraPath);
  runCommand('npm run build', auroraPath);
  fs.cpSync(
    path.join(auroraPath, 'dist'),
    path.join(DIST_DIR, 'aurora'),
    { recursive: true }
  );

  // 4. Build and assemble FunctionalDetect (Service 03)
  console.log('\n--- Building FunctionalDetect ---');
  const fdPath = path.join(ROOT_DIR, 'FunctionalDetect');
  runCommand('npm install', fdPath);
  runCommand('npm run build', fdPath);
  fs.cpSync(
    path.join(fdPath, 'dist'),
    path.join(DIST_DIR, 'functionalDetect'),
    { recursive: true }
  );

  console.log('\n--- Unified Build Complete ---');
}

build();
