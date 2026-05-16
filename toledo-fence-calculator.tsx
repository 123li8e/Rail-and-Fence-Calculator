import { useState, useMemo } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#0e0f14;--bg2:#14151c;--bg3:#1c1e28;
  --amber:#f0a500;--amber-dim:rgba(240,165,0,0.1);--amber-border:rgba(240,165,0,0.22);
  --teal:#3ecfb2;--teal-dim:rgba(62,207,178,0.1);
  --blue:#5b8af0;--blue-dim:rgba(91,138,240,0.1);--blue-border:rgba(91,138,240,0.25);
  --red:#e05c5c;--red-dim:rgba(224,92,92,0.1);
  --text:#eeeae3;--text2:#8a8680;--text3:#55534f;
  --border:rgba(255,255,255,0.07);--radius:10px;
}
html{font-size:16px;}
body{font-family:'Archivo',sans-serif;background:var(--bg);color:var(--text);line-height:1.5;-webkit-font-smoothing:antialiased;}

.shell{min-height:100vh;display:flex;flex-direction:column;background:var(--bg);}

/* TOPBAR */
.topbar{
  display:flex;align-items:center;justify-content:space-between;
  padding:0 20px;height:54px;border-bottom:1px solid var(--border);
  background:rgba(14,15,20,0.97);backdrop-filter:blur(8px);
  position:sticky;top:0;z-index:50;flex-shrink:0;
}
.topbar-logo{font-family:'Archivo Black',sans-serif;font-size:14px;letter-spacing:0.3px;color:var(--text);}
.topbar-logo span{color:var(--amber);}
.topbar-badge{
  font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
  color:var(--amber);background:var(--amber-dim);border:1px solid var(--amber-border);
  padding:4px 10px;border-radius:4px;
}

/* TABS */
.tabs-bar{
  display:flex;border-bottom:1px solid var(--border);background:var(--bg2);
  overflow-x:auto;scrollbar-width:none;flex-shrink:0;
}
.tabs-bar::-webkit-scrollbar{display:none;}
.tab-btn{
  flex:1;min-width:90px;padding:14px 8px 13px;background:none;border:none;
  border-bottom:2px solid transparent;color:var(--text2);
  font-family:'Archivo',sans-serif;font-size:11px;font-weight:600;
  letter-spacing:1.2px;text-transform:uppercase;cursor:pointer;
  transition:color 0.15s,border-color 0.15s;white-space:nowrap;
}
.tab-btn:hover{color:var(--text);}
.tab-btn.active{color:var(--amber);border-bottom-color:var(--amber);}

/* MAIN */
.main{flex:1;overflow-y:auto;}
.page{max-width:720px;margin:0 auto;padding:32px 20px 60px;}

/* SECTION HEADER */
.sec-header{margin-bottom:28px;}
.sec-title{font-family:'Archivo Black',sans-serif;font-size:22px;color:var(--text);letter-spacing:-0.3px;margin-bottom:6px;}
.sec-sub{font-size:13px;color:var(--text2);line-height:1.5;}

/* CARD */
.card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius);padding:24px;margin-bottom:16px;}
.card-label{
  font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;
  color:var(--text3);margin-bottom:18px;display:flex;align-items:center;gap:10px;
}
.card-label::after{content:'';flex:1;height:1px;background:var(--border);}

/* FIELDS */
.field-row{display:flex;gap:12px;flex-wrap:wrap;}
.field{flex:1;min-width:140px;}
.field label{display:block;font-size:11px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;color:var(--text2);margin-bottom:7px;}
.field input,.field select{
  width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:7px;
  padding:11px 14px;color:var(--text);font-family:'Archivo',sans-serif;font-size:15px;
  outline:none;transition:border-color 0.15s,box-shadow 0.15s;-webkit-appearance:none;appearance:none;
}
.field input::placeholder{color:var(--text3);}
.field input:focus,.field select:focus{border-color:var(--amber);box-shadow:0 0 0 3px rgba(240,165,0,0.1);}
.field select option{background:var(--bg3);}
.field-gap{height:14px;}

/* RESULT BOXES */
.result-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:4px;}
.rbox{background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:16px 12px;text-align:center;}
.rbox.amber{border-color:var(--amber-border);background:var(--amber-dim);}
.rbox.teal{border-color:rgba(62,207,178,0.25);background:var(--teal-dim);}
.rbox.blue{border-color:var(--blue-border);background:var(--blue-dim);}
.rbox.red{border-color:rgba(224,92,92,0.25);background:var(--red-dim);}
.rbox-label{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--text3);margin-bottom:6px;}
.rbox-val{font-family:'Archivo Black',sans-serif;font-size:26px;line-height:1;color:var(--text);letter-spacing:-0.5px;}
.rbox.amber .rbox-val{color:var(--amber);}
.rbox.teal  .rbox-val{color:var(--teal);}
.rbox.blue  .rbox-val{color:var(--blue);}
.rbox.red   .rbox-val{color:var(--red);}
.rbox-unit{font-size:11px;color:var(--text3);margin-top:3px;}

/* INFO BOX */
.info{background:var(--amber-dim);border:1px solid var(--amber-border);border-radius:7px;padding:13px 16px;font-size:13px;color:var(--text2);line-height:1.6;margin-top:16px;}
.info strong{color:var(--amber);font-weight:600;}
.info.teal{background:var(--teal-dim);border-color:rgba(62,207,178,0.2);}
.info.teal strong{color:var(--teal);}
.info.blue{background:var(--blue-dim);border-color:var(--blue-border);}
.info.blue strong{color:var(--blue);}

/* ZONE GRID */
.zone-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;}
.zone{border-radius:8px;padding:18px 10px;text-align:center;border:1px solid;}
.zone.front{border-color:rgba(245,158,11,0.4);background:rgba(245,158,11,0.06);}
.zone.side{border-color:rgba(59,130,246,0.4);background:rgba(59,130,246,0.06);}
.zone.rear{border-color:rgba(16,185,129,0.4);background:rgba(16,185,129,0.06);}
.zone-lbl{font-size:9px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;}
.zone.front .zone-lbl{color:#f59e0b;}
.zone.side  .zone-lbl{color:#3b82f6;}
.zone.rear  .zone-lbl{color:#10b981;}
.zone-ht{font-family:'Archivo Black',sans-serif;font-size:32px;color:var(--text);line-height:1;margin-bottom:4px;}
.zone-in{font-size:11px;color:var(--text2);}

/* RULE LIST */
.rule-list{list-style:none;}
.rule-list li{display:flex;align-items:flex-start;gap:12px;padding:11px 0;border-bottom:1px solid var(--border);font-size:13.5px;color:var(--text2);line-height:1.55;}
.rule-list li:last-child{border-bottom:none;}
.rule-list li .dot{width:6px;height:6px;border-radius:50%;background:var(--amber);flex-shrink:0;margin-top:7px;}
.rule-list li .dot.teal{background:var(--teal);}
.rule-list li .dot.blue{background:var(--blue);}
.rule-list li strong{color:var(--text);font-weight:600;}

/* SVG */
.svg-scroll{overflow-x:auto;border-radius:7px;background:rgba(0,0,0,0.25);padding:16px 12px;margin-top:16px;}
.svg-legend{display:flex;gap:20px;flex-wrap:wrap;margin-top:12px;}
.svg-legend span{font-size:11px;color:var(--text3);display:flex;align-items:center;gap:6px;}
.dot-amber{width:8px;height:8px;border-radius:50%;background:var(--amber);flex-shrink:0;}
.dot-teal{width:8px;height:8px;border-radius:50%;background:var(--teal);flex-shrink:0;}

/* STAIR TABLE */
.stair-table{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px;}
.stair-table th{text-align:left;padding:8px 12px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--text3);border-bottom:1px solid var(--border);}
.stair-table td{padding:8px 12px;color:var(--text2);border-bottom:1px solid rgba(255,255,255,0.03);}
.stair-table tr:last-child td{border-bottom:none;}
.stair-table tr:nth-child(even) td{background:rgba(255,255,255,0.015);}

/* COMPLIANCE */
.compliance-hero{text-align:center;padding:32px 0 24px;}
.compliance-emoji{font-size:56px;margin-bottom:12px;}
.compliance-status{font-family:'Archivo Black',sans-serif;font-size:30px;letter-spacing:-0.5px;margin-bottom:8px;}
.compliance-status.ok{color:var(--teal);}
.compliance-status.fail{color:var(--red);}
.compliance-detail{font-size:14px;color:var(--text2);}
.divider{height:1px;background:var(--border);margin:20px 0;}

/* RAILING SPEC TABLE */
.spec-table{width:100%;border-collapse:collapse;font-size:13px;}
.spec-table th{text-align:left;padding:10px 14px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--text3);border-bottom:1px solid var(--border);background:rgba(0,0,0,0.2);}
.spec-table td{padding:10px 14px;color:var(--text2);border-bottom:1px solid var(--border);line-height:1.5;}
.spec-table tr:last-child td{border-bottom:none;}
.spec-table td:first-child{color:var(--text);font-weight:500;width:45%;}
.spec-table td .val{font-family:'Archivo Black',sans-serif;font-size:16px;color:var(--amber);display:block;margin-bottom:2px;}
.spec-table td .val.teal{color:var(--teal);}
.spec-table td .val.blue{color:var(--blue);}

/* COUNTY TOGGLE */
.county-toggle{display:flex;gap:0;background:var(--bg3);border:1px solid var(--border);border-radius:7px;padding:3px;margin-bottom:20px;width:fit-content;}
.county-btn{padding:8px 20px;border-radius:5px;border:none;background:none;color:var(--text2);font-family:'Archivo',sans-serif;font-size:12px;font-weight:600;letter-spacing:0.8px;text-transform:uppercase;cursor:pointer;transition:all 0.15s;}
.county-btn.active{background:var(--amber);color:#0e0f14;}

/* CHECKER RESULT */
.check-pass{color:var(--teal);font-family:'Archivo Black',sans-serif;font-size:18px;}
.check-fail{color:var(--red);font-family:'Archivo Black',sans-serif;font-size:18px;}
`;

// ─────────────────────────────────────────────────────────────────────────────
// PICKET CALCULATOR
// ─────────────────────────────────────────────────────────────────────────────
function PicketCalc() {
  const [fenceLen, setFenceLen] = useState("");
  const [picketW,  setPicketW]  = useState("3.5");
  const [gapWant,  setGapWant]  = useState("3.5");
  const [unit,     setUnit]     = useState("in");

  const calc = useMemo(() => {
    const len = parseFloat(fenceLen);
    const pw  = parseFloat(picketW);
    const gd  = parseFloat(gapWant);
    if (!len || !pw || isNaN(gd) || pw <= 0 || len <= 0) return null;
    const lenIn   = unit === "ft" ? len * 12 : len;
    const n       = Math.round((lenIn + gd) / (pw + gd));
    const actualG = n > 1 ? (lenIn - n * pw) / (n - 1) : lenIn - pw;
    const gapSp   = lenIn - n * pw;
    return { n, actualG, pw, lenIn, gapSp: gapSp.toFixed(2), pctOpen: ((gapSp / lenIn) * 100).toFixed(1) };
  }, [fenceLen, picketW, gapWant, unit]);

  const renderSVG = () => {
    if (!calc) return null;
    const pw   = calc.pw;
    const gap  = parseFloat(calc.actualG);
    const show = Math.min(calc.n, 14);
    const sc   = Math.max(0.8, Math.min(5, 22 / (pw + gap)));
    const pPx  = pw * sc;
    const gPx  = gap * sc;
    const tPx  = pPx + gPx;
    const W    = gPx / 2 + show * tPx;
    const H    = 108;
    return (
      <svg width={Math.min(W, 680)} height={H} viewBox={`0 0 ${W} ${H}`} style={{display:"block",minWidth:180}}>
        <rect x={0} y={68} width={W} height={7} fill="#2a1a08" rx={2}/>
        <rect x={0} y={36} width={W} height={5} fill="#2a1a08" rx={2}/>
        {Array.from({length:show}).map((_,i)=>{
          const x = gPx/2 + i*tPx;
          return <polygon key={i} points={`${x},18 ${x+pPx/2},6 ${x+pPx},18 ${x+pPx},76 ${x},76`} fill="#6b4226" stroke="#a06030" strokeWidth={0.7}/>;
        })}
        {show > 1 && gPx > 5 && (
          <>
            <line x1={gPx/2+pPx+1} y1={88} x2={gPx/2+pPx+gPx-1} y2={88} stroke="#f0a500" strokeWidth={0.9}/>
            <line x1={gPx/2+pPx+1} y1={85} x2={gPx/2+pPx+1} y2={91} stroke="#f0a500" strokeWidth={0.9}/>
            <line x1={gPx/2+pPx+gPx-1} y1={85} x2={gPx/2+pPx+gPx-1} y2={91} stroke="#f0a500" strokeWidth={0.9}/>
            <text x={gPx/2+pPx+gPx/2} y={101} textAnchor="middle" fontSize={6.5} fill="#f0a500">{parseFloat(calc.actualG).toFixed(3)}"</text>
          </>
        )}
        <line x1={gPx/2} y1={88} x2={gPx/2+pPx} y2={88} stroke="#3ecfb2" strokeWidth={0.9}/>
        <line x1={gPx/2} y1={85} x2={gPx/2} y2={91} stroke="#3ecfb2" strokeWidth={0.9}/>
        <line x1={gPx/2+pPx} y1={85} x2={gPx/2+pPx} y2={91} stroke="#3ecfb2" strokeWidth={0.9}/>
        <text x={gPx/2+pPx/2} y={101} textAnchor="middle" fontSize={6.5} fill="#3ecfb2">{pw}"</text>
      </svg>
    );
  };

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">Picket Spacing Calculator</div>
        <div className="sec-sub">Even gap distribution across any fence run length</div>
      </div>
      <div className="card">
        <div className="card-label">Fence Dimensions</div>
        <div className="field-row">
          <div className="field"><label>Fence Length</label><input type="number" min="0" value={fenceLen} onChange={e=>setFenceLen(e.target.value)} placeholder="e.g. 120"/></div>
          <div className="field"><label>Unit</label><select value={unit} onChange={e=>setUnit(e.target.value)}><option value="in">Inches</option><option value="ft">Feet</option></select></div>
        </div>
        <div className="field-gap"/>
        <div className="field-row">
          <div className="field"><label>Picket Width (in)</label><input type="number" min="0.5" step="0.125" value={picketW} onChange={e=>setPicketW(e.target.value)} placeholder="3.5"/></div>
          <div className="field"><label>Target Gap (in)</label><input type="number" min="0" step="0.125" value={gapWant} onChange={e=>setGapWant(e.target.value)} placeholder="3.5"/></div>
        </div>
      </div>
      {calc && (
        <>
          <div className="card">
            <div className="card-label">Results</div>
            <div className="result-grid">
              <div className="rbox amber"><div className="rbox-label">Pickets Needed</div><div className="rbox-val">{calc.n}</div><div className="rbox-unit">pickets</div></div>
              <div className="rbox teal"><div className="rbox-label">Actual Gap</div><div className="rbox-val">{parseFloat(calc.actualG).toFixed(3)}"</div><div className="rbox-unit">between pickets</div></div>
              <div className="rbox"><div className="rbox-label">Open Space</div><div className="rbox-val">{calc.pctOpen}%</div><div className="rbox-unit">{calc.gapSp}" of {calc.lenIn}"</div></div>
            </div>
            <div className="info">
              <strong>Layout:</strong> {calc.n} pickets x {calc.pw}" = {(calc.n*calc.pw).toFixed(2)}" wood &nbsp;&middot;&nbsp; {calc.n-1} gaps x {parseFloat(calc.actualG).toFixed(3)}" = {((calc.n-1)*parseFloat(calc.actualG)).toFixed(2)}" spacing
            </div>
          </div>
          <div className="card">
            <div className="card-label">Visual Preview</div>
            <div className="svg-scroll">{renderSVG()}{calc.n>14&&<div style={{fontSize:11,color:"var(--text3)",marginTop:8}}>Showing 14 of {calc.n} pickets</div>}</div>
            <div className="svg-legend">
              <span><span className="dot-teal"/>Picket ({calc.pw}")</span>
              <span><span className="dot-amber"/>Gap ({parseFloat(calc.actualG).toFixed(3)}")</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STAIR CALCULATOR
// ─────────────────────────────────────────────────────────────────────────────
function StairCalc() {
  const [totalRise, setTotalRise] = useState("");
  const [totalRun,  setTotalRun]  = useState("");
  const [riseUnit,  setRiseUnit]  = useState("in");
  const [runUnit,   setRunUnit]   = useState("in");
  const [riserPref, setRiserPref] = useState("7");

  const calc = useMemo(() => {
    const rise = parseFloat(totalRise);
    if (!rise || rise <= 0) return null;
    const riseIn = riseUnit === "ft" ? rise*12 : rise;
    const run    = parseFloat(totalRun);
    const runIn  = run > 0 ? (runUnit === "ft" ? run*12 : run) : null;
    const pref   = Math.max(4, Math.min(7.75, parseFloat(riserPref)||7));
    const n      = Math.max(1, Math.round(riseIn/pref));
    const riser  = riseIn/n;
    const tread  = runIn ? runIn/n : 10;
    const totRun = runIn || n*tread;
    const angle  = Math.atan2(riseIn, totRun)*(180/Math.PI);
    const comfort= 2*riser+tread;
    return { n, riser, tread, riseIn, totRun, angle, comfort, codeRiser: riser<=7.75&&riser>=4, codeTread: tread>=10 };
  }, [totalRise, totalRun, riseUnit, runUnit, riserPref]);

  const renderSVG = () => {
    if (!calc) return null;
    const steps = Math.min(calc.n, 10);
    const sc    = Math.min(4, 180/Math.max(calc.riser*steps, calc.tread*steps));
    const rPx   = calc.riser*sc;
    const tPx   = calc.tread*sc;
    const pad   = 32;
    const W     = steps*tPx + pad*2;
    const H     = steps*rPx + pad*2;
    return (
      <svg width="100%" height={Math.min(H+10,260)} viewBox={`0 0 ${W} ${H+10}`} preserveAspectRatio="xMinYMid meet" style={{display:"block"}}>
        <line x1={pad-10} y1={H-pad+1} x2={W-10} y2={H-pad+1} stroke="#2a1a08" strokeWidth={2.5}/>
        <line x1={pad} y1={H-pad} x2={pad+steps*tPx} y2={H-pad-steps*rPx} stroke="rgba(240,165,0,0.3)" strokeWidth={1.2} strokeDasharray="5,4"/>
        {Array.from({length:steps}).map((_,i)=>{
          const x=pad+i*tPx, y=H-pad-(i+1)*rPx, y0=H-pad-i*rPx;
          return <g key={i}><line x1={x} y1={y0} x2={x} y2={y} stroke="#6b4226" strokeWidth={2}/><line x1={x} y1={y} x2={x+tPx} y2={y} stroke="#a06030" strokeWidth={2}/></g>;
        })}
        {rPx>14&&(<>
          <line x1={pad-12} y1={H-pad} x2={pad-12} y2={H-pad-rPx} stroke="#f0a500" strokeWidth={0.9}/>
          <line x1={pad-16} y1={H-pad} x2={pad-8} y2={H-pad} stroke="#f0a500" strokeWidth={0.9}/>
          <line x1={pad-16} y1={H-pad-rPx} x2={pad-8} y2={H-pad-rPx} stroke="#f0a500" strokeWidth={0.9}/>
          <text x={pad-20} y={H-pad-rPx/2+3} textAnchor="middle" fontSize={6} fill="#f0a500" transform={`rotate(-90,${pad-20},${H-pad-rPx/2+3})`}>{calc.riser.toFixed(2)}"</text>
        </>)}
        {tPx>20&&(<>
          <line x1={pad} y1={H-pad-rPx-10} x2={pad+tPx} y2={H-pad-rPx-10} stroke="#3ecfb2" strokeWidth={0.9}/>
          <line x1={pad} y1={H-pad-rPx-14} x2={pad} y2={H-pad-rPx-6} stroke="#3ecfb2" strokeWidth={0.9}/>
          <line x1={pad+tPx} y1={H-pad-rPx-14} x2={pad+tPx} y2={H-pad-rPx-6} stroke="#3ecfb2" strokeWidth={0.9}/>
          <text x={pad+tPx/2} y={H-pad-rPx-17} textAnchor="middle" fontSize={6} fill="#3ecfb2">{calc.tread.toFixed(2)}"</text>
        </>)}
        {calc.n>10&&<text x={W/2} y={H+7} textAnchor="middle" fontSize={6.5} fill="var(--text3)">Showing {steps} of {calc.n} steps</text>}
      </svg>
    );
  };

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">Stair Rise &amp; Run Calculator</div>
        <div className="sec-sub">Ohio IRC: max riser 7-3/4 in &middot; min riser 4 in &middot; min tread 10 in</div>
      </div>
      <div className="card">
        <div className="card-label">Measurements</div>
        <div className="field-row">
          <div className="field"><label>Total Rise</label><input type="number" min="0" step="0.25" value={totalRise} onChange={e=>setTotalRise(e.target.value)} placeholder="e.g. 42"/></div>
          <div className="field"><label>Rise Unit</label><select value={riseUnit} onChange={e=>setRiseUnit(e.target.value)}><option value="in">Inches</option><option value="ft">Feet</option></select></div>
        </div>
        <div className="field-gap"/>
        <div className="field-row">
          <div className="field"><label>Total Run (optional)</label><input type="number" min="0" step="0.25" value={totalRun} onChange={e=>setTotalRun(e.target.value)} placeholder="Leave blank = auto"/></div>
          <div className="field"><label>Run Unit</label><select value={runUnit} onChange={e=>setRunUnit(e.target.value)}><option value="in">Inches</option><option value="ft">Feet</option></select></div>
        </div>
        <div className="field-gap"/>
        <div className="field-row">
          <div className="field"><label>Target Riser Height (in)</label><input type="number" min="4" max="7.75" step="0.25" value={riserPref} onChange={e=>setRiserPref(e.target.value)} placeholder="7"/></div>
          <div className="field"/>
        </div>
      </div>
      {calc && (
        <>
          <div className="card">
            <div className="card-label">Results</div>
            <div className="result-grid">
              <div className="rbox amber"><div className="rbox-label">Steps</div><div className="rbox-val">{calc.n}</div><div className="rbox-unit">total steps</div></div>
              <div className={`rbox ${calc.codeRiser?"teal":"red"}`}><div className="rbox-label">Riser</div><div className="rbox-val">{calc.riser.toFixed(3)}"</div><div className="rbox-unit">{calc.codeRiser?"Code OK":"Check code"}</div></div>
              <div className={`rbox ${calc.codeTread?"teal":"red"}`}><div className="rbox-label">Tread</div><div className="rbox-val">{calc.tread.toFixed(3)}"</div><div className="rbox-unit">{calc.codeTread?"Code OK":"Under 10 in"}</div></div>
              <div className="rbox"><div className="rbox-label">Total Run</div><div className="rbox-val">{calc.totRun.toFixed(1)}"</div><div className="rbox-unit">{(calc.totRun/12).toFixed(2)} ft</div></div>
              <div className="rbox"><div className="rbox-label">Angle</div><div className="rbox-val">{calc.angle.toFixed(1)}&deg;</div><div className="rbox-unit">from horizontal</div></div>
            </div>
            <div className="info">
              <strong>Comfort check (2R + T):</strong> {calc.comfort.toFixed(2)}" &mdash; ideal 24-25"
              &nbsp;{calc.comfort>=24&&calc.comfort<=25?"✓ Comfortable":calc.comfort<24?"/ Slightly steep":"/ Slightly gradual"}
            </div>
          </div>
          <div className="card">
            <div className="card-label">Layout Diagram</div>
            <div className="svg-scroll" style={{padding:"20px 16px"}}>{renderSVG()}</div>
            <div className="svg-legend" style={{marginTop:10}}>
              <span><span className="dot-amber"/>Riser ({calc.riser.toFixed(2)}")</span>
              <span><span className="dot-teal"/>Tread ({calc.tread.toFixed(2)}")</span>
            </div>
          </div>
          <div className="card">
            <div className="card-label">Cumulative Layout Table</div>
            <table className="stair-table">
              <thead><tr><th>Step</th><th>Cumulative Rise</th><th>Cumulative Run</th></tr></thead>
              <tbody>
                {Array.from({length:Math.min(calc.n,24)}).map((_,i)=>(
                  <tr key={i}><td>{i+1}</td><td>{((i+1)*calc.riser).toFixed(3)}"</td><td>{((i+1)*calc.tread).toFixed(3)}"</td></tr>
                ))}
                {calc.n>24&&<tr><td colSpan={3} style={{color:"var(--text3)",fontSize:12,padding:"8px 12px"}}>+ {calc.n-24} more steps</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RAILINGS TAB
// ─────────────────────────────────────────────────────────────────────────────
function RailingsTab() {
  const [county, setCounty] = useState("toledo");
  const [checkHt, setCheckHt] = useState("");
  const [checkUnit, setCheckUnit] = useState("in");
  const [railType, setRailType] = useState("stair");

  const limits = {
    stair:   { min: 34, max: 38, label: "Stair Handrail" },
    guard:   { min: 36, max: null, label: "Guardrail (deck/porch/balcony)" },
    guardup: { min: 42, max: null, label: "Guardrail (commercial / >30 in drop)" },
  };

  const checkResult = useMemo(() => {
    const h = parseFloat(checkHt);
    if (!h || h <= 0) return null;
    const hIn  = checkUnit === "ft" ? h*12 : h;
    const lim  = limits[railType];
    const tooLow  = hIn < lim.min;
    const tooHigh = lim.max && hIn > lim.max;
    const ok      = !tooLow && !tooHigh;
    return { ok, hIn, lim, tooLow, tooHigh };
  }, [checkHt, checkUnit, railType]);

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">Railings &amp; Handrails</div>
        <div className="sec-sub">Code reference and height checker for Toledo &amp; Wood County</div>
      </div>

      {/* County toggle */}
      <div className="county-toggle">
        <button className={`county-btn${county==="toledo"?" active":""}`} onClick={()=>setCounty("toledo")}>Toledo / Lucas Co.</button>
        <button className={`county-btn${county==="wood"?" active":""}`} onClick={()=>setCounty("wood")}>Wood County</button>
      </div>

      {/* At-a-glance spec table */}
      <div className="card">
        <div className="card-label">Height Requirements &mdash; {county==="toledo"?"Toledo / Lucas County":"Wood County"}</div>
        <table className="spec-table">
          <thead>
            <tr><th>Rail Type</th><th>Requirement</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Stair Handrail</td>
              <td><span className="val">34 in &ndash; 38 in</span>Measured from stair nosing. Required on at least one side when 4+ risers or total rise exceeds 30 in.</td>
            </tr>
            <tr>
              <td>Guardrail &mdash; Deck / Porch / Balcony</td>
              <td><span className="val teal">36 in minimum</span>Required when surface is more than 30 in above adjacent grade. {county==="wood"?"Wood County follows Ohio RCO 2019.":"Toledo adopts Ohio RCO 2019 / IRC 2018."}</td>
            </tr>
            <tr>
              <td>Guardrail &mdash; Commercial (OBC)</td>
              <td><span className="val blue">42 in minimum</span>Required in commercial occupancies per 2024 Ohio Building Code (IBC 2021). Applies to Wood County commercial projects as well.</td>
            </tr>
            <tr>
              <td>Ramp Handrail</td>
              <td><span className="val">34 in &ndash; 38 in</span>Required on ramps exceeding 1:12 slope (8.33%). Must be continuous for full ramp length.</td>
            </tr>
            <tr>
              <td>Wall Clearance</td>
              <td><span className="val">1.5 in min</span>Minimum space between handrail and wall or any obstruction.</td>
            </tr>
            <tr>
              <td>Handrail Projection into Stair Width</td>
              <td><span className="val">4.5 in max</span>Handrail may not project more than 4-1/2 in on either side into required stair width.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Baluster / Opening rules */}
      <div className="card">
        <div className="card-label">Baluster &amp; Opening Limitations</div>
        <table className="spec-table">
          <thead>
            <tr><th>Location</th><th>Max Opening</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Deck, porch, balcony &mdash; guardrail intermediate rails</td>
              <td><span className="val">4 in</span>No opening shall allow passage of a 4 in diameter sphere.</td>
            </tr>
            <tr>
              <td>Stair guardrail &mdash; triangular opening at open side</td>
              <td><span className="val teal">6 in</span>The triangle formed by riser, tread, and bottom rail may not pass a 6 in sphere.</td>
            </tr>
            <tr>
              <td>Bottom rail height (deck guards)</td>
              <td><span className="val">4 in max</span>Bottom of lowest rail should be within 4 in of deck surface.</td>
            </tr>
          </tbody>
        </table>
        <div className="info teal" style={{marginTop:16}}>
          <strong>4-inch rule:</strong> The most common code violation is baluster spacing that allows a 4 in ball to pass through. Space balusters at 3-1/2 in on-center for a standard 1-1/2 in baluster, or 3-5/8 in for 1-3/8 in balusters to stay safely under 4 in clear.
        </div>
      </div>

      {/* Grip size */}
      <div className="card">
        <div className="card-label">Handrail Grip Size (Graspability)</div>
        <table className="spec-table">
          <thead>
            <tr><th>Type</th><th>Dimension</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>Type I &mdash; Circular (round pipe/dowel)</td>
              <td><span className="val">1-1/4 in &ndash; 2 in</span>Outside diameter. Most common for residential wood or metal rail.</td>
            </tr>
            <tr>
              <td>Type II &mdash; Non-circular (profile/composite)</td>
              <td><span className="val teal">4 in &ndash; 6-1/4 in</span>Perimeter measurement. Must have graspable finger recess on both sides. Max cross-section 2-1/4 in.</td>
            </tr>
            <tr>
              <td>Edge radius (all types)</td>
              <td><span className="val">1/8 in min</span>All edges must have a minimum 1/8 in radius to prevent sharp edges.</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Structural requirements */}
      <div className="card">
        <div className="card-label">Structural &amp; Load Requirements</div>
        <ul className="rule-list">
          <li><span className="dot amber"/><span>Handrails and top rails of stair rail systems must withstand a <strong>200 lb force</strong> applied within 2 in of the top edge, in any downward or outward direction</span></li>
          <li><span className="dot amber"/><span>Guardrails on decks and porches must resist a <strong>200 lb concentrated load</strong> applied at any point along the top rail</span></li>
          <li><span className="dot amber"/><span>Handrails must be <strong>continuous</strong> for the full length of the stair flight from above the lowest riser to above the highest riser</span></li>
          <li><span className="dot amber"/><span>Handrail ends must be <strong>returned to the wall</strong>, or terminate in a newel post or safety terminal &mdash; no open projecting ends</span></li>
          <li><span className="dot amber"/><span>All exterior handrails and guardrails must be <strong>weather resistant</strong> &mdash; use treated lumber, metal, composite, or equivalent decay-resistant material</span></li>
          <li><span className="dot amber"/><span>Wood components in contact with or near ground must be <strong>pressure treated</strong> (UC4A or better for posts in ground contact)</span></li>
        </ul>
      </div>

      {/* When required */}
      <div className="card">
        <div className="card-label">When Are Railings Required?</div>
        <ul className="rule-list">
          <li><span className="dot teal"/><span><strong>Stair handrail:</strong> Required on at least one side of any stair with 4 or more risers, or a total rise of 30 in or more</span></li>
          <li><span className="dot teal"/><span><strong>Both sides required:</strong> Any stair extending to 2nd floor or above must have handrails on all unenclosed sides</span></li>
          <li><span className="dot teal"/><span><strong>Deck / porch guardrail:</strong> Required when the surface is more than <strong>30 in</strong> above adjacent grade or floor</span></li>
          <li><span className="dot teal"/><span><strong>Ramp handrail:</strong> Required when ramp slope exceeds 1:12 (one inch of rise per 12 in of run)</span></li>
          <li><span className="dot teal"/><span><strong>Landing guardrail:</strong> Unprotected sides of stairway landings must have guardrails</span></li>
          <li><span className="dot teal"/><span><strong>Intermediate rail:</strong> Required on open sides of stairways, balconies and porches &mdash; guardrails must block 4 in opening</span></li>
        </ul>
      </div>

      {/* County-specific notes */}
      <div className="card">
        <div className="card-label">{county==="toledo"?"Toledo / Lucas County":"Wood County"} &mdash; Local Notes</div>
        {county==="toledo" ? (
          <ul className="rule-list">
            <li><span className="dot blue"/><span>Toledo adopts the <strong>2019 Residential Code of Ohio (RCO)</strong> for single-family and two-family residential structures</span></li>
            <li><span className="dot blue"/><span>Commercial projects in Toledo follow the <strong>2024 Ohio Building Code (OBC)</strong> based on IBC 2021</span></li>
            <li><span className="dot blue"/><span>Deck and railing permits are issued through the <strong>Toledo Division of Building Inspection</strong></span></li>
            <li><span className="dot blue"/><span>Contact: Toledo Building Inspection &mdash; <strong>419-245-1220</strong></span></li>
            <li><span className="dot blue"/><span>Permit required for any new deck, railing, or structural modification &mdash; submit plans with post layout and rail details</span></li>
            <li><span className="dot blue"/><span>Inspections typically required at: post-hole, framing, and final stages</span></li>
          </ul>
        ) : (
          <ul className="rule-list">
            <li><span className="dot blue"/><span>Wood County follows the <strong>2019 Residential Code of Ohio (RCO)</strong> for residential structures</span></li>
            <li><span className="dot blue"/><span>Commercial structures in Wood County use the <strong>2024 Ohio Building Code (OBC)</strong></span></li>
            <li><span className="dot blue"/><span>Permits issued through the <strong>Wood County Building Inspection Department</strong> for unincorporated areas; city jurisdictions (Bowling Green, Perrysburg, etc.) issue their own permits</span></li>
            <li><span className="dot blue"/><span>Contact: Wood County Building Inspection &mdash; <strong>419-354-9234</strong></span></li>
            <li><span className="dot blue"/><span>Perrysburg Building Dept: <strong>419-872-8035</strong> &mdash; Bowling Green Building Dept: <strong>419-354-6212</strong></span></li>
            <li><span className="dot blue"/><span>All railing systems must meet RCO Section R312 (guards) and R311.7.8 (handrails)</span></li>
          </ul>
        )}
      </div>

      {/* Height checker */}
      <div className="card">
        <div className="card-label">Rail Height Checker</div>
        <div className="field-row">
          <div className="field">
            <label>Rail / Handrail Height</label>
            <input type="number" min="0" step="0.5" value={checkHt} onChange={e=>setCheckHt(e.target.value)} placeholder="e.g. 36"/>
          </div>
          <div className="field">
            <label>Unit</label>
            <select value={checkUnit} onChange={e=>setCheckUnit(e.target.value)}>
              <option value="in">Inches</option>
              <option value="ft">Feet</option>
            </select>
          </div>
          <div className="field">
            <label>Rail Type</label>
            <select value={railType} onChange={e=>setRailType(e.target.value)}>
              <option value="stair">Stair Handrail</option>
              <option value="guard">Guardrail (residential)</option>
              <option value="guardup">Guardrail (commercial)</option>
            </select>
          </div>
        </div>
        {checkResult && (
          <div style={{marginTop:20}}>
            <div className="compliance-hero" style={{padding:"20px 0 16px"}}>
              <div className="compliance-emoji">{checkResult.ok?"✅":"❌"}</div>
              <div className={`compliance-status ${checkResult.ok?"ok":"fail"}`}>
                {checkResult.ok?"Compliant":checkResult.tooLow?"Too Low":"Too High"}
              </div>
              <div className="compliance-detail">
                Measured: {checkResult.hIn}" &nbsp;&middot;&nbsp;
                {checkResult.lim.max
                  ? `Required: ${checkResult.lim.min}" to ${checkResult.lim.max}"`
                  : `Minimum: ${checkResult.lim.min}"`}
              </div>
              {!checkResult.ok && (
                <div style={{fontSize:13,color:"var(--red)",marginTop:6}}>
                  {checkResult.tooLow
                    ? `Raise by ${(checkResult.lim.min - checkResult.hIn).toFixed(2)}" to meet minimum`
                    : `Lower by ${(checkResult.hIn - checkResult.lim.max).toFixed(2)}" to meet maximum`}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// HEIGHT CHECKER
// ─────────────────────────────────────────────────────────────────────────────
function HeightCheck() {
  const [ht,   setHt]   = useState("");
  const [unit, setUnit] = useState("in");
  const [yard, setYard] = useState("front");
  const limits = {front:42,side:72,rear:72};
  const labels = {front:"3.5 ft (42 in)",side:"6 ft (72 in)",rear:"6 ft (72 in)"};

  const result = useMemo(() => {
    const h = parseFloat(ht);
    if (!h || h <= 0) return null;
    const hIn = unit==="ft" ? h*12 : h;
    const lim = limits[yard];
    return { ok: hIn<=lim, hIn, lim, diff: Math.abs(hIn-lim).toFixed(2) };
  }, [ht, unit, yard]);

  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">Fence Height Checker</div>
        <div className="sec-sub">Toledo Municipal Code § 1105.0301 &mdash; Residential Districts</div>
      </div>
      <div className="card">
        <div className="card-label">Fence Details</div>
        <div className="field-row">
          <div className="field"><label>Fence Height</label><input type="number" min="0" step="0.5" value={ht} onChange={e=>setHt(e.target.value)} placeholder="e.g. 72"/></div>
          <div className="field"><label>Unit</label><select value={unit} onChange={e=>setUnit(e.target.value)}><option value="in">Inches</option><option value="ft">Feet</option></select></div>
          <div className="field"><label>Yard Location</label><select value={yard} onChange={e=>setYard(e.target.value)}><option value="front">Front Yard</option><option value="side">Side Yard</option><option value="rear">Rear Yard</option></select></div>
        </div>
      </div>
      {result && (
        <div className="card">
          <div className="card-label">Result</div>
          <div className="compliance-hero">
            <div className="compliance-emoji">{result.ok?"✅":"❌"}</div>
            <div className={`compliance-status ${result.ok?"ok":"fail"}`}>{result.ok?"Compliant":"Exceeds Limit"}</div>
            <div className="compliance-detail">Your fence: {result.hIn}" &nbsp;&middot;&nbsp; Limit: {labels[yard]}</div>
            <div style={{color:result.ok?"var(--teal)":"var(--red)",fontSize:13,marginTop:6}}>
              {result.ok?`${result.diff}" below maximum`:`Over by ${result.diff}"`}
            </div>
          </div>
          <div className="divider"/>
          <div className="zone-row">
            {["front","side","rear"].map(z=>(
              <div key={z} className={`zone ${z}`} style={{opacity:z===yard?1:0.35}}>
                <div className="zone-lbl">{z} yard</div>
                <div className="zone-ht">{z==="front"?"3.5'":"6'"}</div>
                <div className="zone-in">{z==="front"?"42 in":"72 in"}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {!result && (
        <div className="card">
          <div className="card-label">Height Limits at a Glance</div>
          <div className="zone-row">
            <div className="zone front"><div className="zone-lbl">Front Yard</div><div className="zone-ht">3.5'</div><div className="zone-in">42 inches</div></div>
            <div className="zone side"><div className="zone-lbl">Side Yard</div><div className="zone-ht">6'</div><div className="zone-in">72 inches</div></div>
            <div className="zone rear"><div className="zone-lbl">Rear Yard</div><div className="zone-ht">6'</div><div className="zone-in">72 inches</div></div>
          </div>
          <div className="info"><strong>Corner lots</strong> have two front yards. The rear yard is opposite the parcel address side.</div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TOLEDO CODE REFERENCE
// ─────────────────────────────────────────────────────────────────────────────
function CodeRef() {
  return (
    <div className="page">
      <div className="sec-header">
        <div className="sec-title">Toledo Fence Code</div>
        <div className="sec-sub">TMC § 1105.0300&ndash;0301 &middot; Ord. 592-23, Oct 2023</div>
      </div>
      <div className="card">
        <div className="card-label">Maximum Height by Yard</div>
        <div className="zone-row">
          <div className="zone front"><div className="zone-lbl">Front Yard</div><div className="zone-ht">3.5'</div><div className="zone-in">42 inches max</div></div>
          <div className="zone side"><div className="zone-lbl">Side Yard</div><div className="zone-ht">6'</div><div className="zone-in">72 inches max</div></div>
          <div className="zone rear"><div className="zone-lbl">Rear Yard</div><div className="zone-ht">6'</div><div className="zone-in">72 inches max</div></div>
        </div>
        <div className="info"><strong>Corner lots</strong> have two front yards. Rear yard is opposite the parcel address side. Commercial fences over 7 ft require a separate permit.</div>
      </div>
      <div className="card">
        <div className="card-label">General Requirements</div>
        <ul className="rule-list">
          <li><span className="dot"/><span>All fences require a <strong>Certificate of Zoning Compliance</strong> before installation</span></li>
          <li><span className="dot"/><span>Repairs of <strong>100 sq ft or less</strong> matching existing material do not require a permit</span></li>
          <li><span className="dot"/><span><strong>No setback required</strong> &mdash; fence may be installed directly on the property line</span></li>
          <li><span className="dot"/><span>Finished side must face <strong>adjacent property, street, or public place</strong></span></li>
          <li><span className="dot"/><span>Wood fence posts must be <strong>treated lumber</strong></span></li>
          <li><span className="dot"/><span>Only materials <strong>specifically manufactured for fencing</strong> permitted in residential zones</span></li>
          <li><span className="dot"/><span><strong>Prohibited:</strong> pallets, doors, tires, corrugated metal, tree trunks, and similar discarded items</span></li>
          <li><span className="dot"/><span>Fence posts must be <strong>structurally stable</strong></span></li>
          <li><span className="dot"/><span>No fence shall extend into the <strong>public right-of-way</strong></span></li>
          <li><span className="dot"/><span>Confirm <strong>property lines</strong> before installation &mdash; hire a surveyor if uncertain</span></li>
          <li><span className="dot"/><span>Check for <strong>deed restrictions and easements</strong> on your property</span></li>
        </ul>
      </div>
      <div className="card">
        <div className="card-label">Contacts &amp; Resources</div>
        <ul className="rule-list">
          <li><span className="dot"/><span><strong>Toledo Division of Building Inspection</strong> &mdash; permits and zoning certificates</span></li>
          <li><span className="dot"/><span>Plan Commission Zoning Line: <strong>419-865-0239</strong></span></li>
          <li><span className="dot"/><span>Toledo Municipal Code § 1105.0300 &mdash; Fences &amp; Hedges</span></li>
          <li><span className="dot"/><span>Toledo Municipal Code § 1105.0301 &mdash; Residential District Rules</span></li>
          <li><span className="dot"/><span>Ohio Residential Code (IRC 2018) &mdash; stair and structural requirements</span></li>
        </ul>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("picket");

  const tabs = [
    { id:"picket",   label:"Pickets"   },
    { id:"stair",    label:"Stairs"    },
    { id:"railings", label:"Railings"  },
    { id:"height",   label:"Height"    },
    { id:"code",     label:"Code Ref"  },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="shell">
        <div className="topbar">
          <div className="topbar-logo">Fence <span>&amp;</span> Stair Pro</div>
          <div className="topbar-badge">Toledo, OH</div>
        </div>
        <div className="tabs-bar">
          {tabs.map(t=>(
            <button key={t.id} className={`tab-btn${tab===t.id?" active":""}`} onClick={()=>setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="main">
          {tab==="picket"   && <PicketCalc/>}
          {tab==="stair"    && <StairCalc/>}
          {tab==="railings" && <RailingsTab/>}
          {tab==="height"   && <HeightCheck/>}
          {tab==="code"     && <CodeRef/>}
        </div>
      </div>
    </>
  );
}
