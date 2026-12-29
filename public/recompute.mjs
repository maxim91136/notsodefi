#!/usr/bin/env node
// Recalculates the ranges of NotSoDeFi model 2.0 from https://notsodefi.com/scores.json. Needs Node 18 or newer, no packages.
//   node recompute.mjs              reads the live file
//   node recompute.mjs scores.json  reads a saved copy
// Made from src/lib/model20 by scripts/make-recompute.mjs. Comments inside are German.

let roh;
/** Takes the field "calculation" of scores.json. */
export function load(calculation) { roh = calculation; }
// Modell 2.0 (Entwurf): Heute und Regeltreue. Portiert aus der geprueften Gegenrechnung (Fassung 6).

// Eingang des Rechners: nur was das Formular selbst liefert, alles andere gilt als unbekannt.
// Keine Lesarten (readings) aus den festen Netzen, sonst überstimmen sie die Eingabe.
const MAX = { A1: Infinity, A2: 100, A3: Infinity, A4: 100, A5: Infinity, B1: 10, B2: 10, B3: 10, B4: 10, B5: 10, B6: 10, C1: 100, C2: 100, C3: 100 };
const ENTFAELLT = ['B4', 'C3'];
const gueltig = (v, max) => Number.isFinite(v) && v >= 0 && v <= max;
// Eine Regel für Formular, Link und Rechnung. Nie kürzen: eine zu lange Adresse zählt nicht.
export const URL_MAX = 300;
export function webAdresse(url) {
  try {
    const u = new URL(url);
    return url.length <= URL_MAX && /^https?:\/\//i.test(url) && u.hostname.includes('.') && !/\s/.test(url);
  } catch {
    return false;
  }
}
function sauber(eigen) {
  const criteria = Object.entries(MAX).map(([id, max]) => {
    const c = eigen.criteria?.find((x) => x.id === id);
    if (c?.state === 'does-not-apply' && ENTFAELLT.includes(id)) return { id, state: 'does-not-apply', value: null };
    // B1 hat im Modell höchstens 9: höhere Eingaben zählen als 9, schon vor der Zufallsverschiebung.
    if (c?.state === 'value' && gueltig(c.value, max)) return { id, state: 'value', value: Math.min(c.value, roh.rules.judgementCap?.[id] ?? max) };
    return { id, state: 'unknown', value: null };
  });
  const url = String(eigen.alleinQuelle?.url ?? '').trim();
  const belegt = webAdresse(url);
  return {
    id: 'eigen',
    criteria,
    allein: eigen.allein === 'nein' && belegt ? 'nein' : 'unbekannt',
    ...(belegt && { alleinQuelle: { url } }),
    ...(gueltig(eigen.b5Recent, 10) && { b5Recent: eigen.b5Recent }),
  };
}

// R-D: je Netz eine Quelle dafuer, dass keine einzelne Stelle allein aendern oder anhalten kann.
const BW=n=>'https://app.blockworks.com/projects/'+n+'/disclosures';
export const ALLEIN={bitcoin:BW('bitcoin'),ethereum:'https://ethereum.org/ethereum-history-founder-and-ownership/',litecoin:BW('litecoin'),monero:BW('monero'),dogecoin:BW('dogecoin'),bitcoincash:'https://bitcoincash.org/en/faq/',kaspa:BW('kaspa'),etc:BW('ethereum-classic')};

// eigen: ein Projekt aus dem Rechner. Ohne Argument die acht festen Netze samt Datenkorrekturen.
// daten: deren Werte, auf der Seite mit den Messungen des Tages (lib/data/modell20-daten.ts).
export function rechne(eigen, daten = roh) {
const fest = eigen === undefined;
const DATA = JSON.parse(JSON.stringify(fest ? daten : { rules: roh.rules, projects: [sauber(eigen)] }));
const R = DATA.rules;

// Punkte je Kriterium: linear innerhalb der Stufe
function points(value, bands) {
  if (value === null || value === undefined) return null;
  for (const b of bands) {
    const below = b.below ?? Infinity;
    if (value >= b.from && value < below) {
      const [first, last] = b.points;
      return first + ((value - b.from) / (below - b.from)) * (last - first);
    }
  }
  const top = bands[bands.length - 1];
  return value >= (top.below ?? Infinity) ? top.points[1] : 0;
}
// mulberry32 mit festem Start, FNV-1a für einen eigenen Strom je Netz
function gen(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
// side: null = veröffentlichte Rechnung 1.3, sonst Name des Zufallsstroms in 2.0
function run(p, side, groups, weights, { variante = false, trace, origin: inherit = true, recentFix, pool = DATA.projects } = {}) {
  const byId = Object.fromEntries(p.criteria.map(c => [c.id, c]));
  const shared = gen(side ? R.seed ^ hash(side) : R.seed), streams = {};
  const own = k => (streams[k] ??= gen(R.seed ^ hash(p.id + '|' + k)));
  const pick = gen(R.seed ^ hash(p.id + 'variante'));
  const totals = new Float64Array(R.runs), between = (r, [l, h]) => l + (h - l) * r();
  const origin = inherit && p.origin && pool.find(x => x.id === p.origin.from);
  const atOrigin = []; if (origin) run(origin, side, groups, weights, { trace: atOrigin, pool });
  for (let n = 0; n < R.runs; n++) {
    const w = Object.fromEntries(Object.keys(groups).map(g => [g, between(shared, weights[g])]));
    const exp = R.criteria.map(() => between(shared, R.exponent));
    const drawn = shared() < R.recentShare, recent = recentFix ?? drawn;
    const read = Object.assign({}, ...(p.readings ?? []).map(s => s[Math.floor(own('set:' + Object.keys(s[0]).sort().join())() * s.length)]));
    trace?.push({ ...read });
    if (origin) for (const [c, f] of Object.entries(p.origin.share)) if (atOrigin[n][c] !== undefined && !byId[c]?.worst) read[c] = atOrigin[n][c] * f;
    const got = {}; let halted = false;
    const ohne = variante && p.id !== 'ethereum' && pick() < 0.5; // A1-Variante
    R.criteria.forEach((c, i) => {
      const e = byId[c.id]; let v = e?.value ?? null; const bounds = e?.bounds;
      if (v !== null || bounds) v = read[c.id] ?? v ?? bounds[Math.floor(own('bound:' + c.id)() * bounds.length)];
      if (R.judgements.includes(c.id) && v !== null && !e?.worst) {
        const move = (own('move:' + c.id)() * 2 - 1) * R.judgementShift;
        v = Math.min(R.judgementCap?.[c.id] ?? 10, Math.max(0, v + move));
      }
      if (c.id === 'B5' && recent && p.b5Recent !== undefined && v !== null) v = p.b5Recent;
      const pt = points(v, c.bands);
      if (pt === null) return;                    // unbekannt oder trifft nicht zu: zählt nicht
      if (!side && c.id === 'B5' && pt < 1) halted = true; // nur 1.3; in 2.0 kappt das Feld 'allein' (R-D)
      if (ohne && (c.id === 'A1' || c.id === 'A2')) return;
      const g = Object.keys(groups).find(k => groups[k].includes(c.id));
      if (g) (got[g] ??= []).push(10 * (pt / 10) ** exp[i]);
    });
    let t = 0, ws = 0;
    for (const g of Object.keys(groups)) if (got[g]) { t += w[g] * got[g].reduce((a, b) => a + b, 0) / got[g].length; ws += w[g]; }
    t = ws ? t / ws : 0;
    totals[n] = (halted || (side === 'heute' && (p.allein ?? 'unbekannt') !== 'nein')) ? Math.min(t, 1) : t;
  }
  const runs = totals.slice(); totals.sort();
  const at = q => Math.round(totals[Math.floor(q * (totals.length - 1))] * 10) / 10;
  return { low: at(R.percentiles[0]), high: at(R.percentiles[1]), runs };
}

const HEUTE={chain:['A1','A2','A3','A4','A5'],macht:['B1','B2','B3','C3']},W={chain:[.3,.5],macht:[.3,.5],x:[0,1]};
const G13={chain:['A1','A2','A3','A4','A5'],control:['B1','B2','B3','B4','B5','B6'],fairness:['C1','C2','C3']};
const WORST={A1:0,A2:100,A3:0,A4:100,A5:0,B1:0,B2:0,B3:0,B4:0,B5:0,B6:0,C1:100,C2:100,C3:100};
const BEST={A1:40,A2:0,A3:3,A4:0,A5:10000,B1:9,B2:10,B3:9,B4:10,B5:10,B6:10,C1:0,C2:0,C3:0};
const clone=x=>JSON.parse(JSON.stringify(x));
const f=r=>r.low.toFixed(1)+'-'+r.high.toFixed(1);
// Regel R-A: unbekannt = schlechtester Wert; Variante B: Grenzen
function apply(p,rule){const q=clone(p);for(const c of q.criteria){if(c.state!=='unknown')continue;c.state='value';c.worst=true;if(rule==='A'){c.value=WORST[c.id];delete c.bounds}else{c.value=null;c.bounds=[WORST[c.id],BEST[c.id]]}
 if(c.id==='B5')delete q.b5Recent; q.readings=(q.readings??[]).map(s=>s.map(r=>{const o={...r};delete o[c.id];return o}));}return q;}
const three=p=>({heute:run(p,'heute',HEUTE,W),start:run(p,'risiko',{x:['C1','C2']},W),regel:run(p,'risiko',{x:['B5','B6']},W),alt:run(p,null,G13,R.weights)});
const set=(p,id)=>{const q=clone(p);const c=q.criteria.find(c=>c.id===id);c.state='unknown';c.value=null;delete c.bounds;return q};
const RB={bitcoin:[2,91],litecoin:[1,96],ethereum:[1,79],monero:[1,92],dogecoin:[2,97],bitcoincash:[1,88],kaspa:[2,93]};
const rb=p=>{const q=clone(p);if(!RB[p.id])return q;q.readings??=[];let s=q.readings.find(s=>s[0].A1!==undefined);
 if(!s){const v=id=>q.criteria.find(c=>c.id===id).value;q.readings.push(s=[{A1:v('A1'),A2:v('A2')}]);}
 const w={A1:RB[p.id][0],A2:RB[p.id][1]};if(!s.some(r=>r.A1===w.A1&&r.A2===w.A2))s.push(w);return q};
const dna={dogecoin:['B4','C3'],kaspa:['C3']};
for(const p of DATA.projects)for(const c of p.criteria)if((dna[p.id]??[]).includes(c.id)){c.state='does-not-apply';c.value=null}
const F2=p=>apply(rb(p),'A');

// Datenkorrekturen D1-D6 (auf 'false' setzen, um ohne sie zu rechnen)
const KORREKTUREN = fest;
const P=id=>DATA.projects.find(p=>p.id===id);
const C=(id,cid,v)=>P(id).criteria.find(c=>c.id===cid).value=v;
const RD=(id,key,opts)=>{const p=P(id);const i=p.readings.findIndex(s=>s[0][key]!==undefined);if(i<0)p.readings.push(opts);else p.readings[i]=opts};
if (KORREKTUREN) {
  C('kaspa','B2',4.57); RD('kaspa','B2',[{B2:5},{B2:4.14}]);                    // D1
  RD('etc','B2',[{B2:4},{B2:2.13},{B2:2},{B2:2}]);                               // D2
  C('bitcoincash','B6',4.10);                                                    // D4
  RD('bitcoin','A1',[{A1:3,A2:82},{A1:2,A2:90}]);                                // D5
  RD('dogecoin','B6',[{B6:9},{B6:8}]);                                           // D6
}
const pairsAlt=r=>{let n=0;const ids=Object.keys(r);for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){let w=0;const a=r[ids[i]],b=r[ids[j]];for(let k=0;k<R.runs;k++)w+=a[k]>b[k];if(w>=0.95*R.runs||w<=0.05*R.runs)n++}return n};
const med=r=>{const s=[...r.runs].sort((a,b)=>a-b);return (s[9999]+s[10000])/2};

// ---- vierte Fassung ----
// R-L: fehlende Zeile oder leerer Wert = unbekannt
const IDS=R.criteria.map(c=>c.id);
const check=p=>{const q=clone(p);for(const id of IDS){let c=q.criteria.find(c=>c.id===id);if(!c){q.criteria.push(c={id,state:'unknown',value:null})}else if(c.state==='value'&&c.value===null&&!c.bounds)c.state='unknown'}return q};
const covered=p=>[['chain',3],['macht',2]].every(([g,k])=>HEUTE[g].filter(id=>p.criteria.find(c=>c.id===id)?.state==='value').length>=k);
const F4=p=>{const q=check(p);if(q.allein==='nein'&&!q.alleinQuelle?.url)q.allein='unbekannt';return apply(rb(q),'A')};
// R-D: je Netz mit Quelle und Abrufstand; nichts wird überschrieben
for(const p of DATA.projects){if(p.allein===undefined&&ALLEIN[p.id]){p.allein='nein';p.alleinQuelle={url:ALLEIN[p.id],abruf:'2026-12-28'}}}
if (KORREKTUREN) {
  C('ethereum','B2',6.37); RD('ethereum','B2',[{B2:8},{B2:4.74}]);              // D7
  C('etc','B2',2); RD('etc','B2',[{B2:2}]);                                     // D8
}
// R-N: Zuteilung am Start, gleich bei ETH und ETC
const ALT=clone(DATA.projects);for(const p of ALT)if(p.origin)p.alt=1;
if (fest) {
  C('ethereum','C2',16.7);C('etc','C2',16.7);
  for(const id of ['ethereum','etc'])P(id).readings=P(id).readings.filter(s=>s[0].C2===undefined);
  P('etc').origin.share.C2=1;
}
const pairs=r=>{let n=0;const ids=Object.keys(r);for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){let w=0,l=0;const a=r[ids[i]],b=r[ids[j]];for(let k=0;k<R.runs;k++){w+=a[k]>b[k];l+=a[k]<b[k]}if(w>=0.95*R.runs||l>=0.95*R.runs)n++}return n};
// R-B: jede Blocklesart einzeln
const attr=s=>s.some(r=>r.A1!==undefined||r.A2!==undefined);
const uniq=s=>[...new Map(s.map(r=>[JSON.stringify(Object.entries(r).sort()),r])).values()];
const cases=p=>{const q=rb(check(p));const s=(q.readings??[]).find(attr);if(!s)return[F4(p)];
 return uniq(s).map(one=>{const x=clone(q);x.readings=x.readings.map(t=>attr(t)?[one]:t);if(x.allein==='nein'&&!x.alleinQuelle?.url)x.allein='unbekannt';return apply(x,'A')})};
const scenarios=(p,opt)=>cases(p).map(x=>run(x,'heute',HEUTE,W,opt));
const mix=p=>{const q=F4(p);q.readings=(q.readings??[]).map(t=>attr(t)?uniq(t):t);return q};
const p05=r=>[...r].sort((a,b)=>a-b)[Math.floor(.05*(R.runs-1))],p95=r=>[...r].sort((a,b)=>a-b)[Math.floor(.95*(R.runs-1))];
const raw=rs=>[Math.min(...rs.map(r=>p05(r.runs))),Math.max(...rs.map(r=>p95(r.runs)))];
const wins=(a,b)=>{let w=0;for(let k=0;k<R.runs;k++)w+=a[k]>b[k];return w>=0.95*R.runs};
const band=rs=>({low:Math.min(...rs.map(r=>r.low)),high:Math.max(...rs.map(r=>r.high))});
const erg = {};
for (const p of DATA.projects) {
  const q = F4(p), ok = covered(check(p));
  erg[p.id] = {
    heute: ok ? band(scenarios(p)) : null,
    regelAlle: run(q, 'risiko', { x: ['B5', 'B6'] }, W, { recentFix: false }),
    regelZehn: run(q, 'risiko', { x: ['B5', 'B6'] }, W, { recentFix: true }),
  };
  for (const k of ['heute', 'regelAlle', 'regelZehn']) if (erg[p.id][k]) erg[p.id][k] = { low: erg[p.id][k].low, high: erg[p.id][k].high };
}
return erg;
}

// Startregel 2.0 (Stand 29.12.2026): Hoechstwert 9; von Zuteilung und fruehem Schuerfen zaehlt der groessere Nachteil.
const KURVE = [[0, 9], [5, 7], [10, 5], [20, 3], [50, 1], [100, 0]];
export function punkte(anteil) {
  if (!(Number.isFinite(anteil) && anteil >= 0 && anteil <= 100)) throw new RangeError(`Anteil ausserhalb 0..100: ${anteil}`);
  for (let i = 1; i < KURVE.length; i++) {
    const [a, x] = KURVE[i - 1], [b, y] = KURVE[i];
    if (anteil <= b) return x + ((y - x) * (anteil - a)) / (b - a);
  }
}
const MENGE = 20130848;
export const ERSATZ = (1097650 / MENGE) * 100; // gewaehlte Bitcoin-Schaetzung
const UNTEN = (600000 / MENGE) * 100;
const ETH = (11901484.24 / 72009990.5) * 100; // Menge beim Start

/** Formularfeld -> Wert: leer ist unbekannt (null), "0" ist eine belegte Null. */
export function eingabe(text) {
  const t = String(text ?? '').trim().replace(',', '.');
  if (t === '') return null;
  const zahl = Number(t);
  punkte(zahl);
  return zahl;
}

export function start({ zuteilung = 0, schuerfen = null, offen = 0, heimlich = false, teil = false }) {
  punkte(zuteilung);
  if (schuerfen !== null) punkte(schuerfen);
  if (![0, 1, 2].includes(offen)) throw new RangeError(`Offene Fragen nicht 0, 1 oder 2: ${offen}`);
  if (heimlich) return 0;
  const s = schuerfen === null ? ERSATZ : teil ? Math.max(schuerfen, ERSATZ) : schuerfen;
  return Math.max(0, Math.min(punkte(zuteilung), punkte(s)) - 0.5 * offen);
}

// Offene Fragen F1 (Termin vorher angekuendigt) und F2 (Software bis Block 1), ohne Mindestfrist
const btc = { schuerfen: [UNTEN, ERSATZ], offen: 1 };
export const NETZE = {
  bitcoin: btc,
  ethereum: { zuteilung: ETH },
  litecoin: { offen: 1 },
  monero: { offen: 1 },
  dogecoin: { offen: 2 },
  bitcoincash: btc,
  kaspa: { offen: 2 },
  etc: { zuteilung: ETH },
};

const rund = (x) => Math.round(x * 10) / 10;
export function startSpanne(id) {
  const n = NETZE[id];
  const werte = (n.schuerfen ?? [null]).map((schuerfen) => rund(start({ ...n, schuerfen })));
  return { low: Math.min(...werte), high: Math.max(...werte) };
}

if (process.argv[1] && import.meta.url === (await import('node:url')).pathToFileURL(process.argv[1]).href) {
  const file = process.argv[2];
  const data = file ? JSON.parse((await import('node:fs')).readFileSync(file, 'utf8')) : await (await fetch('https://notsodefi.com/scores.json')).json();
  load(data.calculation);
  const span = (r) => (r ? `${r.low.toFixed(1)}-${r.high.toFixed(1)}` : "-");
  const result = rechne();
  console.log("network        today     launch    rules     rules 10y");
  for (const [id, r] of Object.entries(result)) console.log(id.padEnd(15) + [r.heute, startSpanne(id), r.regelAlle, r.regelZehn].map((x) => span(x).padEnd(10)).join(""));
}
