const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const demos = ['orbit-lab.html', 'subscription-growth.html', 'sorting-algorithms.html', 'queue-lab.html', 'solo-business-simulator.html'];
for (const file of demos) {
  const p = path.join(root, 'demos', file);
  const html = fs.readFileSync(p, 'utf8');
  for (const token of ['<main', '<h1', 'aria-live', 'reset', '<script', '<style', 'viewport']) {
    if (!html.includes(token)) throw new Error(`${file} missing ${token}`);
  }
  if (/https?:\/\//.test(html)) throw new Error(`${file} has a network dependency`);
}
console.log(`PASS: ${demos.length} self-contained demos checked`);
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const file of demos) if (!index.includes(`demos/${file}`)) throw new Error(`index missing ${file}`);
if (!fs.readFileSync(path.join(root, 'README.md'), 'utf8').includes('GitHub Pages')) throw new Error('README missing Pages guidance');
console.log('PASS: gallery and GitHub Pages documentation checked');
