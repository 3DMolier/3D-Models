/*
 * ts-licence.mjs - лицензия модели ПО ДАННЫМ TURBOSQUID, а не по догадке.
 *
 * До 02.12.2026 лицензию угадывали по марке в названии (brands.mjs): есть марка -
 * Editorial Uses Only, нет - Royalty Free. Сверка с TurboSquid показала: у студии
 * на TurboSquid Editorial около 39% моделей (TurboSquid ставит её и за дизайн,
 * технику, внешность, а не только за логотип), а сайт помечал так ~14%. Карточки
 * обещали покупателю Royalty Free там, где его нет.
 *
 * Источник - data/ts-licence.json: номера всех моделей студии, которые TurboSquid
 * отдаёт в поиске с фильтром «Non-editorial» (exclude_editoriallicense=1), и общее
 * число моделей. Номер есть в списке - Royalty Free, нет - Editorial. Файла нет -
 * старое правило по марке (fallback), чтобы сборка не падала.
 *
 * Обновление: сбор страниц поиска TurboSquid во вкладке Chrome основателя (см.
 * plans/2026-11-30-site-indexing-recovery.md). Новые модели, вышедшие после сбора,
 * получают правило по марке, пока сбор не повторят: для них inList() = null.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './paths.mjs';

let data = null;
try { data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'ts-licence.json'), 'utf8')); } catch { data = null; }
const RF = data ? new Set((data.rf_ids || []).map(String)) : null;
const MAX_ID = data ? Number(data.max_id || 0) : 0;

/* true - Editorial, false - Royalty Free, null - фактов нет (модель новее сбора или файла нет). */
export function editorialById(id) {
  if (!RF || id === undefined || id === null || id === '') return null;
  const s = String(id).replace(/\D/g, '');
  if (!s) return null;
  if (RF.has(s)) return false;
  if (MAX_ID && Number(s) > MAX_ID) return null;   // вышла после сбора - фактов нет
  return true;
}

/* Итог: факт TurboSquid, иначе правило по марке. */
export const isEditorial = (id, brandFallback) => {
  const e = editorialById(id);
  return e === null ? !!brandFallback : e;
};

export const LICENCE_RF = 'Royalty Free (TurboSquid)';
export const LICENCE_ED = 'Editorial Uses Only (TurboSquid)';
export const licenceOf = (id, brandFallback) => (isEditorial(id, brandFallback) ? LICENCE_ED : LICENCE_RF);
export const hasTsLicence = () => !!RF;
