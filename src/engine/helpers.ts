import type { QuestionType, SectionId } from './types';

export interface RawQuestionDraft {
  sec: SectionId;
  sub: string;
  qType: QuestionType;
  stem: string;
  opts: string[];
  ans: number;
  exp: string;
}

export function mulberry32(a: number): () => number {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleDet<T>(arr: readonly T[], seed: number): T[] {
  const a = arr.slice();
  const rnd = mulberry32(seed >>> 0);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function normKey(s: string): string {
  return String(s)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function esc(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildSameCatOptions(
  correct: string,
  pool: readonly string[],
  seed: number
): { opts: string[]; ans: number } {
  const uniq: string[] = [];
  const seen = new Set<string>([normKey(correct)]);
  const sh = shuffleDet(pool, seed);
  for (const item of sh) {
    const k = normKey(item);
    if (!seen.has(k)) {
      seen.add(k);
      uniq.push(item);
      if (uniq.length === 3) break;
    }
  }
  if (uniq.length < 3) {
    throw new Error(`Insufficient category pool (${pool.length}) for answer: ${correct}`);
  }
  const opts = shuffleDet([correct, ...uniq], seed + 7919);
  return { opts, ans: opts.indexOf(correct) };
}

export interface DirectBlockConfig {
  sec: SectionId;
  sub: string;
  catLabel: string;
  stemTpl: string;
  qType?: QuestionType;
  pool?: string[];
  rows: string; // "entity|answer|explanationNote"
}

export function parseDirectBlocks(blocks: DirectBlockConfig[], seedOffset = 1): RawQuestionDraft[] {
  const out: RawQuestionDraft[] = [];
  blocks.forEach((b, bi) => {
    const lines = b.rows
      .trim()
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const allAns = b.pool ? b.pool : lines.map((l) => l.split('|')[1].trim());
    lines.forEach((line, li) => {
      const parts = line.split('|').map((x) => x.trim());
      const [entity, ans, note] = parts;
      const seed = (bi + seedOffset) * 1009 + (li + 1) * 97;
      const { opts, ans: ansIdx } = buildSameCatOptions(ans, allAns, seed);
      const stem = b.stemTpl.replace(/\{E\}/g, entity);
      const exp = `<strong>Correct Answer: ${esc(ans)}.</strong> ${esc(note)} All four choices belong to the same domain (${esc(b.catLabel)}).`;
      out.push({
        sec: b.sec,
        sub: b.sub,
        qType: b.qType ?? 'Direct',
        stem,
        opts,
        ans: ansIdx,
        exp,
      });
    });
  });
  return out;
}

export function parseMatchBlock(
  sec: SectionId,
  raw: string,
  seedBase: number
): RawQuestionDraft[] {
  const lines = raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line, idx) => {
    const parts = line.split('|').map((x) => x.trim());
    const [sub, title, p1, p2, p3, p4, note] = parts;
    const pairs = [p1, p2, p3, p4].map((p) => {
      const i = p.indexOf(':');
      return [p.slice(0, i).trim(), p.slice(i + 1).trim()] as [string, string];
    });
    const seed = seedBase + idx * 131;
    const rightShuffled = shuffleDet(
      pairs.map((x) => x[1]),
      seed
    );
    const codeTrue = pairs
      .map((p, i) => `${'ABCD'[i]}-${rightShuffled.indexOf(p[1]) + 1}`)
      .join(', ');
    const perms = [
      [1, 0, 3, 2],
      [2, 3, 0, 1],
      [3, 2, 1, 0],
      [1, 2, 3, 0],
      [0, 2, 1, 3],
      [2, 1, 0, 3],
    ];
    const dist: string[] = [];
    const seen = new Set<string>([codeTrue]);
    for (const pm of shuffleDet(perms, seed + 17)) {
      const c = pm
        .map((pIdx, i) => `${'ABCD'[i]}-${rightShuffled.indexOf(pairs[pIdx][1]) + 1}`)
        .join(', ');
      if (!seen.has(c)) {
        seen.add(c);
        dist.push(c);
        if (dist.length === 3) break;
      }
    }
    const opts = shuffleDet([codeTrue, ...dist], seed + 53);
    const rowsHtml = pairs
      .map(
        (p, i) =>
          `<tr><td><strong>${'ABCD'[i]}.</strong> ${esc(p[0])}</td><td><strong>${i + 1}.</strong> ${esc(rightShuffled[i])}</td></tr>`
      )
      .join('');
    const stem = `${esc(title)}<table class="match-tbl"><thead><tr><th>List-I</th><th>List-II</th></tr></thead><tbody>${rowsHtml}</tbody></table><div>Select the correct matching code:</div>`;
    const expPairs = pairs.map((p) => `${p[0]} → ${p[1]}`).join('; ');
    const exp = `<strong>Correct Match (${esc(codeTrue)}):</strong> ${esc(expPairs)}.${note ? ' ' + esc(note) : ''}`;
    return {
      sec,
      sub,
      qType: 'Matching',
      stem,
      opts,
      ans: opts.indexOf(codeTrue),
      exp,
    };
  });
}

export function parseBundleBlock(
  sec: SectionId,
  raw: string,
  seedBase: number
): RawQuestionDraft[] {
  const lines = raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line, idx) => {
    const parts = line.split('|').map((x) => x.trim());
    const [sub, mode, topic, s1, s2, s3, s4] = parts;
    const seed = seedBase + idx * 173;
    if (mode === 'E') {
      const stmts = [s1, s2, s3, s4].map((s) => ({
        ok: s.startsWith('T:'),
        txt: s.slice(2).trim(),
      }));
      const falseItem = stmts.find((x) => !x.ok);
      if (!falseItem) throw new Error(`Missing F: statement in Exception bundle: ${topic}`);
      const sh = shuffleDet(stmts, seed);
      const opts = sh.map((x) => x.txt);
      const ans = sh.indexOf(falseItem);
      const stem = `With reference to <strong>${esc(topic)}</strong>, which one of the following statements is <strong>NOT correct</strong>?`;
      const exp = `<strong>Incorrect Statement:</strong> "${esc(falseItem.txt)}" is factually false. The remaining three statements accurately describe ${esc(topic)}.`;
      return { sec, sub, qType: 'Exception', stem, opts, ans, exp };
    }

    const stmts = [s1, s2, s3].map((s) => ({
      ok: s.startsWith('T:'),
      txt: s.slice(2).trim(),
    }));
    const trueNums = stmts.map((x, i) => (x.ok ? i + 1 : null)).filter(Boolean) as number[];
    const listHtml = `<ol class="stmt-list">${stmts
      .map(
        (x, i) =>
          `<li><strong>Statement ${['I', 'II', 'III'][i]}:</strong> ${esc(x.txt)}</li>`
      )
      .join('')}</ol>`;
    const expDetails =
      stmts
        .map(
          (x, i) =>
            `Statement ${['I', 'II', 'III'][i]} is <strong>${x.ok ? 'correct' : 'incorrect'}</strong>`
        )
        .join('; ') + (s4 ? '. ' + esc(s4) : '.');

    if (mode === 'M') {
      const opts = ['Only one', 'Only two', 'All three', 'None'];
      const cnt = trueNums.length;
      const ans = cnt === 1 ? 0 : cnt === 2 ? 1 : cnt === 3 ? 2 : 3;
      const stem = `Consider the following statements regarding <strong>${esc(topic)}</strong>:${listHtml}How many of the statements given above are <strong>correct</strong>?`;
      return {
        sec,
        sub,
        qType: 'Statement-Based',
        stem,
        opts,
        ans,
        exp: `<strong>${opts[ans]}</strong> statement(s) correct. ${expDetails}`,
      };
    }

    const codeMap: Record<string, string> = {
      '1': '1 only',
      '2': '2 only',
      '3': '3 only',
      '1,2': '1 and 2 only',
      '2,3': '2 and 3 only',
      '1,3': '1 and 3 only',
      '1,2,3': '1, 2 and 3',
      '': 'None of the above',
    };
    const trueCode = codeMap[trueNums.join(',')] ?? '1 and 2 only';
    const pool = ['1 only', '2 only', '1 and 2 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'];
    const { opts, ans } = buildSameCatOptions(trueCode, pool, seed);
    const stem = `Consider the following statements regarding <strong>${esc(topic)}</strong>:${listHtml}Which of the statements given above is/are <strong>correct</strong>?`;
    return {
      sec,
      sub,
      qType: 'Statement-Based',
      stem,
      opts,
      ans,
      exp: `<strong>Correct: ${esc(trueCode)}.</strong> ${expDetails}`,
    };
  });
}

export function parseChronoBlock(
  sec: SectionId,
  raw: string,
  seedBase: number
): RawQuestionDraft[] {
  const lines = raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line, idx) => {
    const [sub, title, e1, e2, e3, e4, note] = line.split('|').map((x) => x.trim());
    const evs = [e1, e2, e3, e4];
    const seed = seedBase + idx * 199;
    const sh = shuffleDet(evs, seed);
    const trueOrder = evs.map((e) => sh.indexOf(e) + 1).join(' - ');
    const perms = [
      [0, 1, 3, 2],
      [0, 2, 1, 3],
      [1, 0, 2, 3],
      [1, 2, 0, 3],
      [2, 0, 1, 3],
      [3, 1, 2, 0],
    ];
    const dist: string[] = [];
    const seen = new Set<string>([trueOrder]);
    for (const p of shuffleDet(perms, seed + 11)) {
      const ord = p.map((i) => sh.indexOf(evs[i]) + 1).join(' - ');
      if (!seen.has(ord)) {
        seen.add(ord);
        dist.push(ord);
        if (dist.length === 3) break;
      }
    }
    const opts = shuffleDet([trueOrder, ...dist], seed + 37);
    const listHtml = `<ol class="stmt-list">${sh
      .map((e, i) => `<li><strong>${i + 1}.</strong> ${esc(e)}</li>`)
      .join('')}</ol>`;
    const stem = `${esc(title)}${listHtml}Select the correct <strong>chronological order</strong> (earliest to latest):`;
    const exp = `<strong>Correct Sequence (${esc(trueOrder)}):</strong> ${evs.map(esc).join(' → ')}. ${esc(note)}`;
    return {
      sec,
      sub,
      qType: 'Chronology',
      stem,
      opts,
      ans: opts.indexOf(trueOrder),
      exp,
    };
  });
}
