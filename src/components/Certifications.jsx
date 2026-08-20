import { useEffect, useRef, useState } from "react";
import { CERTIFICATIONS } from "../data/portfolioData";
import Icon from "./Icon";

function CertCard({ c, onClick, cardRef }) {
  return (
    <button
      ref={cardRef}
      onClick={onClick}
      className="group text-left glass-panel relative overflow-hidden p-5 transition-all hover:-translate-y-1.5 hover:border-cyan/40 hover:shadow-glow"
    >
      <div className="scanline-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-surface2">
        <img
          src={c.image}
          alt={`${c.name} certificate thumbnail`}
          loading="lazy"
          className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
        <span className="absolute top-2.5 right-2.5 rounded-full border border-emerald/40 bg-bg/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald backdrop-blur">
          {c.credentialUrl ? "Verified" : "Credential"}
        </span>
      </div>

      <div className="mt-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan/70">
          {c.provider}
        </p>
        <h3 className="mt-1.5 font-display text-base font-semibold text-ink-100 leading-snug">
          {c.name}
        </h3>
        <p className="mt-1.5 font-mono text-xs text-ink-500">{c.date}</p>
      </div>
    </button>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const openCert = (i, triggerEl) => {
    lastTriggerRef.current = triggerEl;
    setSelected(i);
  };

  const closeCert = () => {
    setSelected(null);
    lastTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (selected === null) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && closeCert();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const cert = selected !== null ? CERTIFICATIONS[selected] : null;

  const professional = CERTIFICATIONS.map((c, i) => ({ c, i })).filter(
    ({ c }) => c.tier === "professional",
  );

  const professionalCertificate = CERTIFICATIONS.map((c, i) => ({
    c,
    i,
  })).filter(({ c }) => c.tier === "professional-certificate");

  const training = CERTIFICATIONS.map((c, i) => ({ c, i })).filter(
    ({ c }) => c.tier === "training",
  );

  return (
    <section
      id="certifications"
      className="relative px-4 sm:px-6 py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-xl">
          <p className="eyebrow mb-3">03 · Evidence Vault</p>
          <h2 className="section-heading">Digital evidence vault</h2>
          <p className="mt-4 text-ink-300">
            {CERTIFICATIONS.length} credentials, archived and indexed.
          </p>
        </div>

        {professional.length > 0 && (
          <div className="mb-10">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald/80">
              Professional Certification
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {professional.map(({ c, i }) => (
                <CertCard
                  key={c.name}
                  c={c}
                  onClick={(e) => openCert(i, e.currentTarget)}
                />
              ))}
            </div>
          </div>
        )}

        {professionalCertificate.length > 0 && (
          <div className="mb-10">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/60">
              Professional Certificate
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {professionalCertificate.map(({ c, i }) => (
                <CertCard
                  key={c.name}
                  c={c}
                  onClick={(e) => openCert(i, e.currentTarget)}
                />
              ))}
            </div>
          </div>
        )}

        {training.length > 0 && (
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan/60">
              Learning Credentials
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {training.map(({ c, i }) => (
                <CertCard
                  key={c.name}
                  c={c}
                  onClick={(e) => openCert(i, e.currentTarget)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {cert && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
          onClick={closeCert}
          role="dialog"
          aria-modal="true"
          aria-label={cert.name}
        >
          <div
            className="glass-panel relative max-w-lg w-full overflow-hidden bg-surface/95 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              onClick={closeCert}
              className="absolute top-4 right-4 text-ink-500 hover:text-cyan transition-colors"
              aria-label="Close"
            >
              <Icon name="close" className="w-5 h-5" />
            </button>

            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
              <img
                src={cert.image}
                alt={`${cert.name} certificate`}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan/70">
              {cert.provider}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-ink-100">
              {cert.name}
            </h3>

            <div className="mt-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-ink-500">Issued</span>
                <span className="text-ink-100">{cert.date}</span>
              </div>
              {cert.credentialId && (
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-ink-500">Credential ID</span>
                  <span className="text-ink-100">{cert.credentialId}</span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Verify credential
                  <Icon name="external" className="w-4 h-4" />
                </a>
              )}
              <a href={cert.downloadUrl} download className="btn-secondary">
                <Icon name="download" className="w-4 h-4" />
                Download
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
