'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');

const layout = fs.readFileSync('app/layout.js', 'utf8');
const orderedScripts = [
  'masa-singularity-contracts.js',
  'masa-singularity-core.js',
  'masa-federation-bridge.js',
  'masa-engine-federation.js',
  'masa-learning-fabric.js',
  'masa-cognitive-core.js'
];
let previous = -1;
for (const script of orderedScripts) {
  const index = layout.indexOf(script);
  assert.ok(index > previous, script + ' must load in dependency order');
  previous = index;
}

const workflow = fs.readFileSync('.github/workflows/pages.yml', 'utf8');
assert.ok(workflow.includes('Inject canonical federation footer into standalone MHRP pages'));
assert.ok(workflow.includes("Path('out/sde')"), 'SDE static pages must be included');
assert.ok(workflow.includes('masa-global-footer.js'), 'canonical footer must be injected');
assert.ok(workflow.includes("tag + '\\n</body>'"), 'footer must be inserted before the closing body tag');
assert.ok(workflow.includes('Verify standalone MHRP pages load the canonical federation footer'));

const sde = fs.readFileSync('public/sde/index.html', 'utf8');
assert.ok(sde.includes('</body>'), 'SDE source page must have a body closing tag for deterministic injection');

console.log('MHRP static and application federation integration: OK');
