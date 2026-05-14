export default function Home() {
  return (
    <main className="min-h-dvh bg-[#fbf6ed] text-[#241f1a]">
      <section className="mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-5 py-6">
        <header className="flex items-center justify-between">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#81624a]">
            Overlap
          </div>
          <div className="rounded-full border border-[#d8c7b3] px-3 py-1 text-xs font-medium text-[#5b493b]">
            MVP pantry
          </div>
        </header>

        <div className="flex flex-1 flex-col justify-center gap-8 py-16">
          <div className="space-y-5">
            <p className="text-sm font-medium text-[#8a3b2f]">
              Hello Overlap
            </p>
            <h1 className="text-5xl font-semibold leading-[0.95]">
              Find the friend you both know.
            </h1>
            <p className="max-w-sm text-lg leading-7 text-[#5f5248]">
              A real-time guessing game where yes/no questions reveal the
              shared people hiding in your friend group.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {["Ask", "Answer", "Guess"].map((step) => (
              <div
                key={step}
                className="rounded-lg border border-[#decfbd] bg-[#fffaf2] px-3 py-4 text-center text-sm font-semibold shadow-sm"
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#decfbd] pt-4 text-sm leading-6 text-[#6f5b4b]">
          Slice 1 is live when this page loads on your phone. Next slice adds
          magic-link sign-in.
        </footer>
      </section>
    </main>
  );
}
