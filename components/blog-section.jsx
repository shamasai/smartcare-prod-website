import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import blogFallback from "../public/smartcare_blog1.jpg";

/**
 * A clean one-line summary for a post.
 *
 * `short_desc` is edited by hand and has been used as a scratchpad — several
 * posts carry "Target Keywords: …" notes, and one just repeats its own title.
 * Anything that looks like scaffolding is ignored in favour of an excerpt from
 * the article itself, so the homepage cannot publish an editor's notes.
 */
export function blogExcerpt(post, limit = 160) {
  const summary = String(post?.short_desc || "").trim();
  const body = String(post?.des || "").replace(/\s+/g, " ").trim();
  const title = String(post?.title || "").trim().toLowerCase();

  const looksLikeNotes =
    /^target keywords?/i.test(summary) ||
    /^(meta|seo|keywords?|notes?)\s*[:\-]/i.test(summary) ||
    // a summary that is just the headline again adds nothing
    (summary && title.startsWith(summary.replace(/\.{2,}$/, "").toLowerCase()));

  const source = summary && !looksLikeNotes ? summary : body;
  if (!source) return "";
  if (source.length <= limit) return source;

  // Cut on a sentence if there is one, otherwise on a word.
  const window = source.slice(0, limit);
  const sentenceEnd = Math.max(
    window.lastIndexOf(". "),
    window.lastIndexOf("? "),
    window.lastIndexOf("! "),
  );
  if (sentenceEnd > limit * 0.5) return window.slice(0, sentenceEnd + 1);
  return `${window.slice(0, window.lastIndexOf(" "))}…`;
}

/** Rough reading time from the post body; hidden when there is no body yet. */
function readingTime(text) {
  const words = String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  if (!words) return null;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

/**
 * Homepage blog section: one large image-led featured post beside a compact
 * list of previous posts.
 *
 * `blogs` is the raw `blogs` table rows — undefined while loading.
 */
export function BlogSection({ blogs }) {
  const featured = blogs?.[0];
  const previous = blogs?.slice(1) ?? [];
  const featuredReadTime = featured && readingTime(featured.des);

  return (
    <section className="w-full bg-gradient-to-b from-brand-blue/10 to-brand-blue/5 py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div>
          <div className="text-[13px] font-semibold tracking-[0.12em] text-brand-red">
            HEALTH INSIGHTS
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.02em] sm:text-4xl md:text-[40px]">
            From our blog
          </h2>
        </div>

        {!blogs ? (
          <div className="py-12 text-center text-gray-500">Loading blogs...</div>
        ) : blogs.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No blog posts available at the moment.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            {/* Featured (latest) post */}
            <Link
              href={`/blogs/${featured.id}`}
              className="relative block min-h-[320px] overflow-hidden rounded-2xl md:min-h-[420px]"
            >
              <Image
                src={featured.img || blogFallback}
                alt={featured.title || "Blog image"}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,18,28,0.9)_0%,rgba(8,18,28,0.35)_55%,rgba(8,18,28,0.05)_100%)]" />

              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2.5 p-5 md:p-7">
                <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-[#cfe8f7]">
                  <span className="rounded-full bg-white/[0.18] px-2.5 py-[3px] font-medium backdrop-blur-sm">
                    Featured
                    {featured.category ? ` · ${featured.category}` : ""}
                  </span>
                  {featuredReadTime ? <span>{featuredReadTime}</span> : null}
                </div>
                <h3 className="font-montserrat text-xl font-bold leading-[1.25] text-white md:text-[26px]">
                  {featured.title}
                </h3>
                <p className="line-clamp-2 max-w-[560px] text-[14.5px] leading-[1.6] text-[#d7e3ee]">
                  {blogExcerpt(featured)}
                </p>
              </div>
            </Link>

            {/* Previous posts. `min-w-0` lets the column shrink to its 1fr
                share instead of being widened by long post titles. */}
            <div className="flex min-w-0 flex-col gap-3.5">
              <span className="text-[13px] font-semibold tracking-[0.1em] text-muted-foreground">
                PREVIOUS POSTS
              </span>

              {previous.map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.id}`}
                  className="flex items-center gap-4 rounded-xl border border-[#e5e9f0] bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
                >
                  <div className="min-w-0">
                    <h4 className="line-clamp-2 font-poppins text-[15.5px] font-semibold leading-[1.35] text-[#0a0f1a]">
                      {post.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-muted-foreground">
                      {blogExcerpt(post, 120)}
                    </p>
                  </div>
                  <ChevronRight className="ml-auto h-[18px] w-[18px] shrink-0 text-brand-blue" />
                </Link>
              ))}

              {previous.length === 0 ? (
                <p className="py-8 text-center text-gray-500">
                  No previous posts available
                </p>
              ) : null}
            </div>
          </div>
        )}

        {/* Kept from the old section: the only internal link to /blogs on the
            homepage, so the blog index stays crawlable from here. */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/blogs"
            className="inline-flex items-center rounded-md border border-brand-blue px-6 py-2.5 text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            View All Blogs <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
