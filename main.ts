const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', 'I locked everyone out at 4:59 Friday. You said no work after five. I rounded up.', 'utf8');
