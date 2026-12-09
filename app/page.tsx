import CopyEmail from "./CopyEmail";
import Motion from "./Motion";
import ThemeToggle from "./ThemeToggle";
import { profile, proof, chapters, caseStudy, aiCatches, skills, quotes, type Chapter } from "./data";

const SHOWN = 3;

function CaseStudy() {
  // TODO: once sanitised screenshots exist, list them in caseStudy.images (app/data.ts).
  if (caseStudy.images.length) {
    return (
      <figure className="case shots">
        {caseStudy.images.map((im) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />
        ))}
        <figcaption>{caseStudy.title}: {caseStudy.blurb}</figcaption>
      </figure>
    );
  }
  return (
    <div className="case soon" role="note" aria-label="Case study coming soon">
      <div className="chrome" aria-hidden="true"><i /><i /><i /><span>approval-workflow · sanitised preview</span></div>
      <div className="skel" aria-hidden="true">
        <div className="side"><b /><b /><b /><b /></div>
        <div className="body">
          <b className="w60" /><b className="w90" />
          <div className="cards"><b /><b /><b /></div>
          <b className="w80" /><b className="w40" />
        </div>
      </div>
      <div className="tag-soon">
        <span className="mono">Case study · coming soon</span>
        <strong>{caseStudy.title}</strong>
        <span>{caseStudy.blurb}</span>
      </div>
    </div>
  );
}

function ChapterBlock({ c }: { c: Chapter }) {
  const shown = c.points.slice(0, SHOWN), more = c.points.slice(SHOWN);
  return (
    <article className="ch" id={c.id} aria-labelledby={`${c.id}-t`}>
      <div className="num" aria-hidden="true"><span>{c.n}</span></div>
      <div className="ch-body">
        <p className="mono meta rv">
          <span>Ch.{c.n}</span> {c.where} <span className="sep">/</span> {c.role} <span className="sep">/</span> {c.when}
        </p>
        <h3 id={`${c.id}-t`} className="rv">{c.title}</h3>
        <p className="lead rv">{c.lead}</p>

        <div className="scope rv" aria-label={`Scope: ${c.scope}`}>
          <span className="mono">Scope</span>
          <div className="bar"><i style={{ ["--w" as string]: `${c.scale}%` }} /></div>
          <span className="scope-t">{c.scope}</span>
        </div>

        <dl className="stats rv">
          {c.stats.map((s) => (
            <div key={s.t}><dt>{s.v}</dt><dd>{s.t}</dd></div>
          ))}
        </dl>

        <ul className="pts rv">{shown.map((p) => <li key={p}>{p}</li>)}</ul>
        {more.length > 0 && (
          <details className="more">
            <summary><span className="o">Show {more.length} more</span><span className="c">Show less</span></summary>
            <ul className="pts">{more.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        )}

        <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
        {c.links && (
          <div className="btns small">
            {c.links.map((l) => <a key={l.href} className="btn ghost" href={l.href}>{l.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        )}
        {c.caseStudy && <CaseStudy />}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#log">Skip to the story</a>
      <nav aria-label="Sections">
        <a className="brand" href="#top">Robert Onuma<i aria-hidden="true">.</i></a>
        <div className="links">
          <a href="#log">Story</a><a href="#ai">AI</a><a href="#proof">Proof</a>
          <a href="#skills">Toolkit</a><a href="#next">Contact</a>
        </div>
        <ThemeToggle />
      </nav>

      <main>
        <header className="hero" id="top">
          <div className="grid-bg" aria-hidden="true" />
          <p className="mono eyebrow"><span className="dot" aria-hidden="true" />Available from {profile.available} · permanent or contract</p>
          <h1>I fix what others <em className="mark">miss<svg viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true"><path d="M8 40c30-30 150-36 196-14 14 7 10 22-20 27-50 9-150 8-170-6-12-9 6-22 40-26" /></svg></em>.</h1>
          <div className="btns">
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn ghost" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            <a className="btn ghost" href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
          <p className="intro">
            I&apos;m an AI product engineer working between product management and software engineering, building AI that pays back in money and time.
            Every fix so far has earned me a bigger problem: from one team&apos;s sales decks to an approval product used by the C&#8209;suite.
          </p>
        </header>

        <section className="proof-strip" aria-label="Headline results">
          {proof.map((p) => (
            <div className="pf" key={p.label}>
              {p.text
                ? <b className={p.text.length > 6 ? "long" : undefined}>{p.text}</b>
                : <b data-to={p.to} data-pre={p.pre} data-suf={p.suf}>{(p.pre || "") + p.to + (p.suf || "")}</b>}
              <span>{p.label}</span>
              <small className="mono">{p.from}</small>
            </div>
          ))}
        </section>

        <section className="log" id="log" aria-labelledby="log-h">
          <div className="sec-head">
            <p className="mono kicker">Mission log</p>
            <h2 id="log-h">Four chapters. Each fix earned a bigger problem.</h2>
          </div>
          <div className="chs">
            <div className="rail" aria-hidden="true"><i /></div>
            {chapters.map((c) => <ChapterBlock key={c.id} c={c} />)}
          </div>
        </section>

        <section className="ai" id="ai" aria-labelledby="ai-h">
          <div className="sec-head">
            <p className="mono kicker">How I work with AI</p>
            <h2 id="ai-h">AI builds fast. <em>I make sure it builds the right thing.</em></h2>
            <p className="sub">When AI agents plan a feature, they often invent a domain that works today but breaks the language the business already speaks. I review every plan and change against domain-driven design, and correct it before it ships.</p>
          </div>
          <div className="diffs">
            {aiCatches.map((d) => (
              <figure className="diff rv" key={d.ai}>
                <figcaption className="mono">{d.file}</figcaption>
                <pre><code>
                  <span className="del"><b>−</b> {d.ai}<em>AI&apos;s plan</em></span>
                  <span className="add"><b>+</b> {d.me}<em>my review</em></span>
                </code></pre>
                <p>{d.why}</p>
              </figure>
            ))}
          </div>
        </section>

        <section className="proof" id="proof" aria-labelledby="proof-h">
          <h2 id="proof-h" className="mono kicker">What people say</h2>
          <blockquote className="big rv">
            <p>{quotes.main.q}</p>
            <footer><strong>{quotes.main.who}</strong><span>{quotes.main.role}</span><span>{quotes.main.prev}</span></footer>
          </blockquote>
          <blockquote className="quote2 rv">
            <p>{quotes.second.q}</p>
            <footer><strong>{quotes.second.who}</strong><span>{quotes.second.role} · {quotes.second.prev}</span></footer>
          </blockquote>
        </section>

        <section className="skills" id="skills" aria-labelledby="skills-h">
          <div className="sec-head">
            <p className="mono kicker">Toolkit</p>
            <h2 id="skills-h">What I build with.</h2>
          </div>
          <div className="sk-grid">
            {skills.map((s) => (
              <div className="sk rv" key={s.h}>
                <h3 className="mono">{s.h}</h3>
                <ul>{s.i.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="next" id="next" aria-labelledby="next-h">
          <p className="mono kicker">Ch.05 · What&apos;s next</p>
          <h2 id="next-h">The space between product and engineering, <em>boosted by AI.</em></h2>
          <p className="sub">Available from {profile.available}, permanent or contract, based in {profile.location}. If you have a problem others keep missing, I&apos;d like to hear about it.</p>
          <div className="btns">
            <a className="btn accent" href={`mailto:${profile.email}`}>Email me</a>
            <CopyEmail email={profile.email} />
            <a className="btn ghost" href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="btn ghost" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mono addr">{profile.email}</p>
          <p className="fine">Off the clock: sudoku, karaoke, and reading about game theory. © 2026 {profile.name}</p>
        </section>
      </main>
      <Motion />
    </>
  );
}
