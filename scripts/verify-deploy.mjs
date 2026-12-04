/*
 * verify-deploy.mjs - убедиться, что отправленный коммит реально выложен GitHub Pages.
 *
 * ЗАЧЕМ. Шаг «Deploy to GitHub Pages» у GitHub ограничен ~10 минутами. Сайт из ~100 тыс. файлов выкладывается
 * 70-470 с и иногда зависает до лимита: за 30.11-04.12.2026 так упали 3 выкладки из 17 (df17a97, a286378,
 * 6725ac2), одна из них - ежедневная автоматическая. Push при этом проходит успешно, и сайт молча остаётся
 * вчерашним. Повторная выкладка того же содержимого проходит - поэтому лечение: пустой коммит.
 *
 * ЧТО ДЕЛАЕТ. Ждёт завершения запуска «pages build and deployment» для коммита HEAD (публичный API GitHub,
 * без токена). success - выход 0. failure - с флагом --retry делает пустой коммит, push и ждёт снова
 * (не больше MAX_RETRY раз). Без --retry только сообщает.
 *
 * Запуск:  node scripts/verify-deploy.mjs            проверить HEAD
 *          node scripts/verify-deploy.mjs --retry    проверить и при сбое перезапустить выкладку
 */
import { execFileSync } from 'node:child_process';
import { ROOT } from './lib/paths.mjs';

const REPO = '3DMolier/3D-Models';
const RETRY = process.argv.includes('--retry');
const MAX_RETRY = 2;
const POLL_MS = 30000;
const MAX_WAIT_MS = 16 * 60 * 1000;      // лимит GitHub ~10 мин + сборка ~3 мин + запас
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'http.postBuffer', GIT_CONFIG_VALUE_0: '524288000' } });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const say = s => console.log(s);

async function runFor(sha) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/actions/runs?head_sha=${sha}&per_page=20`, { headers: { 'User-Agent': 'verify-deploy', Accept: 'application/vnd.github+json' } });
  if (!r.ok) return { err: 'API ' + r.status };
  const runs = ((await r.json()).workflow_runs || []).filter(x => /^pages build/i.test(x.name));
  return runs[0] ? { status: runs[0].status, conclusion: runs[0].conclusion } : {};
}

async function waitFor(sha) {
  const t0 = Date.now();
  while (Date.now() - t0 < MAX_WAIT_MS) {
    const x = await runFor(sha);
    if (x.status === 'completed') return x.conclusion;
    await sleep(POLL_MS);
  }
  return 'timeout';
}

let sha = git('rev-parse', 'HEAD').trim();
for (let attempt = 0; ; attempt++) {
  say(`выкладка ${sha.slice(0, 8)}: жду...`);
  const res = await waitFor(sha);
  if (res === 'success') { say(`ВЫКЛАДКА ПРОШЛА: ${sha.slice(0, 8)}` + (attempt ? ` (с попытки ${attempt + 1})` : '')); process.exit(0); }
  // cancelled = GitHub отменил запуск, потому что пришёл более новый коммит: это не сбой.
  if (res === 'cancelled') { say(`выкладка ${sha.slice(0, 8)} отменена более новым коммитом - проверяйте его`); process.exit(0); }
  say(`ВЫКЛАДКА НЕ ПРОШЛА: ${sha.slice(0, 8)} -> ${res}`);
  if (!RETRY || attempt >= MAX_RETRY) process.exit(2);
  git('commit', '--allow-empty', '-m', `chore: retrigger GitHub Pages deploy (deploy of ${sha.slice(0, 8)} ${res})`);
  git('push', 'origin', 'HEAD:main');
  sha = git('rev-parse', 'HEAD').trim();
  say(`перезапуск пустым коммитом ${sha.slice(0, 8)}`);
}
