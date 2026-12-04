
'use strict';

const fs = require('fs');
const path = require('path');

async function startBot() {
  console.log('🚀 Starting DULLAH-XMD...');

  const candidates = [
    'index.js',
    'dullah.js',
    'bot.js',
    'main.js'
  ];

  const mainFile = candidates
    .map(file => path.join(__dirname, file))
    .find(file => fs.existsSync(file));

  if (!mainFile) {
    console.error('❌ No main bot file found.');
    console.error('Available files:', fs.readdirSync(__dirname));
    process.exit(1);
  }

  console.log(`📂 Loading ${path.basename(mainFile)}...`);

  try {
    require(mainFile);
    console.log('✅ DULLAH-XMD startup file loaded!');
  } catch (error) {
    console.error('❌ Bot startup failed:', error);
    process.exit(1);
  }
}

startBot();
