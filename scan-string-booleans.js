// scan-string-booleans.js
const fs = require('fs');
const path = require('path');

function walk(dir, fileList = []) {
  const entries = fs.readdirSync(dir);
  entries.forEach(e => {
    const full = path.join(dir, e);
    if (fs.statSync(full).isDirectory()) {
      if (['node_modules', '.git', 'android', 'ios'].includes(e)) return;
      walk(full, fileList);
    } else {
      if (/\.(js|jsx|ts|tsx)$/.test(e)) fileList.push(full);
    }
  });
  return fileList;
}

const files = walk(process.cwd());
const regex = /\b(\w+)="(true|false)"/g;

let total = 0;
files.forEach(f => {
  const text = fs.readFileSync(f,'utf8');
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    let m;
    while ((m = regex.exec(line)) !== null) {
      total++;
      console.log(`${f}:${i+1}  =>  ${m[0].trim()}`);
      const start = Math.max(0, i-2), end = Math.min(lines.length-1, i+2);
      for (let j=start;j<=end;j++) console.log(`${j+1}: ${lines[j]}`);
      console.log('----');
    }
  });
});

if (!total) console.log('No string booleans found.');
