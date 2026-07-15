import Hero from "@/components/Hero";
import { Ledger, Footer, Reveal, CountUp } from "@/components/ui";
import { TransitionLink } from "@/components/Wipe";
import { cases } from "@/lib/cases";

export default function Home() {
  return (
    <>
      <Hero />
      <Ledger />

      <section className="band" id="work">
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>Selected work</h2>
            <span className="mono-label">03 case studies</span>
          </Reveal>
          <div className="cases">
            {cases.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.08}>
                <TransitionLink
                  href={`/work/${c.slug}`}
                  tag={`CASE STUDY ${c.index}`}
                  className="case"
                >
                  <>
                    <div className="case-metric">
                      <span className="num">
                        {c.cardMetric.countTo !== undefined ? (
                          <CountUp to={c.cardMetric.countTo} />
                        ) : (
                          c.cardMetric.num
                        )}
                        {c.cardMetric.suffix && <s>{c.cardMetric.suffix}</s>}
                      </span>
                      <span className="unit">{c.cardMetric.unit}</span>
                    </div>
                    <div>
                      <h3>{c.cardTitle}</h3>
                      <p>{c.cardBlurb}</p>
                      <p className="stack">{c.cardStack}</p>
                    </div>
                    <span className="arrow">→</span>
                  </>
                </TransitionLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="about" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="sec-head">
            <h2>From 4M payments a day to production GenAI</h2>
            <span className="mono-label">About</span>
          </Reveal>
          <div className="about-grid">
            <Reveal className="lede" as="p">
              I like systems where correctness matters, scale is real, and AI has to{" "}
              <em>earn trust</em> before it ships. Banking engineering is genuinely hard — and
              genuinely worth doing well.
            </Reveal>
            <Reveal delay={0.08}>
              <ul className="timeline">
                <li>
                  <span className="when">2024 — PRESENT</span>
                  <span className="what">PNC Bank · Software Engineer</span>
                  <span className="note">
                    Production GenAI, payments &amp; treasury platforms, 40+ ML models.
                  </span>
                </li>
                <li>
                  <span className="when">2022 — 2023</span>
                  <span className="what">Tata Consultancy Services · Software Engineer</span>
                  <span className="note">
                    Global banking &amp; insurance modernization, 9M events/month, early LLM PoCs.
                  </span>
                </li>
                <li>
                  <span className="when">2021 — 2022</span>
                  <span className="what">Paytm · Software Developer</span>
                  <span className="note">
                    4M payment requests/day, merchant platforms for 100K+ partners.
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <Reveal>
            <span className="mono-label">Contact</span>
            <h2>Let&rsquo;s build something reliable.</h2>
          </Reveal>
          <Reveal delay={0.08} as="p" className="sub">
            Open to Backend/Full-Stack, GenAI/ML Engineering, and Cloud Platform roles — especially
            where AI meets high-stakes systems.
          </Reveal>
          <Reveal delay={0.16}>
            <div className="contact-rows">
              <a className="contact-row" href="mailto:aashrithaatimyala@gmail.com">
                <span className="label">Email</span>
                <span className="value">aashrithaatimyala@gmail.com →</span>
              </a>
          
              <a className="contact-row" href="/resume.pdf" download>
                <span className="label">Resume</span>
                <span className="value">PDF, ONE CLICK →</span>
              </a>
              <a
                className="contact-row"
                href="https://www.linkedin.com/in/aashritha-atimyala/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="label">LinkedIn</span>
                <span className="value">/AASHRITHA-ATIMYALA →</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer right="BUILT WITH NEXT.JS + R3F · UNREASONABLE ATTENTION TO DETAIL" />
    </>
  );
}
