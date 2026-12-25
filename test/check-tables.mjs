// Runs the deriver at every position in the review tables and compares the output.
// It catches unintended changes to the rules or the exceptions. It does not score
// the readings against dictionaries, because those cannot be published here.
// Usage: npm install --no-save tshet-uinh@0.15 && node test/check-tables.mjs
import fs from 'node:fs';
import TshetUinh from 'tshet-uinh';

const root = new URL('../', import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), 'utf8');
const table = p => read(p).trim().split('\n').slice(1).map(l => l.split('\t'));
const derive = new Function('TshetUinh', '選項', '音韻地位', '字頭', read('hokkien-wendu-poj.js'));
const run = (position, char, 例外) =>
  derive(TshetUinh, { 例外 }, TshetUinh.音韻地位.from描述(position), char).normalize('NFC');

let checks = 0, failures = 0;
const check = (char, position, expected, 例外) => {
  const got = run(position, char, 例外);
  checks++;
  if (got !== (expected ?? '').normalize('NFC')) {
    failures++;
    console.log(`${char} ${position} (例外 ${例外 ? 'on' : 'off'}): expected ${expected}, got ${got}`);
  }
};

const dir = 'docs/review-2026-12-25/';
for (const [char, , stored, now, , hokkien, there] of table(dir + 'hokkien-positions.tsv')) {
  const readings = now.split('; ');
  stored.split('; ').forEach((p, i) => check(char, p, readings[i], true));
  check(char, hokkien, there, false);
}
for (const [char, position, rule, exception] of table(dir + 'exceptions-by-cause.tsv')) {
  check(char, position, rule, false);
  check(char, position, exception, true);
}
console.log(`${checks} checks, ${failures} failed`);
process.exit(failures ? 1 : 0);
