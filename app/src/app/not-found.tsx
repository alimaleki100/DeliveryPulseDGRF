export default function NotFound() {
  return (
    <main className="mx-auto max-w-[760px] px-[22px] pb-16 pt-7">
      <header className="border-b-[3px] border-[#141414] pb-3.5">
        <a href="/" className="text-xl font-extrabold tracking-tight">
          Delivery<span className="text-[#c81e1e]">Pulse</span>
        </a>
      </header>
      <p className="mt-11 text-xs font-bold uppercase tracking-[0.18em] text-[#c81e1e]">404</p>
      <h1 className="mb-4 mt-3.5 text-4xl font-bold tracking-tight">This page is stuck. Your project does not have to be.</h1>
      <a href="/" className="inline-block bg-[#141414] px-7 py-4 text-[17px] font-bold text-white hover:bg-[#c81e1e]">
        Start the free health check →
      </a>
    </main>
  );
}
