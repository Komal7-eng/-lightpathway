import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { journalPage } from "@/content/journal-page";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((x) => x.slug === slug);
  if (!post) notFound();
  return (
    <main className="container-page pt-32 pb-24 lg:pt-44 lg:pb-32">
      <article className="mx-auto max-w-2xl">
        <time dateTime={post.publishedAt} className="text-sm tracking-[0.15em] text-ink/70 uppercase">
          {new Date(post.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
        </time>
        <h1 className="mt-4 text-4xl text-balance sm:text-5xl">{post.title}</h1>
        <div className="mt-8 h-px w-24 bg-gold" />
        <div className="mt-10 space-y-6 text-lg leading-8 text-ink/85">
          {(post.body ?? [post.excerpt]).map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <p className="mt-14">
          <Link href="/journal" className="inline-flex min-h-11 items-center text-[0.72rem] font-bold tracking-[0.2em] text-botanical uppercase underline decoration-gold underline-offset-8">
            {journalPage.backLabel}
          </Link>
        </p>
      </article>
    </main>
  );
}
