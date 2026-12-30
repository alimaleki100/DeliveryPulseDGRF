import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy — DeliveryPulse',
  description: 'How DeliveryPulse handles your answers and contact details.',
  alternates: { canonical: 'https://pulse.alimaleki.eu/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-[760px] px-[22px] pb-16 pt-7">
      <header className="border-b-[3px] border-[#141414] pb-3.5">
        <a href="/" className="text-xl font-extrabold tracking-tight">
          Delivery<span className="text-[#c81e1e]">Pulse</span>
        </a>
      </header>
      <h1 className="mb-4 mt-11 text-4xl font-bold tracking-tight">Privacy</h1>
      <div className="space-y-4 leading-relaxed text-neutral-800">
        <p><b>Your answers stay in your browser.</b> The health check runs entirely on your device. Nothing you answer is sent anywhere unless you choose to send it.</p>
        <p><b>If you send your result to Ali,</b> the form (your name, work email, company, and your result summary) is emailed to Ali Maleki via Formspree, a form-delivery service. It is used only to reply to you. No newsletter, no sharing with third parties for marketing, and you can ask for it to be deleted at any time by replying to his email.</p>
        <p><b>The optional AI brief</b> sends your scores and answer levels to a server endpoint that generates the brief (using Google Gemini when configured). It does not include your name, email or company.</p>
        <p><b>Analytics:</b> this site uses Vercel Analytics, which counts page views and a few anonymous funnel events (check started/completed, result downloaded, brief generated, form submitted) without cookies and without identifying you. The same funnel steps are also counted anonymously on our own server (event name and check type only — no cookies, no IP address, no identifiers) so we can see whether the check is being used.</p>
        <p>Questions: <a className="text-[#c81e1e] underline" href="https://alimaleki.cz">alimaleki.cz</a></p>
      </div>
    </main>
  );
}
