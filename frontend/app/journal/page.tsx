import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { posts } from "@/content/posts";
import { journalPage } from "@/content/journal-page";

export const metadata: Metadata = {
  title: journalPage.metaTitle,
  description: journalPage.metaDescription,
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function Page() {
  const sorted = [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <main>
      <PageHeader {...journalPage.header} />
      <section aria-label="Articles" className="container-page pb-24 lg:pb-32">
        {sorted.length === 0 ? (
          <div className="border-y border-gold/50 py-16 text-center">
            <h2 className="text-3xl text-botanical">{journalPage.empty.title}</h2>
            <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-ink/80">{journalPage.empty.text}</p>
          </div>
        ) : (
          <ul className="list-none border-t border-gold/50 p-0">
            {sorted.map((post) => (
              <li key={post.slug} className="border-b border-gold/50 py-10">
                <Link href={`/journal/${post.slug}`} className="group grid gap-y-3 lg:grid-cols-12 lg:gap-x-12">
                  <time dateTime={post.publishedAt} className="text-sm tracking-[0.15em] text-ink/70 uppercase lg:col-span-3">{fmt(post.publishedAt)}</time>
                  <div className="lg:col-span-8">
                    <h2 className="text-3xl text-botanical group-hover:underline decoration-gold underline-offset-8">{post.title}</h2>
                    <p className="mt-3 max-w-2xl text-lg leading-8 text-ink/80">{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
