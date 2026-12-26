// Dated, reviewed CGM summary (aggregate values only). Raw medical exports remain private.
(()=>{
'use strict';
const review = {
  "date": "26 Dec 2026",
  "version": "2.11.4",
  "provider": "Dexcom ONE+",
  "reportWindow": "28 Sep–26 Dec 2026 (90 days)",
  "rawThrough": "26 Dec 2026, 15:05 GMT",
  "official": {
    "tir": 85,
    "mean": 7.7,
    "gmi": 6.6,
    "cv": 27.3,
    "sensorActive": 97.7,
    "high": 14,
    "low": "1% (rounded; <1% very low)"
  },
  "raw": {
    "n": 25215,
    "tir": 85.71,
    "mean": 7.74,
    "cv": 27.35,
    "gmi": 6.64,
    "low": 1.24,
    "veryLow": 0.46,
    "high": 13.05,
    "veryHigh": 0.75
  },
  "sensitivity": {
    "n": 25131,
    "tir": 86.0,
    "mean": 7.75,
    "cv": 27.04,
    "gmi": 6.65,
    "low": 0.91,
    "veryLow": 0.14,
    "high": 13.09,
    "veryHigh": 0.75
  },
  "flaggedReadings": 84,
  "priorWindow": "29 Nov–12 Dec 2026",
  "recentWindow": "13–26 Dec 2026 (26 Dec partial)",
  "prior": {
    "n": 3886,
    "tir": 85.33,
    "mean": 7.44,
    "cv": 29.03,
    "gmi": 6.52,
    "low": 3.96,
    "veryLow": 2.19,
    "high": 10.71,
    "veryHigh": 0.46
  },
  "priorAdjusted": {
    "n": 3802,
    "tir": 87.22,
    "mean": 7.56,
    "cv": 27.07,
    "gmi": 6.56,
    "low": 1.84,
    "veryLow": 0.05,
    "high": 10.94,
    "veryHigh": 0.47
  },
  "recent": {
    "n": 3631,
    "tir": 91.82,
    "mean": 6.79,
    "cv": 27.18,
    "gmi": 6.23,
    "low": 2.37,
    "veryLow": 0.44,
    "high": 5.81,
    "veryHigh": 0.0
  },
  "mealCount": 100,
  "contextCount": 5,
  "fullMealCount": 195,
  "fullContextCount": 13,
  "recentMealCount": 1,
  "recentClarityMealCount": 0,
  "recentClarityFastActingCount": 1,
  "recentClarityBasalCount": 7,
  "priorReview": "13 Dec 2026"
};
const {official:o,raw:r,sensitivity:a,prior:p,priorAdjusted:pa,recent:n}=review;
const set=(id,h)=>{const el=document.getElementById(id);if(el)el.innerHTML=h};
const pct=x=>Number(x).toFixed(1)+'%';
const number=x=>Number(x).toFixed(2);
const signal=(label,value)=>`<div class="signal"><span>${label}</span><strong>${value}</strong></div>`;
const badge=(kind,cls,text)=>`<div class="learnItem"><span class="evidence ${cls}">${kind}</span><strong>${text}</strong></div>`;
const chips=x=>`<span class="chip">TIR ${pct(x.tir)}</span><span class="chip">Avg ${number(x.mean)}</span><span class="chip">GMI ${pct(x.gmi)}</span><span class="chip">CV ${pct(x.cv)}</span>`;
set('uploadedReview',`<strong>Latest uploaded review – ${review.date}</strong><div class="sectionNote">${review.provider} · ${review.reportWindow} · three-file verified upload; not a live CGM feed.</div>
<div class="signalGrid">${signal('Clarity time in range',o.tir+'%')}${signal('Average glucose',o.mean+' mmol/L')}${signal('GMI',o.gmi+'%')}${signal('CV',o.cv+'%')}${signal('Sensor active (AGP)',o.sensorActive+'%')}</div>
<div class="learning good"><strong>Recent fortnight compared with preceding fortnight (CSV-derived)</strong><br>${review.recentWindow}: ${pct(n.tir)} in range vs ${pct(p.tir)} for ${review.priorWindow}; average ${number(n.mean)} vs ${number(p.mean)} mmol/L. Prior TIR excluding the documented sensor interval is ${pct(pa.tir)}. Recent time below 3.9 is ${number(n.low)}%, including ${number(n.veryLow)}% below 3.0; these readings warrant individual review. The recent final day is partial.</div>
<div class="reassure"><strong>90-day raw report and separate sensitivity check</strong><br>Official Clarity results above stay unchanged. ${r.n.toLocaleString()} raw CGM readings give ${number(r.tir)}% TIR; excluding only ${review.flaggedReadings} identified 3 Dec overnight sensor-failure readings gives ${number(a.tir)}% TIR, mean ${number(a.mean)}, CV ${number(a.cv)}%. Time below 3.9 is ${number(r.low)}% raw / ${number(a.low)}% adjusted. No other lows are automatically removed.</div>
<div class="learning info"><strong>Data coverage and ICR interpretation</strong><br>${review.mealCount} app meals and ${review.contextCount} context records fall in the 90-day window. Only ${review.recentMealCount} app meal falls in the latest fortnight; Clarity has ${review.recentClarityMealCount} logged meals and ${review.recentClarityFastActingCount} fast-acting entry in that period. Sparse or unmatched entries are not proof of missed food/injections. No new clean evidence to change the working 1:15 benchmark or insulin settings.</div>
<div class="sectionNote">Raw CGM coverage through ${review.rawThrough}. Categorical Low values represented as 2.2 mmol/L only for numeric checks. Current active review source remains Dexcom; switch to Libre has not been confirmed. <a href="https://www.dexcom.com/en-GB/faqs/sensor-vs-meter-readings" target="_blank" rel="noopener noreferrer">Dexcom sensor guidance</a></div>`);
set('uploadedGoals',`<div class="sectionNote">Generic Clarity AGP reference bands for Type 1/Type 2, not individualized Type 3c targets. The 90-day Clarity summary and CSV-derived figures are labelled separately.</div><div class="goalGrid"><div class="goalItem">Clarity TIR ${o.tir}% · reference &gt;70%</div><div class="goalItem">CV ${o.cv}% · reference &lt;36%</div><div class="goalItem">Mean ${o.mean} mmol/L · reference &lt;8.5</div><div class="goalItem">GMI ${o.gmi}% · reference &lt;7% (not lab HbA1c)</div><div class="goalItem">Recent recorded TBR &lt;3.9: ${number(n.low)}% · reference &lt;4%</div><div class="goalItem">Recent recorded TBR &lt;3.0: ${number(n.veryLow)}% · reference &lt;1%</div><div class="goalItem">Recent TAR &gt;10: ${number(n.high)}% · reference &lt;25%</div><div class="goalItem">Recent TAR &gt;13.9: ${number(n.veryHigh)}% · reference &lt;5%</div></div><div class="sectionNote">The known 3 Dec sensor-error interval is separately excluded only in the sensitivity analysis; review other low readings on their own evidence and follow the agreed diabetes-team plan.</div>`);
set('uploadedLearning',badge('ANALYSIS RULE','ev-rule',`Keep the ${review.reportWindow} Clarity report intact. The ${review.flaggedReadings}-reading 3 Dec overnight interval is treated as reported sensor failure only in a separate sensitivity check.`)+badge('LIKELY','ev-likely',`Recent glucose exposure above range is lower: ${number(n.high)}% vs ${number(p.high)}% previously. The final day is partial; this is a descriptive observation, not a treatment conclusion.`)+badge('UNDER INVESTIGATION','ev-investigate',`Recent CGM lows remain: ${number(n.low)}% below 3.9, ${number(n.veryLow)}% below 3.0. Confirm unexpected lows using the agreed meter-check approach; do not automatically classify them as sensor errors.`)+badge('ANALYSIS RULE','ev-rule',`One recent app meal and incomplete Clarity meal/insulin logs are unsuitable for judging an ICR change. Keep 1:15 as a working benchmark. Assess delayed rises over 4–6 hours, with confounders and low exposure.`));
const history=document.getElementById('reviewTimeline');if(history)history.insertAdjacentHTML('afterbegin',`<div class="review"><div class="reviewDate">${review.date} · ${review.reportWindow}</div><div class="reviewMetrics">${chips(o)}</div><div class="sectionNote">Official Clarity 90-day values; recent CSV TIR ${pct(n.tir)} vs prior ${pct(p.tir)}. Sensor-failure sensitivity kept separate. This is an overlapping review, not additive data.</div></div>`);
const versions=document.getElementById('reviewVersions');if(versions)versions.insertAdjacentHTML('afterbegin',`<div class="versionItem"><strong>v${review.version} – ${review.date} review</strong><p>Refreshed progress, goal references, learning, timeline, review protocol, version history and live-data availability states. Dated review vs live source separated. CGM-tab opening triggers the same accessible refresh button. No insulin calculation or dose-setting change.</p></div>`);
set('uploadedProtocol','<strong>Standard complete review requires all three files:</strong><br>1. Provider report PDF<br>2. Provider raw glucose CSV<br>3. ICR Meal Dashboard CSV<br><br>Preserve overlapping readings without double-counting; retain source, date coverage and documented sensor exceptions. Dexcom remains the current source; Libre migration is pending confirmation and export validation.');
set('liveReviewContext',`Uploaded-review context (${review.date}): the documented 3 Dec sensor failure is excluded only in its separate interval-level sensitivity check. Live Nightscout cards analyse their actual rolling source history, not the uploaded CSV or PDF.`);
})();
