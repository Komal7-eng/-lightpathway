type PageHeaderProps = {
  eyebrow: string;
  title: string;
  intro?: string;
};

/** Page title block used at the top of inner pages. */
export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="container-page pt-32 pb-12 lg:pt-44">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
      {intro ? (
        <p className="mt-6 max-w-2xl text-lg text-ink/80">{intro}</p>
      ) : null}
      <div className="mt-10 h-px w-24 bg-gold" />
    </header>
  );
}
