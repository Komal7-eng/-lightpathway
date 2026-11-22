/** Temporary note shown on pages that are built in a later phase. */
export default function PlaceholderNote({ phase }: { phase: string }) {
  return (
    <section className="container-page pb-24">
      <p className="border border-sage/60 px-5 py-4 text-sm text-ink/70">
        This page is a placeholder. Content is built in {phase}.
      </p>
    </section>
  );
}
