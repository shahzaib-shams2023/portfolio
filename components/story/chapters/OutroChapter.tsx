import type { CSSProperties } from "react";
import { contact, identity, navItems } from "@/lib/content";
import { storyChapters } from "@/lib/story";
import { ExternalArrow } from "@/components/Swatches";

const chapter = storyChapters[9];

export function OutroChapter() {
  return (
    <section
      id="connect"
      data-chapter-index={chapter.index}
      className="chapter chapter--outro chapter--model-right"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="connect-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="connect-title" className="outro-title" data-reveal>
            Say <em>hello.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            The door is open. Whether it&apos;s a product to launch, a system to
            untangle, or a team to level up — I&apos;d like to hear about it.
          </p>
          <div className="outro-links" data-reveal>
            <a href={`mailto:${contact.email}`}>
              <span className="mono">Email</span>
              <strong>{contact.email}</strong>
              <ExternalArrow />
            </a>
            <a href={contact.phoneHref}>
              <span className="mono">Phone</span>
              <strong>{contact.phone}</strong>
              <ExternalArrow />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mono">LinkedIn</span>
              <strong>{contact.linkedinHandle}</strong>
              <ExternalArrow />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <p className="outro-availability mono" data-reveal>
            {identity.location} · {identity.experience} · {identity.availability}
          </p>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="brand" href="#top" aria-label="Shahzaib Shams — back to top">
            <span className="brand__mark" aria-hidden="true">
              SS
            </span>
            <span className="brand__text">
              <span className="brand__name">Shahzaib Shams</span>
              <span className="brand__role">Senior Full-Stack Engineer</span>
            </span>
          </a>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__meta mono">
            <span>© {new Date().getFullYear()} Shahzaib Shams · Karachi, Pakistan</span>
            <span>Designed &amp; built with Next.js · Three.js · GSAP</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
