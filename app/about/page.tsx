export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-[var(--brass)]">
        Our story
      </p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">
        Crafted for the shelf, not the splash.
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-[var(--ink-muted)]">
        <p>
          Quack &amp; Co. began as a quiet rebellion against bright plastic
          novelty. We treat the rubber duck as a small sculpture — weighted,
          glazed, and finished with the same care you would expect from a
          ceramic atelier.
        </p>
        <p>
          Every Classic piece is cast in small batches. Limited Editions are
          numbered. Custom commissions let collectors specify color, finish,
          accessories, and engraving — then see the result before it ships.
        </p>
        <p>
          We are not a toy store. We are the Bentley of rubber ducks.
        </p>
      </div>
    </div>
  );
}
