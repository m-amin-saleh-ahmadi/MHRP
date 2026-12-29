'use client';

import { useState } from "react";

export default function NotFound() {
  const [annualProbability, setAnnualProbability] = useState("2");
  const [exposure, setExposure] = useState("10000000");
  const [damageRatio, setDamageRatio] = useState("25");
  const [result, setResult] = useState(null);

  function calculate() {
    const p = Number(annualProbability);
    const v = Number(exposure);
    const d = Number(damageRatio);
    if (![p, v, d].every(Number.isFinite) || p < 0 || p > 100 || v < 0 || d < 0 || d > 100) {
      setResult({ error: "Enter valid values: probabilities and damage ratio 0–100%; exposed value ≥ 0." });
      return;
    }
    const conditionalLoss = v * d / 100;
    const expectedAnnualLoss = (p / 100) * conditionalLoss;
    setResult({ conditionalLoss, expectedAnnualLoss });
  }

  const fmt = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  const pathways = [
    ["MHRP Home", "https://m-amin-saleh-ahmadi.github.io/MHRP/"],
    ["Singular PINN + Statistical Risk Engine", "https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/"],
    ["Advanced Resilience Lab", "https://m-amin-saleh-ahmadi.github.io/MHRP/advanced-resilience-lab.html"],
    ["SDE · Structural Decision Engineering", "https://m-amin-saleh-ahmadi.github.io/MHRP/sde/"],
    ["Engineering Handbook", "https://m-amin-saleh-ahmadi.github.io/MHRP/engineering-handbook.html"],
    ["MHRP Planning Guide", "https://m-amin-saleh-ahmadi.github.io/MHRP/mhrp-planning-guide.html"],
    ["M.A.S.A. Main Portal", "https://m-amin-saleh-ahmadi.github.io/"]
  ];

  return (
    <main className="mhrp-not-found">
      <style>{`
        .mhrp-not-found{max-width:1120px;margin:0 auto;padding:clamp(22px,5vw,58px) 18px 70px;color:#eaf3fb}
        .mhrp-not-found .eyebrow{font:800 11px/1.5 ui-monospace,monospace;letter-spacing:.15em;color:#57d2c0}
        .mhrp-not-found h1{font-size:clamp(30px,5vw,48px);line-height:1.12;margin:10px 0}
        .mhrp-not-found p{color:#a9bdcf;max-width:850px}
        .mhrp-not-found .code{font:800 20px ui-monospace,monospace;color:#edc477}
        .mhrp-not-found .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin-top:22px}
        .mhrp-not-found .panel{background:linear-gradient(145deg,#12283d,#0d1b2c);border:1px solid #29465b;border-radius:15px;padding:19px;min-width:0}
        .mhrp-not-found h2{font-size:19px;margin:0 0 10px}
        .mhrp-not-found .formula{font:13px/1.8 ui-monospace,monospace;background:#091827;border:1px solid #2c4a60;padding:10px;border-radius:9px;color:#b8eff0;overflow-wrap:anywhere}
        .mhrp-not-found .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}
        .mhrp-not-found label{font-size:12px;color:#c4d5e1}
        .mhrp-not-found input{display:block;width:100%;margin-top:5px;padding:10px;border:1px solid #3a566e;border-radius:8px;background:#081522;color:white;font:inherit}
        .mhrp-not-found button{border:1px solid #4d9fb0;border-radius:8px;padding:10px 15px;background:#17465a;color:#effcff;font-weight:750;cursor:pointer}
        .mhrp-not-found .result{margin-top:13px;padding:13px;border:1px solid #31566a;border-radius:10px;background:#0a1a2a}
        .mhrp-not-found .result strong{display:block;font:750 22px ui-monospace,monospace;color:#72d4dc;overflow-wrap:anywhere}
        .mhrp-not-found .result small{display:block;color:#a9bdcf}
        .mhrp-not-found .routes{display:grid;gap:9px}
        .mhrp-not-found a{color:#a9e8ed;text-decoration:none}
        .mhrp-not-found a:hover{text-decoration:underline}
        .mhrp-not-found .route{display:block;padding:10px 12px;border:1px solid #29465b;border-radius:9px;background:#0c1c2d}
        .mhrp-not-found .note{font-size:12px;color:#edcf93;margin-top:14px}
        @media(max-width:760px){.mhrp-not-found .grid{grid-template-columns:1fr}}
        @media(max-width:460px){.mhrp-not-found .fields{grid-template-columns:1fr}}
      `}</style>
      <section>
        <div className="code">404 · ROUTE RECOVERY</div>
        <div className="eyebrow">MULTI-HAZARD RISK PLANNING · RESILIENCE ENGINEERING</div>
        <h1>This MHRP page could not be found.</h1>
        <p>The requested route is not available in this deployment. Continue through the verified MHRP modules below, or use the scenario-level expected annual loss calculator on this page.</p>
      </section>
      <div className="grid">
        <section className="panel">
          <div className="eyebrow">RISK ANALYTICS · SCREENING CALCULATOR</div>
          <h2>Scenario-level expected annual loss</h2>
          <div className="formula">EAL = pannual × Vexposed × fdamage</div>
          <div className="fields">
            <label>Annual exceedance probability (%)<input type="number" min="0" max="100" step="any" value={annualProbability} onChange={(e) => setAnnualProbability(e.target.value)} /></label>
            <label>Exposed asset value (currency)<input type="number" min="0" step="any" value={exposure} onChange={(e) => setExposure(e.target.value)} /></label>
            <label>Conditional damage ratio (%)<input type="number" min="0" max="100" step="any" value={damageRatio} onChange={(e) => setDamageRatio(e.target.value)} /></label>
          </div>
          <button type="button" onClick={calculate}>Calculate expected annual loss</button>
          <div className="result" aria-live="polite">
            {result?.error ? <span role="alert">{result.error}</span> : result ? <>
              <small>Conditional loss if this scenario occurs</small><strong>{fmt(result.conditionalLoss)}</strong>
              <small>Scenario expected annual loss</small><strong>{fmt(result.expectedAnnualLoss)} / year</strong>
            </> : <small>Enter values and calculate. Example defaults are provided.</small>}
          </div>
          <p className="note">Single-scenario screening estimate. For multi-hazard totals, account for event dependence, mutual exclusivity, cascading pathways, exposure overlap and loss correlation before aggregation. This calculator is not a validated catastrophe model or a substitute for project-specific risk assessment.</p>
        </section>
        <section className="panel">
          <div className="eyebrow">RECOVER · NAVIGATE · CONTINUE</div>
          <h2>Verified MHRP destinations</h2>
          <div className="routes">
            {pathways.map(([label, href]) => <a className="route" href={href} key={href}>{label} ↗</a>)}
          </div>
          <p className="note">Check spelling, letter case, trailing slash and file extension. GitHub Pages paths are case-sensitive. If an internal link brought you here, the referring page should be corrected at source.</p>
        </section>
      </div>
    </main>
  );
}
