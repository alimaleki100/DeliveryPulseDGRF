'use client';

import React, { useMemo, useState } from 'react';
import { track } from '@vercel/analytics';
import {
  GovernanceMode, ProjectScores, ProductScores,
  calculateDualModeDGRF, getDimensionsForEvaluation,
} from '@/lib/engine/dual-mode-engine';
import { Lang, QUESTIONS, UI, VERDICTS } from '@/lib/plain-copy';

// Defaults for the simplified flow (phase picker removed):
// project = 'live' (in-flight wording), product = 'discovery'.
const PHASE: Record<GovernanceMode, string> = { project: 'live', product: 'discovery' };
const PAPER = 'https://pmworldjournal.com/article/diagnosing-project-delivery-risk';
type Screen = 'home' | 'context' | 'quiz' | 'result';

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<GovernanceMode>('project');
  const [answers, setAnswers] = useState<(number | null)[]>(Array(10).fill(null));
  const [step, setStep] = useState(0);
  const [lead, setLead] = useState({ name: '', email: '', company: '' });
  const [leadState, setLeadState] = useState<'idle' | 'sending' | 'ok' | 'fail'>('idle');
  const [copied, setCopied] = useState(false);
  const [brief, setBrief] = useState<any>(null);
  const [briefState, setBriefState] = useState<'idle' | 'loading' | 'fail'>('idle');

  const t = UI[lang];
  const rtl = lang === 'fa';
  const questions = QUESTIONS[mode][lang];

  const evaluation = useMemo(() => {
    if (answers.some((a) => a === null)) return null;
    const gov = getDimensionsForEvaluation(mode, PHASE[mode], 'gov');
    const del = getDimensionsForEvaluation(mode, PHASE[mode], 'del');
    const val = (dims: typeof gov, dimIdx: number, ansIdx: number) => dims[dimIdx].options[answers[ansIdx] as number].value;
    const projectScores = {
      d1: val(gov,0,0), d2: val(gov,1,1), d3: val(gov,2,2), d4: val(gov,3,3), d5: val(gov,4,4),
      o1: val(del,0,5), o2: val(del,1,6), o3: val(del,2,7), o4: val(del,3,8), o5: val(del,4,9),
      p1: 0, p2: 0, p3: 0, p4: 0, p5: 0,
    } as ProjectScores;
    const productScores = {
      g1: val(gov,0,0), g2: val(gov,1,1), g3: val(gov,2,2), g4: val(gov,3,3), g5: val(gov,4,4),
      p1: val(del,0,5), p2: val(del,1,6), p3: val(del,2,7), p4: val(del,3,8), p5: val(del,4,9),
    } as ProductScores;
    return calculateDualModeDGRF(mode, PHASE[mode], projectScores, productScores);
  }, [answers, mode]);

  const top3 = useMemo(() => {
    if (!evaluation) return [];
    return evaluation.dimensionBreakdown
      .map((d, i) => ({ ...d, idx: i }))
      .sort((a, b) => b.normPercent - a.normPercent)
      .slice(0, 3);
  }, [evaluation]);

  function chooseMode(m: GovernanceMode) {
    setMode(m); setAnswers(Array(10).fill(null)); setStep(0); setScreen('quiz');
    track('check_context', { mode: m });
  }
  function answer(level: number) {
    const next = [...answers]; next[step] = level; setAnswers(next);
    if (step < 9) setStep(step + 1);
    else { setScreen('result'); track('check_completed', { mode }); }
    window.scrollTo(0, 0);
  }
  function restart() {
    setAnswers(Array(10).fill(null)); setStep(0); setBrief(null);
    setBriefState('idle'); setLeadState('idle'); setScreen('home');
  }

  const summaryText = evaluation
    ? `DeliveryPulse result — ${VERDICTS[lang][evaluation.quadrant.id].name}\n` +
      `${t.govRisk}: ${evaluation.totalGov} · ${t.delRisk}: ${evaluation.totalDel}\n` +
      top3.map((d, i) => `${i + 1}. ${questions[d.idx].exposure} — ${questions[d.idx].action}`).join('\n') +
      `\nhttps://pulse.alimaleki.cz`
    : '';

  function download() {
    const blob = new Blob([summaryText], { type: 'text/markdown' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'deliverypulse-result.md'; a.click();
    URL.revokeObjectURL(a.href); track('result_downloaded');
  }

  async function generateBrief() {
    if (!evaluation) return;
    setBriefState('loading');
    try {
      const res = await fetch('/api/diagnose', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ evaluation }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      setBrief(data.brief); setBriefState('idle'); track('brief_generated');
    } catch { setBriefState('fail'); }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!evaluation) return;
    setLeadState('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...lead, role: '', programName: mode,
          quadrantId: evaluation.quadrant.id,
          govScore: evaluation.totalGov, delScore: evaluation.totalDel,
          message: summaryText,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setLeadState('ok'); track('lead_submitted');
    } catch { setLeadState('fail'); }
  }

  const qNum = screen === 'context' ? 1 : step + 2;

  return (
    <div dir={rtl ? 'rtl' : 'ltr'} className={rtl ? 'font-fa' : ''}>
      <div className="mx-auto max-w-[760px] px-[22px] pb-16 pt-7">
        <header className="flex items-baseline justify-between border-b-[3px] border-[#141414] pb-3.5">
          <div className="text-xl font-extrabold tracking-tight">Delivery<span className="text-[#c81e1e]">Pulse</span></div>
          <div className="text-[13px] text-neutral-500">
            <button onClick={() => setLang('en')} className={lang === 'en' ? 'font-bold text-[#141414]' : ''}>EN</button>
            {' · '}
            <button onClick={() => setLang('fa')} className={lang === 'fa' ? 'font-bold text-[#141414]' : ''}>فارسی</button>
          </div>
        </header>

        {screen === 'home' && (
          <main>
            <p className="mt-11 text-xs font-bold uppercase tracking-[0.18em] text-[#c81e1e]">{t.eyebrow}</p>
            <h1 className="mb-[18px] mt-3.5 text-[clamp(34px,7vw,56px)] font-bold leading-[1.02] tracking-tight">{t.h1}</h1>
            <p className="max-w-[34em] text-lg leading-relaxed text-neutral-800">{t.lede}</p>
            <div className="my-[30px] flex flex-wrap gap-7 border-y border-neutral-300 py-[18px]">
              <div><b className="block text-[22px]">10</b><span className="text-[13px] text-neutral-500">{t.f1}</span></div>
              <div><b className="block text-[22px]">~4 min</b><span className="text-[13px] text-neutral-500">{t.f2}</span></div>
              <div><b className="block text-[22px]">{t.instant}</b><span className="text-[13px] text-neutral-500">{t.f3}</span></div>
            </div>
            <button onClick={() => { setScreen('context'); track('check_started'); }}
              className="bg-[#141414] px-7 py-4 text-[17px] font-bold text-white hover:bg-[#c81e1e]">{t.start}</button>
            <p className="mt-3 text-[13px] text-neutral-500">{t.who}</p>
            <div className="mt-11 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#141414] font-extrabold text-white">AM</div>
              <p className="text-sm leading-relaxed text-neutral-800">
                {t.author} <a className="text-[#c81e1e] underline" href={PAPER} target="_blank" rel="noreferrer">PM World Journal</a> (Dec 2026).
                <br /><a className="text-[#c81e1e] underline" href="https://alimaleki.cz">alimaleki.cz</a>
              </p>
            </div>
          </main>
        )}

        {(screen === 'context' || screen === 'quiz') && (
          <main>
            <div className="mb-2 mt-9 h-1.5 bg-neutral-300">
              <div className="h-full bg-[#c81e1e] transition-all" style={{ width: `${(qNum / 11) * 100}%` }} />
            </div>
            <div className="flex justify-between text-[13px] text-neutral-500">
              <span>{t.question} {qNum} {t.of} 11</span>
              <span>{screen === 'context' ? t.about : questions[step].topic}</span>
            </div>
            {screen === 'context' ? (
              <>
                <h2 className="mb-2 mt-[22px] text-[clamp(24px,5vw,34px)] font-bold leading-tight tracking-tight">{t.whatWorking}</h2>
                <p className="mb-[22px] leading-relaxed text-neutral-600">{t.wording}</p>
                <Option title={t.aProject} sub={t.aProjectS} onClick={() => chooseMode('project')} />
                <Option title={t.aProduct} sub={t.aProductS} onClick={() => chooseMode('product')} />
                <Back label={t.back} onClick={() => setScreen('home')} />
              </>
            ) : (
              <>
                <h2 className="mb-2 mt-[22px] text-[clamp(24px,5vw,34px)] font-bold leading-tight tracking-tight">{questions[step].q}</h2>
                <p className="mb-[22px] leading-relaxed text-neutral-600">{t.closest}</p>
                {questions[step].options.map((opt, i) => (
                  <Option key={i} title={opt.t} sub={opt.s} selected={answers[step] === i} onClick={() => answer(i)} />
                ))}
                <Back label={t.back} onClick={() => (step === 0 ? setScreen('context') : setStep(step - 1))} />
              </>
            )}
          </main>
        )}

        {screen === 'result' && evaluation && (
          <main>
            <p className="mt-11 text-xs font-bold uppercase tracking-[0.18em] text-[#c81e1e]">{t.yourResult}</p>
            <div className="my-7 border-[3px] border-[#141414] bg-white p-6">
              <p className="text-[13px] font-bold uppercase tracking-[0.15em] text-[#c81e1e]">
                {VERDICTS[lang][evaluation.quadrant.id].name}
              </p>
              <p className="mt-2 text-xl font-bold leading-snug">{VERDICTS[lang][evaluation.quadrant.id].line}</p>
              <div className="mt-4 flex gap-9">
                <div><b className="block text-4xl">{evaluation.totalGov}</b><span className="text-[13px] text-neutral-500">{t.govRisk}</span></div>
                <div><b className="block text-4xl">{evaluation.totalDel}</b><span className="text-[13px] text-neutral-500">{t.delRisk}</span></div>
              </div>
              <p className="mt-3 text-[13px] text-neutral-500">{t.lowerBetter}</p>
            </div>

            <h2 className="text-2xl font-bold tracking-tight">{t.top3}</h2>
            {top3.map((d, i) => (
              <div key={d.code} className="border-t border-neutral-300 py-4">
                <b className="text-[17px]">{i + 1} · {questions[d.idx].exposure}</b>
                <p className="mt-1.5 leading-relaxed text-neutral-700">{questions[d.idx].action}</p>
              </div>
            ))}

            <p className="mt-4 text-sm">
              <button onClick={download} className="text-[#c81e1e] underline">{t.download}</button>
              {' · '}
              <button onClick={async () => { await navigator.clipboard.writeText(summaryText); setCopied(true); }}
                className="text-[#c81e1e] underline">{copied ? t.copied : t.copy}</button>
            </p>

            <div className="mt-10 border-t border-neutral-300 pt-6">
              {!brief && (
                <button onClick={generateBrief} disabled={briefState === 'loading'}
                  className="border-[1.5px] border-[#141414] px-5 py-3 font-bold hover:bg-[#141414] hover:text-white disabled:opacity-50">
                  {briefState === 'loading' ? t.aiLoading : t.aiBtn}
                </button>
              )}
              <p className="mt-2 text-[13px] text-neutral-500">{briefState === 'fail' ? t.aiFail : t.aiNote}</p>
              {brief && (
                <div className="mt-4 space-y-4 leading-relaxed text-neutral-800">
                  <p><b>{brief.triageLead?.headline}</b><br />{brief.triageLead?.diagnosticSummary}</p>
                  <p><b>{brief.recoveryArchitect?.headline}</b><br />
                    {brief.recoveryArchitect?.seventyTwoHourMandate?.action}<br />
                    <i>{brief.recoveryArchitect?.seventyTwoHourMandate?.deliverable}</i></p>
                  {(['thirtyDay', 'sixtyDay', 'ninetyDay'] as const).map((k) => (
                    <ul key={k} className="list-disc ps-5">
                      {(brief.recoveryArchitect?.interventionBlueprint?.[k] || []).map((x: string, i: number) => <li key={i}>{x}</li>)}
                    </ul>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-9 bg-[#141414] p-7 text-white">
              <h2 className="text-2xl font-bold tracking-tight">{t.leadH}</h2>
              <p className="mb-[18px] mt-2 leading-relaxed text-neutral-300">{t.leadP}</p>
              {leadState === 'ok' ? <p className="font-bold">{t.leadOk}</p> : (
                <form onSubmit={submitLead}>
                  <input required placeholder={t.name} value={lead.name}
                    onChange={(e) => setLead({ ...lead, name: e.target.value })}
                    className="mb-2.5 w-full p-3.5 text-base text-[#141414]" />
                  <input required type="email" placeholder={t.email} value={lead.email}
                    onChange={(e) => setLead({ ...lead, email: e.target.value })}
                    className="mb-2.5 w-full p-3.5 text-base text-[#141414]" />
                  <input required placeholder={t.company} value={lead.company}
                    onChange={(e) => setLead({ ...lead, company: e.target.value })}
                    className="mb-2.5 w-full p-3.5 text-base text-[#141414]" />
                  <button disabled={leadState === 'sending'}
                    className="w-full bg-[#c81e1e] px-7 py-4 text-[17px] font-bold text-white disabled:opacity-50">
                    {leadState === 'sending' ? t.sending : t.send}
                  </button>
                  {leadState === 'fail' && <p className="mt-3 text-sm text-red-300">{t.leadFail}</p>}
                </form>
              )}
              <p className="mt-3 text-[13px] text-neutral-400">
                {t.privacyLine} <a href="/privacy" className="underline">{t.privacy}</a>
              </p>
            </div>
            <Back label={t.again} onClick={restart} />
          </main>
        )}

        <footer className="mt-12 border-t border-neutral-300 pt-4 text-[13px] leading-relaxed text-neutral-500">
          {t.footer} · <a className="underline" href="https://alimaleki.cz">alimaleki.cz</a>
          {' · '}<a className="underline" href="/privacy">{t.privacy}</a>
        </footer>
      </div>
    </div>
  );
}

function Option({ title, sub, onClick, selected }: { title: string; sub: string; onClick: () => void; selected?: boolean }) {
  return (
    <button onClick={onClick}
      className={`mb-2.5 block w-full border-[1.5px] bg-white p-4 text-start text-base leading-relaxed hover:border-[#141414] ${selected ? 'border-[#c81e1e]' : 'border-[#d8d4cc]'}`}>
      <b className="block">{title}</b>
      <span className="text-sm text-neutral-500">{sub}</span>
    </button>
  );
}
function Back({ label, onClick }: { label: string; onClick: () => void }) {
  return <button onClick={onClick} className="mt-3.5 text-sm text-neutral-500">{label}</button>;
}
