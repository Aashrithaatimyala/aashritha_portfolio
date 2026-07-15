import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cases, getCase } from "@/lib/cases";
import { Footer, Reveal, CountUp, Magnetic } from "@/components/ui";
import { TransitionLink } from "@/components/Wipe";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCase(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Aashritha Atimyala`,
    description: cs.cardBlurb,
  };
}

const slugify = (label: string) =>
  "cs-" + label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCase(slug);
  if (!cs) notFound();

  const next = getCase(cs.nextSlug)!;

  return (
    <>
      <div className="cs-hero">
        <div className="wrap">
          <TransitionLink href="/" tag="SELECTED WORK" anchor="work" className="back">
            ← All work
          </TransitionLink>
          <p className="eyebrow">
            Case study {cs.index} · {cs.org}
          </p>
          <h1>{cs.title}</h1>
          <div className="metric-strip">
            {cs.metrics.map((m) => (
              <div className="m" key={m.unit}>
                <span className="num">
                  {m.countTo !== undefined ? <CountUp to={m.countTo} /> : m.num}
                  {m.suffix && <s>{m.suffix}</s>}
                </span>
                <span className="unit">{m.unit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cs-body">
        <div className="wrap cs-grid">
          <ul className="cs-toc">
            {cs.blocks.map((b) => (
              <li key={b.label}>
                <a href={`#${slugify(b.label)}`}>{b.label}</a>
              </li>
            ))}
          </ul>
          <div>
            {cs.blocks.map((b) => (
              <Reveal key={b.label} className="cs-block">
                <div id={slugify(b.label)}>
                  <span className="mono-label">{b.label}</span>
                  {b.kind === "text" &&
                    b.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                  {b.kind === "list" && (
                    <>
                      {b.intro && <p>{b.intro}</p>}
                      <ul>
                        {b.items.map((item, i) => (
                          <li key={i}>
                            {item.strong && <strong>{item.strong} </strong>}
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {b.kind === "flow" && (
                    <>
                      <p>{b.intro}</p>
                      <div className="rag-flow">
                        {b.steps.map((s) => (
                          <div className="rag-step" key={s.label}>
                            {s.label}
                            <small>{s.note}</small>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </Reveal>
            ))}

            <Reveal className="cs-block">
              <p className="cs-stack">{cs.stack}</p>
            </Reveal>

            <div className="cs-next">
              <Magnetic>
                <TransitionLink
                  href={`/work/${next.slug}`}
                  tag={`CASE STUDY ${next.index}`}
                  className="btn-ghost"
                >
                  Next: {next.cardTitle} →
                </TransitionLink>
              </Magnetic>
              <Magnetic>
                <TransitionLink href="/" tag="CONTACT" anchor="contact" className="btn-primary">
                  Let&rsquo;s talk
                </TransitionLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <Footer right={`CASE STUDY ${cs.index} / 03`} />
    </>
  );
}
