'use strict';

const fs = require('node:fs');

function writeOutput(key, value) {
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`, 'utf8');
  }
}

const name = (process.env.INPUT_NAME || '').trim();
const failOnMiss = (process.env['INPUT_FAIL-ON-MISS'] || '').trim().toLowerCase() === 'true';

writeOutput('cache-hit', '');
writeOutput('cache-revision', '');

const target = name ? ` '${name}'` : '';
const message = `ferrun-io/cache requires a Ferrun runner; skipping${target}.`;

if (failOnMiss) {
  console.log(`::error::${message}`);
  process.exit(1);
}

console.log(`::warning::${message}`);
