const fs = require('fs');

// 1. Rewrite index.html
let html = fs.readFileSync('public/index.html', 'utf8');
html = html.replace(/onclick="([^"]+)\(([^)]*)\)"/g, 'data-action="$1" data-args="$2"');
html = html.replace(/onsubmit="([^"]+)\(([^)]*)\)"/g, 'data-submit="$1"');
html = html.replace(/onchange="([^"]+)\(([^)]*)\)"/g, 'data-change="$1"');
fs.writeFileSync('public/index.html', html);

// 2. Append event delegator to main.js
const delegatorCode = `
// ========================
// CSP-Safe Event Delegation
// ========================
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (target) {
    // Only prevent default if it's a link to #
    if (target.tagName === 'A' && target.getAttribute('href') === '#') {
      e.preventDefault();
    }
    const action = target.getAttribute('data-action');
    let args = target.getAttribute('data-args');
    if (args) {
      args = args.replace(/'/g, '').split(',').map(s => s.trim());
      if (typeof window[action] === 'function') window[action](...args);
    } else {
      if (typeof window[action] === 'function') window[action]();
    }
  }
});

document.addEventListener('submit', (e) => {
  const target = e.target.closest('[data-submit]');
  if (target) {
    const action = target.getAttribute('data-submit');
    if (typeof window[action] === 'function') window[action](e);
  }
});

document.addEventListener('change', (e) => {
  const target = e.target.closest('[data-change]');
  if (target) {
    const action = target.getAttribute('data-change');
    if (typeof window[action] === 'function') window[action](e);
  }
});
`;

let mainJs = fs.readFileSync('public/js/main.js', 'utf8');
if (!mainJs.includes('CSP-Safe Event Delegation')) {
  fs.writeFileSync('public/js/main.js', mainJs + '\n' + delegatorCode);
}

// 3. Fix main.js toggleText generation
mainJs = fs.readFileSync('public/js/main.js', 'utf8');

mainJs = mainJs.replace(
  /onclick=\\"toggleAuthMode\(\)\\"/g,
  'data-action=\\"toggleAuthMode\\"'
);

mainJs = mainJs.replace(
  /onclick="viewInterviewReport\\('([^']+)'\\)"/g,
  'data-action="viewInterviewReport" data-args="$1"'
);

fs.writeFileSync('public/js/main.js', mainJs);