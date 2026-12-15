import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const env = {
  ...process.env,
  PUBLIC_INDEXABLE: 'true',
  ASTRO_OUT_DIR: './dist-prod',
  ASTRO_TELEMETRY_DISABLED: '1',
};

rmSync('./dist-prod', { recursive: true, force: true });

const astroCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const buildRes = spawnSync(astroCmd, ['astro', 'build'], {
  stdio: 'inherit',
  env,
  shell: process.platform === 'win32',
});

if (buildRes.status !== 0) {
  process.exit(buildRes.status ?? 1);
}

const pfRes = spawnSync(astroCmd, ['pagefind', '--site', 'dist-prod'], {
  stdio: 'inherit',
  env,
  shell: process.platform === 'win32',
});

process.exit(pfRes.status ?? 0);
