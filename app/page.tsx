import WaitlistForm from "./components/WaitlistForm";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-10 sm:py-16">
      {/* Nav */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--accent)] text-base">
            🧁
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Crave Cupcakes
          </span>
        </div>
        <a
          href="#signup"
          className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
        >
          Join the list →
        </a>
      </header>

      {/* Hero */}
      <section className="mt-20 sm:mt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-white px-3 py-1 text-xs text-[color:var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
          New flavors weekly · Local pickup & delivery
        </span>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Fresh-baked cupcakes,{" "}
          <span className="text-[color:var(--accent-hover)]">straight to your inbox.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[color:var(--muted)] sm:text-xl">
          Join the Crave list for new flavors, weekly specials, and first dibs on
          holiday boxes. Plus, <span className="font-medium text-[color:var(--foreground)]">10% off your first order</span> when you sign up.
        </p>

        <div id="signup" className="mt-10 scroll-mt-24">
          <WaitlistForm compact />
        </div>
      </section>

      {/* What you get */}
      <section className="mt-28 grid gap-6 sm:mt-36 sm:grid-cols-3">
        {[
          {
            emoji: "🧁",
            title: "New drops first",
            body: "Be the first to hear when a new flavor hits the case. Limited batches sell out fast.",
          },
          {
            emoji: "💌",
            title: "Weekly sweet specials",
            body: "One short email a week. Our favorite specials, local pickup windows, no spam.",
          },
          {
            emoji: "🎉",
            title: "Holiday pre-orders",
            body: "Lock in your Valentine's, Mother's Day, and holiday boxes before they're gone.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl border border-[color:var(--border)] bg-white p-6 shadow-sm"
          >
            <div className="mb-3 text-2xl">{f.emoji}</div>
            <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
              {f.body}
            </p>
          </div>
        ))}
      </section>

      {/* Full signup CTA */}
      <section
        id="full-signup"
        className="mt-28 rounded-2xl border border-[color:var(--border)] bg-white p-8 shadow-sm sm:mt-36 sm:p-12"
      >
        <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
          Tell us what you love.
        </h2>
        <p className="mt-3 max-w-xl text-[color:var(--muted)]">
          Drop your info and we&rsquo;ll send your 10% off code within the hour.
          Know your favorite flavor? We&rsquo;ll let you know the moment it&rsquo;s back.
        </p>
        <div className="mt-6">
          <WaitlistForm />
        </div>
      </section>

      <footer className="mt-24 flex flex-col items-start justify-between gap-2 border-t border-[color:var(--border)] pt-6 text-xs text-[color:var(--muted)] sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Crave Cupcakes</span>
        <span>Baked fresh daily · @cravecupcakes</span>
      </footer>
    </main>
  );
}
