import { SITE, SOCIAL_LINKS } from "../data/portfolioData";
import Icon from "./Icon";

const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE.email
)}`;

const conversationUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE.email
)}&su=${encodeURIComponent("SOC Analyst Opportunity — Grishank Dubey")}&body=${encodeURIComponent(
  "Hello Grishank,\n\nI came across your portfolio and would like to discuss a SOC Analyst opportunity.\n\n"
)}`;

export default function Contact() {
  return (
    <section id="contact" className="relative px-4 sm:px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-4xl">
        <div className="glass-panel relative overflow-hidden p-8 sm:p-14 text-center">
          <div className="scanline-overlay" />

          <p className="eyebrow mb-4">07 · Secure Channel</p>

          <h2 className="section-heading">Open a secure channel</h2>

          <p className="mt-4 max-w-lg mx-auto text-ink-300">
            Open to SOC Analyst roles. Choose a channel below to reach me
            directly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_LINKS.map((s) => {
              const href =
                s.icon === "mail"
                  ? gmailComposeUrl
                  : s.href;

              return (
                <a
                  key={s.label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Icon name={s.icon} className="w-4 h-4" />
                  {s.label}
                </a>
              );
            })}
          </div>

          <div className="mt-10">
            <a
              href={conversationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-7 py-3.5"
            >
              Start a Conversation
              <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="net" className="w-3.5 h-3.5" />
              {SITE.location}
            </span>

            <span className="inline-flex items-center gap-1.5 text-emerald">
              <span className="status-dot" />
              {SITE.statusMessage}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}