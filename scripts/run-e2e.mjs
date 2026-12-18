import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const isCoverage = process.argv.includes('--coverage');
const SERVER_URL = 'http://127.0.0.1:5173';
const isWindows = process.platform === 'win32';

const cleanEnv = { ...process.env };
delete cleanEnv.ELECTRON_RUN_AS_NODE;

if (isCoverage) {
  cleanEnv.CYPRESS_COVERAGE = 'true';
  fs.rmSync(path.resolve('.nyc_output'), { recursive: true, force: true });
  fs.rmSync(path.resolve('coverage-e2e'), { recursive: true, force: true });
}

function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode && res.statusCode < 500) {
          resolve();
        } else if (Date.now() - start >= timeoutMs) {
          reject(new Error(`Timeout esperando ${url}`));
        } else {
          setTimeout(check, 500);
        }
      });

      req.on('error', () => {
        if (Date.now() - start >= timeoutMs) {
          reject(new Error(`Timeout esperando ${url}`));
        } else {
          setTimeout(check, 500);
        }
      });
    };
    check();
  });
}

function stopServer(server) {
  if (!server || !server.pid) return;
  if (isWindows) {
    spawnSync('taskkill', ['/PID', String(server.pid), '/T', '/F'], {
      stdio: 'ignore',
    });
  } else {
    server.kill('SIGTERM');
  }
}

async function main() {
  const devScript = isCoverage ? 'dev:coverage' : 'dev';
  const server = spawn('npm', ['run', devScript], {
    env: cleanEnv,
    stdio: 'inherit',
    shell: isWindows,
  });

  let exitCode = 1;
  try {
    await waitForServer(SERVER_URL);

    const cypressResult = spawnSync('npx', ['cypress', 'run'], {
      env: cleanEnv,
      stdio: 'inherit',
      shell: isWindows,
    });
    exitCode = cypressResult.status ?? 1;
  } finally {
    stopServer(server);
  }

  if (exitCode === 0 && isCoverage) {
    const reportResult = spawnSync(
      'npx',
      ['nyc', 'report', '--reporter=text', '--reporter=html'],
      {
        env: cleanEnv,
        stdio: 'inherit',
        shell: isWindows,
      }
    );
    if (reportResult.status !== 0) {
      process.exit(reportResult.status ?? 1);
    }

    const checkResult = spawnSync('npx', ['nyc', 'check-coverage'], {
      env: cleanEnv,
      stdio: 'inherit',
      shell: isWindows,
    });
    exitCode = checkResult.status ?? 0;
  }

  process.exit(exitCode);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
