import { buildCompBank } from './compData';
import { buildEngBank } from './engData';
import { buildGkBank } from './gkData';
import { type RawQuestionDraft, normKey } from './helpers';
import { buildJkBank } from './jkData';
import { buildNumReasoningBank } from './numReasoningEngine';
import { type AuditReport, type Question, type TestPaper, type Tier, TIER_META } from './types';

function toQuestion(
  raw: RawQuestionDraft,
  tier: Tier,
  testNum: number,
  qIndex: number
): Question {
  return {
    id: `${tier}-${testNum}-${qIndex}`,
    tier,
    testNum,
    qIndex,
    sec: raw.sec,
    sub: raw.sub,
    qType: raw.qType,
    stem: raw.stem,
    opts: raw.opts,
    ans: raw.ans,
    exp: raw.exp,
  };
}

let cachedPapers: TestPaper[] | null = null;

export function buildAllPapers(): TestPaper[] {
  if (cachedPapers) return cachedPapers;

  const gk = buildGkBank();
  const jk = buildJkBank();
  const num = buildNumReasoningBank();
  const eng = buildEngBank();
  const comp = buildCompBank();

  const papers: TestPaper[] = [];
  const tiers: Tier[] = ['easy', 'medium', 'hard'];

  for (const tier of tiers) {
    for (let t = 0; t < 10; t++) {
      const testNum = t + 1;
      let gkSlice: RawQuestionDraft[] = [];
      let jkSlice: RawQuestionDraft[] = [];
      let engSlice: RawQuestionDraft[] = [];
      let compSlice: RawQuestionDraft[] = [];

      if (tier === 'easy') {
        gkSlice = [
          ...gk.direct.slice(t * 22, t * 22 + 22),
          ...gk.match.slice(t * 3, t * 3 + 3),
        ];
        jkSlice = [
          ...jk.direct.slice(t * 22, t * 22 + 22),
          ...jk.match.slice(t * 3, t * 3 + 3),
        ];
        engSlice = eng.easy.slice(t * 15, t * 15 + 15);
        compSlice = [
          ...comp.easy.slice(t * 8, t * 8 + 8),
          ...comp.easy.slice(80 + t * 2, 80 + t * 2 + 2),
        ];
      } else if (tier === 'medium') {
        gkSlice = [
          ...gk.direct.slice(220 + t * 14, 220 + t * 14 + 14),
          ...gk.match.slice(30 + t * 5, 30 + t * 5 + 5),
          ...gk.stmtMed.slice(t * 6, t * 6 + 6),
        ];
        jkSlice = [
          ...jk.direct.slice(220 + t * 14, 220 + t * 14 + 14),
          ...jk.match.slice(30 + t * 5, 30 + t * 5 + 5),
          ...jk.stmtMed.slice(t * 6, t * 6 + 6),
        ];
        engSlice = eng.medium.slice(t * 15, t * 15 + 15);
        compSlice = [
          ...comp.medium.slice(t * 5, t * 5 + 5),
          ...comp.medium.slice(50 + t * 3, 50 + t * 3 + 3),
          ...comp.medium.slice(80 + t * 2, 80 + t * 2 + 2),
        ];
      } else {
        gkSlice = [
          ...gk.match.slice(80 + t * 4, 80 + t * 4 + 4),
          ...gk.stmtHard.slice(t * 12, t * 12 + 12),
          ...gk.excHard.slice(t * 7, t * 7 + 7),
          ...gk.chronoHard.slice(t * 2, t * 2 + 2),
        ];
        jkSlice = [
          ...jk.match.slice(80 + t * 4, 80 + t * 4 + 4),
          ...jk.stmtHard.slice(t * 12, t * 12 + 12),
          ...jk.excHard.slice(t * 7, t * 7 + 7),
          ...jk.chronoHard.slice(t * 2, t * 2 + 2),
        ];
        // Hard English: 3 Matching (0..29) + 6 Statement M-mode (30..89) + 6 Exception E-mode (90..149)
        engSlice = [
          ...eng.hard.slice(t * 3, t * 3 + 3),
          ...eng.hard.slice(30 + t * 6, 30 + t * 6 + 6),
          ...eng.hard.slice(90 + t * 6, 90 + t * 6 + 6),
        ];
        compSlice = [
          ...comp.hard.slice(t * 2, t * 2 + 2),
          ...comp.hard.slice(20 + t * 5, 20 + t * 5 + 5),
          ...comp.hard.slice(70 + t * 3, 70 + t * 3 + 3),
        ];
      }

      const numSlice = num[tier][t];
      const combined = [...gkSlice, ...jkSlice, ...numSlice, ...engSlice, ...compSlice];
      const questions = combined.map((raw, idx) => toQuestion(raw, tier, testNum, idx));

      papers.push({
        id: `${tier}-${testNum}`,
        tier,
        testNum,
        title: `${TIER_META[tier].label} · Mock Test ${String(testNum).padStart(2, '0')}`,
        questions,
      });
    }
  }

  cachedPapers = papers;
  return papers;
}

export function auditQuestionBank(papers: TestPaper[]): AuditReport {
  const errors: string[] = [];
  const seenStems = new Map<string, string>();
  let totalQuestions = 0;

  if (papers.length !== 30) {
    errors.push(`Expected 30 test papers, got ${papers.length}`);
  }

  for (const paper of papers) {
    if (paper.questions.length !== 100) {
      errors.push(`${paper.id}: Expected 100 questions, got ${paper.questions.length}`);
    }
    const counts = { gk: 0, jk: 0, num: 0, eng: 0, comp: 0 };
    for (const q of paper.questions) {
      totalQuestions++;
      counts[q.sec]++;

      const k = normKey(q.stem);
      const prev = seenStems.get(k);
      if (prev) {
        errors.push(`Duplicate stem in ${q.id} (first seen in ${prev}): ${k.slice(0, 80)}`);
      } else {
        seenStems.set(k, q.id);
      }

      if (q.opts.length !== 4) {
        errors.push(`${q.id}: Expected 4 options, got ${q.opts.length}`);
      } else {
        const optSet = new Set(q.opts.map(normKey));
        if (optSet.size !== 4) {
          errors.push(`${q.id}: Duplicate options detected (${q.opts.join(' | ')})`);
        }
      }

      if (q.ans < 0 || q.ans > 3) {
        errors.push(`${q.id}: Invalid answer index ${q.ans}`);
      }
    }

    if (
      counts.gk !== 25 ||
      counts.jk !== 25 ||
      counts.num !== 25 ||
      counts.eng !== 15 ||
      counts.comp !== 10
    ) {
      errors.push(
        `${paper.id}: Bad section split (${counts.gk}/${counts.jk}/${counts.num}/${counts.eng}/${counts.comp})`
      );
    }
  }

  return {
    totalTests: papers.length,
    totalQuestions,
    uniqueStems: seenStems.size,
    passed: errors.length === 0 && totalQuestions === 3000 && seenStems.size === 3000,
    errors,
  };
}

export function generateStandaloneOfflineHtml(papers: TestPaper[]): string {
  const safeJson = JSON.stringify(papers).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
<title>JKSSB Constable CBT — Offline Portable Edition (3,000 MCQs)</title>
<style>
  :root{--paper:#faf8f3;--surface:#ffffff;--surface2:#f2efe6;--ink:#14181f;--muted:#525866;--border:#ded8ca;--navy:#1b365d;--crimson:#8c1d24;--emerald:#155e42;--amber:#945611;}
  *{box-sizing:border-box}
  body{margin:0;background:var(--paper);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.5}
  .wrap{max-width:1120px;margin:0 auto;padding:16px}
  header{background:#fff;border-bottom:2px solid var(--navy);padding:12px 16px;position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
  .brand{font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:18px;color:var(--navy)}
  .sub{font-size:12px;color:var(--muted)}
  .btn{border:1px solid var(--border);background:#fff;color:var(--ink);padding:9px 14px;border-radius:6px;font-weight:600;font-size:14px;cursor:pointer;min-height:42px}
  .btn-primary{background:var(--navy);border-color:var(--navy);color:#fff}
  .btn-emerald{background:var(--emerald);border-color:var(--emerald);color:#fff}
  .btn-danger{background:var(--crimson);border-color:var(--crimson);color:#fff}
  .tabs{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
  .tab{padding:8px 14px;border:1px solid var(--border);background:var(--surface2);border-radius:6px;cursor:pointer;font-weight:600;font-size:13px}
  .tab.active{background:var(--navy);color:#fff;border-color:var(--navy)}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
  .card{background:#fff;border:1px solid var(--border);border-radius:8px;padding:14px;display:flex;flex-direction:column;gap:8px}
  .cbt{display:grid;grid-template-columns:1fr 300px;gap:16px;align-items:start}
  @media(max-width:860px){.cbt{grid-template-columns:1fr}}
  .panel{background:#fff;border:1px solid var(--border);border-radius:8px;padding:16px}
  .opt{width:100%;text-align:left;padding:12px 14px;margin-top:8px;border:1px solid var(--border);border-radius:6px;background:#fff;cursor:pointer;font-size:15px;display:flex;gap:10px;align-items:flex-start}
  .opt.sel{border-color:var(--navy);background:#eef3fa;font-weight:600}
  .opt.ok{border-color:var(--emerald);background:#e7f5ee}
  .opt.bad{border-color:var(--crimson);background:#fcebec}
  .omr{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}
  .omr button{height:34px;border:1px solid var(--border);border-radius:4px;background:#fff;font-size:12px;font-weight:700;cursor:pointer}
  .omr button.cur{outline:2px solid var(--navy)}
  .omr button.ans{background:var(--emerald);color:#fff;border-color:var(--emerald)}
  .omr button.mrk{background:var(--amber);color:#fff;border-color:var(--amber)}
  .stmt-list{margin:10px 0;padding-left:20px}
  .stmt-list li{margin:5px 0}
  .match-tbl{width:100%;border-collapse:collapse;margin:10px 0;font-size:14px}
  .match-tbl th,.match-tbl td{border:1px solid var(--border);padding:7px 9px;text-align:left}
  .match-tbl th{background:var(--surface2)}
  .mono{font-variant-numeric:tabular-nums;font-family:ui-monospace,Consolas,monospace}
</style>
</head>
<body>
<header>
  <div>
    <div class="brand">JKSSB Constable CBT — Offline Portable</div>
    <div class="sub">30 Full-Length Tests · 3,000 Unique MCQs · LocalStorage Auto-Save</div>
  </div>
  <div id="hdr-right"></div>
</header>
<div class="wrap" id="app"></div>
<script>
(function(){
  const PAPERS = ${safeJson};
  const STORE_KEY = 'jkssb_constable_standalone_v1';
  const SECS = [
    {id:'gk',name:'GK & CA',start:0,count:25},
    {id:'jk',name:'J&K GK',start:25,count:25},
    {id:'num',name:'Num & Reas',start:50,count:25},
    {id:'eng',name:'English',start:75,count:15},
    {id:'comp',name:'Computers',start:90,count:10}
  ];
  let store = { attempts: [], bookmarks: [], active: null };
  try { const raw = localStorage.getItem(STORE_KEY); if(raw) store = Object.assign(store, JSON.parse(raw)); } catch(e){}
  function save(){ try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch(e){} }

  let view = store.active ? 'exam' : 'home';
  let curTier = 'easy';
  let curAttempt = null;
  let reviewIdx = 0;
  let timerId = null;

  function fmtTime(s){
    const m = Math.floor(s/60), r = s%60;
    return String(m).padStart(2,'0') + ':' + String(r).padStart(2,'0');
  }

  function startTest(id, neg){
    const p = PAPERS.find(x => x.id === id);
    if(!p) return;
    store.active = { id: p.id, tier: p.tier, testNum: p.testNum, neg: !!neg, rem: 7200, cur: 0, ans: {}, mrk: {} };
    save();
    view = 'exam';
    render();
  }

  function submitExam(){
    const s = store.active;
    if(!s) return;
    const p = PAPERS.find(x => x.id === s.id);
    let c=0, w=0, sk=0;
    p.questions.forEach((q, i) => {
      const a = s.ans[i];
      if(a === undefined) sk++;
      else if(a === q.ans) c++;
      else w++;
    });
    const negLost = s.neg ? w * 0.25 : 0;
    const net = Number((c - negLost).toFixed(2));
    const rec = { id: 'att-' + Date.now(), testId: p.id, title: p.title, date: Date.now(), net, c, w, sk, neg: s.neg, ans: s.ans };
    store.attempts.unshift(rec);
    store.active = null;
    save();
    if(timerId){ clearInterval(timerId); timerId = null; }
    curAttempt = rec;
    reviewIdx = 0;
    view = 'result';
    render();
  }

  function render(){
    const root = document.getElementById('app');
    const hdr = document.getElementById('hdr-right');
    if(timerId){ clearInterval(timerId); timerId = null; }

    if(view === 'home'){
      hdr.innerHTML = '<span class="sub">Saved Attempts: <strong>' + store.attempts.length + '</strong></span>';
      const resumeHtml = store.active ? '<div class="panel" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><div><strong>Paused Exam:</strong> ' + store.active.id.toUpperCase() + ' (' + fmtTime(store.active.rem) + ' left)</div><button class="btn btn-primary" onclick="window._resume()">Resume Test</button></div>' : '';
      const tierTabs = ['easy','medium','hard'].map(t => '<button class="tab ' + (curTier===t?'active':'') + '" onclick="window._tier(\''+t+'\')">' + t.toUpperCase() + ' TIER (10 Tests)</button>').join('');
      const cards = PAPERS.filter(p => p.tier === curTier).map(p => {
        const best = store.attempts.filter(a => a.testId === p.id).sort((a,b) => b.net - a.net)[0];
        return '<div class="card"><div style="font-weight:700;color:var(--navy)">' + p.title + '</div><div class="sub">100 MCQs · 120 Mins · +1 / -0.25</div>' + (best ? '<div class="sub">Best Score: <strong>' + best.net + '/100</strong></div>' : '') + '<div style="display:flex;gap:8px;margin-top:auto"><button class="btn btn-primary" style="flex:1" onclick="window._start(\''+p.id+'\', true)">Start (-0.25)</button><button class="btn" onclick="window._start(\''+p.id+'\', false)">No Neg</button></div></div>';
      }).join('');
      const hist = store.attempts.length ? '<h3 style="margin-top:22px">Recent Attempts</h3><div class="grid">' + store.attempts.slice(0,6).map((a,i) => '<div class="card"><div><strong>'+a.title+'</strong></div><div class="sub">Net: <strong>'+a.net+'</strong> · C:'+a.c+' W:'+a.w+' Sk:'+a.sk+'</div><button class="btn" onclick="window._openRes('+i+')">Review Solutions</button></div>').join('') + '</div>' : '';
      root.innerHTML = resumeHtml + '<div class="tabs">' + tierTabs + '</div><div class="grid">' + cards + '</div>' + hist;
      window._tier = t => { curTier = t; render(); };
      window._start = startTest;
      window._resume = () => { view = 'exam'; render(); };
      window._openRes = i => { curAttempt = store.attempts[i]; reviewIdx = 0; view = 'result'; render(); };
      return;
    }

    if(view === 'exam' && store.active){
      const s = store.active;
      const p = PAPERS.find(x => x.id === s.id);
      const q = p.questions[s.cur];
      hdr.innerHTML = '<span class="mono" id="clk" style="font-weight:700;font-size:17px;color:var(--navy)">' + fmtTime(s.rem) + '</span> <button class="btn btn-danger" onclick="window._sub()">Submit Test</button>';
      timerId = setInterval(() => {
        s.rem--;
        if(s.rem <= 0){ submitExam(); return; }
        save();
        const el = document.getElementById('clk');
        if(el) el.textContent = fmtTime(s.rem);
      }, 1000);
      const secTabs = SECS.map(sec => '<button class="tab ' + (q.sec===sec.id?'active':'') + '" onclick="window._jump('+sec.start+')">' + sec.name + '</button>').join('');
      const opts = q.opts.map((o, i) => '<button class="opt ' + (s.ans[s.cur]===i?'sel':'') + '" onclick="window._ans('+i+')"><strong>' + 'ABCD'[i] + '.</strong><span>' + o + '</span></button>').join('');
      const omr = p.questions.map((_, i) => '<button class="' + (i===s.cur?'cur ':'') + (s.mrk[i]?'mrk':(s.ans[i]!==undefined?'ans':'')) + '" onclick="window._jump('+i+')">' + (i+1) + '</button>').join('');
      root.innerHTML = '<div class="tabs">' + secTabs + '</div><div class="cbt"><div class="panel"><div class="sub">Q'+(s.cur+1)+' of 100 · ' + q.sub + ' · ' + q.qType + '</div><div style="margin:10px 0;font-size:16px">' + q.stem + '</div>' + opts + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn" onclick="window._clr()">Clear</button><button class="btn" onclick="window._mrk()">Mark & Next</button><button class="btn" onclick="window._prev()">Prev</button><button class="btn btn-emerald" onclick="window._nxt()">Save & Next</button></div></div><div class="panel"><div style="font-weight:700">Question Palette (100)</div><div class="omr">' + omr + '</div></div></div>';
      window._jump = i => { s.cur = i; save(); render(); };
      window._ans = i => { s.ans[s.cur] = i; save(); render(); };
      window._clr = () => { delete s.ans[s.cur]; save(); render(); };
      window._mrk = () => { s.mrk[s.cur] = true; s.cur = (s.cur+1)%100; save(); render(); };
      window._prev = () => { s.cur = (s.cur+99)%100; save(); render(); };
      window._nxt = () => { s.cur = (s.cur+1)%100; save(); render(); };
      window._sub = submitExam;
      return;
    }

    if(view === 'result' && curAttempt){
      const p = PAPERS.find(x => x.id === curAttempt.testId);
      const q = p.questions[reviewIdx];
      const chosen = curAttempt.ans[reviewIdx];
      hdr.innerHTML = '<button class="btn" onclick="window._home()">Back to Portal</button>';
      const opts = q.opts.map((o, i) => '<div class="opt ' + (i===q.ans?'ok':(i===chosen && chosen!==q.ans?'bad':'')) + '"><strong>'+'ABCD'[i]+'.</strong><span>'+o+'</span></div>').join('');
      const nav = p.questions.map((_, i) => '<button class="'+(i===reviewIdx?'cur ':'')+(curAttempt.ans[i]===undefined?'':(curAttempt.ans[i]===p.questions[i].ans?'ans':'mrk'))+'" onclick="window._rev('+i+')">'+(i+1)+'</button>').join('');
      root.innerHTML = '<div class="panel" style="margin-bottom:14px"><h2 style="margin:0 0 6px 0">' + curAttempt.title + '</h2><div>Net Score: <strong>' + curAttempt.net + ' / 100</strong> · Correct: ' + curAttempt.c + ' · Wrong: ' + curAttempt.w + ' · Skipped: ' + curAttempt.sk + '</div></div><div class="cbt"><div class="panel"><div class="sub">Review Q'+(reviewIdx+1)+' · '+q.sub+'</div><div style="margin:10px 0">'+q.stem+'</div>'+opts+'<div style="margin-top:12px;padding:12px;background:var(--surface2);border-radius:6px;font-size:14px">'+q.exp+'</div></div><div class="panel"><div style="font-weight:700">Solution Navigator</div><div class="omr">'+nav+'</div></div></div>';
      window._rev = i => { reviewIdx = i; render(); };
      window._home = () => { view = 'home'; render(); };
    }
  }
  render();
})();
</script>
</body>
</html>`;
}
