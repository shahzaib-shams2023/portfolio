import type { CSSProperties } from "react";
import { contact, identity } from "@/lib/content";
import { storyChapters } from "@/lib/story";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { ExternalArrow } from "@/components/Swatches";

const chapter = storyChapters[8];

export function ContactChapter() {
  return (
    <section
      id="contact"
      data-chapter-index={chapter.index}
      className="chapter chapter--model-right chapter--contact"
      style={{ "--chapter-accent": chapter.state.color } as CSSProperties}
      aria-labelledby="contact-title"
    >
      <div className="container chapter__inner">
        <div className="chapter__content">
          <p className="chapter-kicker" data-reveal>
            Chapter {chapter.state.index}
            <span> — {chapter.state.label}</span>
          </p>
          <h2 id="contact-title" className="chapter-title" data-reveal>
            Let&apos;s build something
            <br />
            <em>built to last.</em>
          </h2>
          <p className="chapter-lead" data-reveal>
            {identity.availability} Tell me what you&apos;re building, where it
            needs to go, and what &ldquo;done&rdquo; looks like.
          </p>

          <div className="contact-channels" data-reveal>
            <a className="contact-channel" href={`mailto:${contact.email}`}>
              <span className="mono">Email</span>
              <strong>{contact.email}</strong>
              <ExternalArrow />
            </a>
            <a className="contact-channel" href={contact.phoneHref}>
              <span className="mono">Phone</span>
              <strong>{contact.phone}</strong>
              <ExternalArrow />
            </a>
            <a
              className="contact-channel"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mono">LinkedIn</span>
              <strong>{contact.linkedinHandle}</strong>
              <ExternalArrow />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <div className="contact-channel contact-channel--static">
              <span className="mono">Location</span>
              <strong>{contact.location}</strong>
              <small>Remote-friendly · PKT (UTC+5)</small>
            </div>
          </div>

          <CopyEmail email={contact.email} />

          <div data-reveal>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
