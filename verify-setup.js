#!/usr/bin/env node

import { existsSync } from 'fs';
import { join } from 'path';

console.log('🔍 Verifying Performance Dashboard Setup...\n');

const checks = [
  {
    name: 'Node.js version',
    check: () => {
      const version = process.version;
      const major = parseInt(version.slice(1).split('.')[0]);
      return major >= 18;
    },
    fix: 'Install Node.js 18 or higher from https://nodejs.org'
  },
  {
    name: 'Dashboard package.json',
    check: () => existsSync('package.json'),
    fix: 'Run this script from the performance-dashboard directory'
  },
  {
    name: 'Server package.json',
    check: () => existsSync('server/package.json'),
    fix: 'Server files are missing'
  },
  {
    name: 'Dashboard dependencies',
    check: () => existsSync('node_modules'),
    fix: 'Run: npm install'
  },
  {
    name: 'Server dependencies',
    check: () => existsSync('server/node_modules'),
    fix: 'Run: cd server && npm install'
  },
  {
    name: 'Environment file',
    check: () => existsSync('.env'),
    fix: 'Run: cp .env.example .env'
  },
  {
    name: 'Source files',
    check: () => existsSync('src/App.tsx'),
    fix: 'Source files are missing'
  },
  {
    name: 'Server files',
    check: () => existsSync('server/index.js'),
    fix: 'Server files are missing'
  },
  {
    name: 'Mock data script',
    check: () => existsSync('server/mock-data.js'),
    fix: 'Mock data script is missing'
  }
];

let allPassed = true;
const failed = [];

checks.forEach(({ name, check, fix }) => {
  const passed = check();
  const icon = passed ? '✅' : '❌';
  console.log(`${icon} ${name}`);
  
  if (!passed) {
    allPassed = false;
    failed.push({ name, fix });
  }
});

console.log('\n' + '='.repeat(50) + '\n');

if (allPassed) {
  console.log('🎉 All checks passed! You\'re ready to go!\n');
  console.log('Next steps:');
  console.log('1. Start server: cd server && npm start');
  console.log('2. Start dashboard: npm run dev');
  console.log('3. Start mock data: cd server && node mock-data.js');
  console.log('\nOr use quick start:');
  console.log('- Windows: start.bat');
  console.log('- Mac/Linux: ./start.sh\n');
} else {
  console.log('❌ Some checks failed. Please fix:\n');
  failed.forEach(({ name, fix }) => {
    console.log(`• ${name}: ${fix}`);
  });
  console.log('');
  process.exit(1);
}
