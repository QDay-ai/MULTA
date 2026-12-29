import fs from 'node:fs';
import assert from 'node:assert/strict';

const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.match(html,/<!doctype html>/i);
assert.match(html,/<html lang="en">/i);
assert.match(html,/<title>MULTA — Intelligence for the Post-Quantum Era<\\/title>/);
assert.match(html,/<meta name="viewport"/);
assert.match(html,/<meta property="og:title"/);
assert.match(html,/<link rel="canonical"/);
for(const id of ['top','ecosystem','intelligence','lattice','learn','bounty']) {
  assert.match(html,new RegExp('id="'+id+'"'));
}
const ids=new Set([...html.matchAll(/\\bid="([^"]+)"/g)].map(m=>m[1]));
for(const match of html.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(ids.has(match[1]),'Missing in-page target: '+match[1]);
}
assert.doesNotMatch(html,/href\\s*=\\s*["']javascript:/i);
assert.match(html,/STAGING API NOT DEPLOYED/);
assert.match(html,/does not implement ML-KEM/);
assert.match(html,/subject to funding/);
assert.match(html,/no entry fee, token purchase or NFT is required/);
console.log('MULTA landing page checks passed.');
