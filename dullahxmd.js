'use strict';

const path = require('path');

async function startBot() {
  try {
    const mainFile = path.join(__dirname, 'index.js');

    console.log('🚀 Starting DULLAH-XMD...');

    // Load the local bot entry point instead of downloading and
    // executing unverified code from an external website.
    require(mainFile);

    console.log('✅ DULLAH-XMD startup file loaded successfully!');
  } catch (error) {
    console.error('❌ DULLAH-XMD startup failed:', error);

    process.exitCode = 1;
  }
}

startBot();
