const fs = require('fs');
const path = require('path');

const replacements = [
  { from: /#166564/g, to: '#096cb9' },
  { from: /#F47C62/g, to: '#0ae16b' },
  { from: /#0D6B6E/g, to: '#096cb9' },
  { from: /#F4845F/g, to: '#0ae16b' },
  { from: /teal: '#0D6B6E'/g, to: "teal: '#096cb9'" },
  { from: /coral: '#F4845F'/g, to: "coral: '#0ae16b'" }
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.next' || file === '.git' || file === 'public' || file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.ico')) continue;
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      for (const { from, to } of replacements) {
        if (from.test(content)) {
          content = content.replace(from, to);
          modified = true;
        }
      }
      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated', fullPath);
      }
    }
  }
}

processDir('.');
