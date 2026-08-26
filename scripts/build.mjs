import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { html as homeHtml } from './build-home.mjs';
import { html as assessmentHtml } from './build-assessment.mjs';
import { buildPillar } from './build-pillar.mjs';
import { PILLARS } from './pillars-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function write(relPath, content) {
  const full = join(ROOT, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf8');
  console.log('wrote', relPath);
}

write('index.html', homeHtml);
write('erp-assessment/index.html', assessmentHtml);

for (const pillar of PILLARS) {
  write(`pillar/${pillar.slug}/index.html`, buildPillar(pillar));
}

console.log(`\nBuilt ${PILLARS.length + 2} pages.`);
