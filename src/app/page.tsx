import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { websiteJsonLd } from "@/lib/ld";
import { SITE_CONFIG } from "@/lib/site-config";
import { CountUp, HeroSlideshow, Reveal, type SlideItem } from "@/components/MotionPrimitives";

export default function HomePage() {
  const posts = getAllPosts();
  const featured = posts.slice(0, 6);
  const heroPost = posts[0];
  const lively = SITE_CONFIG.lively;

  const slides: SlideItem[] = featured.slice(0, 4).map((post) => ({
    src: post.image,
    alt: post.imageAlt,
    caption: `${post.title} · ${post.readTime}`,
    href: `/${SITE_CONFIG.postRoute}/${post.slug}`,
  }));

  const marqueeText = posts.map((p) => p.title.toUpperCase()).join("  ·  ") + "  ·  ";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
      />

      <section className="hero lively-hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <p className="kicker fade-up" style={{ animationDelay: "0.05s" }}>
                {lively.eyebrow} · <CountUp target={posts.length} /> guides
              </p>
              <h1 className="fade-up" style={{ animationDelay: "0.12s" }}>
                {lively.headline} <em>{lively.accent}</em>
              </h1>
              <p className="lede hero-lede fade-up" style={{ animationDelay: "0.2s" }}>
                {lively.promise}
              </p>
              <div className="lively-stats fade-up" style={{ animationDelay: "0.26s" }} aria-label="Site highlights">
                <span><strong><CountUp target={posts.length} /></strong> guides</span>
                <span><strong><CountUp target={SITE_CONFIG.categories.length} /></strong> collections</span>
                <span><strong>Step-by-step</strong> format</span>
                <span><strong>{SITE_CONFIG.pinterest}</strong> on Pinterest</span>
              </div>
              <form action={`/${SITE_CONFIG.postRoute}`} method="get" className="search-row fade-up" style={{ animationDelay: "0.32s" }}>
                <input type="search" name="q" placeholder="Search guides, checklists, templates..." aria-label="Search guides" />
                <button type="submit" className="btn-primary">Search</button>
              </form>
              <div className="lively-chips fade-up" style={{ animationDelay: "0.38s" }}>
                {SITE_CONFIG.categories.slice(0, 3).map((cat) => (
                  <Link key={cat.slug} href={`/category/${cat.slug}`}>{cat.name}</Link>
                ))}
              </div>
            </div>

            <HeroSlideshow slides={slides} ariaLabel="Featured guides" />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <section className="lively-strip" aria-label="Featured guides">
        <div className="wrap lively-strip-grid">
          {featured.slice(0, 4).map((post) => (
            <Link key={post.slug} href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="lively-strip-item">
              <Image src={post.image} alt={post.imageAlt} width={800} height={600} />
              <span>{post.category}</span>
              <strong>{post.title}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2>Browse by Category</h2>
              <Link href={`/${SITE_CONFIG.postRoute}`}>View all <CountUp target={posts.length} /> guides →</Link>
            </div>
            <div className="grid-cats lively-cats">
              {SITE_CONFIG.categories.map((cat) => {
                const catPost = posts.find((p) => p.categorySlug === cat.slug) ?? heroPost;
                return (
                  <Link key={cat.slug} href={`/category/${cat.slug}`} className="cat-tile lively-cat">
                    {catPost && <Image src={catPost.image} alt="" width={800} height={500} />}
                    <strong>{cat.name}</strong>
                    <span>Explore guides &amp; checklists</span>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section lively-latest">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2>Latest Guides</h2>
              <Link href={`/${SITE_CONFIG.postRoute}`}>See full archive →</Link>
            </div>
            <div className="grid-3">
              {featured.map((post) => (
                <article key={post.slug} className="card lively-card">
                  <Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`} className="lively-card-img">
                    <Image src={post.image} alt={post.imageAlt} width={1200} height={800} />
                    <span className="lively-card-badge">{post.readTime}</span>
                  </Link>
                  <div className="card-body">
                    <span className="card-cat">{post.category}</span>
                    <h3><Link href={`/${SITE_CONFIG.postRoute}/${post.slug}`}>{post.title}</Link></h3>
                    <p>{post.excerpt}</p>
                    {post.keyFacts.length > 0 && (
                      <div className="lively-facts">
                        {post.keyFacts.slice(0, 2).map((f) => (
                          <span key={f.label}>{f.label}: <strong>{f.value}</strong></span>
                        ))}
                      </div>
                    )}
                    <div className="card-meta">{post.readTime} · Updated {post.updatedAt}</div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="lively-method">
        <div className="wrap">
          <Reveal>
            <p className="kicker lively-method-kicker">{SITE_CONFIG.niche}</p>
            <h2>{lively.methodTitle}</h2>
            <p className="lively-method-intro">{lively.methodIntro}</p>
            <div className="lively-steps">
              {lively.steps.map((step, i) => (
                <div key={step.title} className="lively-step">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap lively-about">
          <div className="lively-about-img">
            <Image src={lively.gallery[1].src} alt={lively.gallery[1].alt} width={1200} height={900} />
            <p>{lively.gallery[1].caption}</p>
          </div>
          <div className="tool-box">
            <h2>About {SITE_CONFIG.brand}</h2>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>{SITE_CONFIG.aboutSummary}</p>
            <p style={{ color: "var(--muted)", marginBottom: "14px" }}>{SITE_CONFIG.honestyNote}</p>
            <Link href="/about" className="btn-secondary">Read Editorial Standards</Link>
          </div>
        </div>
      </section>
    </>
  );
}
