import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogHighlights } from "@/content/blog-highlights";
import { posts } from "@/content/posts";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Homepage blog highlights. Renders nothing at all while content/posts.ts has
 * no posts, so no empty heading or placeholder ever appears.
 */
export default function BlogHighlights() {
  // Only genuine, already-published posts: anything dated in the future is skipped.
  const today = new Date().toISOString().slice(0, 10);
  const latest = posts
    .filter((post) => post.publishedAt <= today)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, blogHighlights.count);
  if (latest.length === 0) return null;

  return (
    <section
      id="journal-highlights"
      aria-labelledby="journal-highlights-heading"
      className="section-y overflow-x-clip"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <span className="text-botanical/80">{blogHighlights.eyebrow}</span>
            </p>
            <h2
              id="journal-highlights-heading"
              className="mt-6 text-4xl leading-[1.1] text-balance sm:text-5xl xl:text-6xl"
            >
              {blogHighlights.heading}
            </h2>
          </div>
          <Link
            href={blogHighlights.linkHref}
            className="group inline-flex items-center gap-3 self-start text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase sm:self-auto"
          >
            {blogHighlights.linkLabel}
            <span
              aria-hidden
              className="h-px w-8 bg-gold transition-all duration-500 ease-luxe group-hover:w-16"
            />
            <ArrowRight
              aria-hidden
              className="size-4 text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1"
            />
          </Link>
        </div>

        <ul className="mt-14 grid list-none gap-x-10 gap-y-12 p-0 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {latest.map((post, index) => (
            <li key={post.slug} className="border-t border-gold/60 pt-6">
              <article>
                <div className="flex items-baseline gap-4">
                  <span aria-hidden className="font-heading text-sm tracking-[0.2em] text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <time
                    dateTime={post.publishedAt}
                    className="text-[0.72rem] font-bold tracking-[0.2em] text-ink/70 uppercase"
                  >
                    {dateFormat.format(new Date(post.publishedAt))}
                  </time>
                </div>
                <h3 className="mt-5 text-2xl leading-snug text-botanical">{post.title}</h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-ink/80">{post.excerpt}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
