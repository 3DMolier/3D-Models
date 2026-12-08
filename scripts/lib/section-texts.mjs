/*
 * section-texts.mjs - рукописные тексты разделов (категорий и подкатегорий), 13.11.2026.
 *
 * Задание основателя: уникальный текст 200-400 слов на каждую категорию и подкатегорию вместо одной шаблонной
 * фразы. Тексты лежат в данных под git - data/category-texts.json (правило «авторский текст в данных, не в
 * разметке»), страницу собирает генератор. Устройство страницы - по образцам 09.11.2026
 * (plans/2026-11-09-category-text-samples.md): первый абзац (lead) встаёт на место строки под заголовком,
 * остальные (body) - блоком «About ... 3D Models» под сеткой моделей, чтобы покупатель сначала видел модели.
 *
 * Изменчивых чисел в тексте нет: количество моделей подставляется при сборке из метки {count}
 * (правило репо - не хардкодить динамику). Продажи не упоминаются вовсе.
 *
 * Ключ: слаг категории («aircraft») или «категория/подкатегория» («aircraft/helicopters»).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const FILE = path.join(ROOT, 'data', 'category-texts.json');
let TEXTS = null;
const load = () => {
  if (TEXTS) return TEXTS;
  try { TEXTS = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { TEXTS = {}; }
  return TEXTS;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s, count) => String(s).replace(/\{count\}/g, Number(count || 0).toLocaleString('en-US'));

/** Текст раздела или null. */
export const sectionText = id => { const t = load()[id]; return t && t.lead ? t : null; };

/** Первый абзац (уже экранированный, с подставленным числом) или '' - тогда генератор оставляет прежнюю строку. */
export const sectionLead = (id, count) => { const t = sectionText(id); return t ? esc(fill(t.lead, count)) : ''; };

/*
 * Ссылки из раздела на тематические страницы /industries/<тема>/ с ручным отбором (08.12.2026).
 * Четыре новые темы (drones, maritime, industrial-equipment, synthetic-data) не стоят в меню шапки,
 * и из разделов на них никто не вёл. Ключ - id раздела, значение - [папка темы, подпись].
 */
const T = {
  drones: ['drones', 'Drones and UAVs'], maritime: ['maritime', 'Maritime'],
  industrial: ['industrial-equipment', 'Industrial equipment'], synthetic: ['synthetic-data', 'Synthetic data'],
  military: ['military-defense', 'Military and defense'], aerospace: ['aerospace', 'Aerospace'],
  simulation: ['simulation', 'Simulation'], medical: ['medical', 'Medical'], architecture: ['architecture', 'Architecture'],
};
const RELATED_TOPICS = {
  'aircraft': [T.drones, T.aerospace, T.military],
  'aircraft/drones': [T.drones],
  'ships': [T.maritime, T.military],
  'industrial-equipment': [T.industrial, T.synthetic],
  'tools': [T.industrial],
  'containers-storage': [T.industrial, T.maritime],
  'vehicles': [T.simulation, T.synthetic],
  'military-vehicles': [T.military, T.simulation],
  'weapons': [T.military],
  'space-scifi': [T.aerospace],
  'medical-3d-models': [T.medical],
  'architecture-landmarks': [T.architecture],
};
const relatedTopics = id => {
  const list = (RELATED_TOPICS[id] || []).filter(([dir]) => fs.existsSync(path.join(ROOT, 'industries', dir, 'index.html')));
  return list.length
    ? `<p class="cat-about-topics">Hand-picked selections: ${list.map(([dir, name]) => `<a href="/industries/${dir}/">${name}</a>`).join(', ')}.</p>`
    : '';
};

/** Блок под сеткой: заголовок и абзацы. '' - текста нет. */
export function sectionAbout(id, count) {
  const t = sectionText(id);
  if (!t || !(t.body || []).length) return '';
  return `<section class="page-section cat-about"><div class="max-w-7xl mx-auto">`
    + `<h2 class="section-h2 cat-about-h2">${esc(t.h2)}</h2>`
    + `<div class="cat-about-text">${t.body.map(p => `<p>${esc(fill(p, count))}</p>`).join('')}${relatedTopics(id)}</div>`
    + `</div></section>`;
}

/* Оформление блока: страницы разделов несут свой <style>, styles.min.css не трогаем. */
export const SECTION_TEXT_CSS = '.cat-about{padding-top:8px}.cat-about-h2{margin-bottom:16px}'
  + '.cat-about-text{max-width:760px}.cat-about-text p{margin:0 0 16px;line-height:1.7;font-size:16px;opacity:.88}';
