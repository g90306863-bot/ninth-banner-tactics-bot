import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
for(const f of ['game/index.html','game/style.css','game/src/main.js','game/src/maps.js','game/src/units.js','game/src/board.js','game/src/combat.js','game/src/enemy-ai.js','game/src/render.js','game/src/ui.js','main.ts','serve.ts'])assert.ok(existsSync(f),`${f} exists`);
execFileSync('node',['main.ts'],{env:{...process.env,MAKEFUN_OUTPUT_DIR:'/tmp/ninth-banner-smoke'},stdio:'ignore'});assert.ok(existsSync('/tmp/ninth-banner-smoke/dossier.json'));
console.log('smoke ok');
