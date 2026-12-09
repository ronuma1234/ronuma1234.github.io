import CopyEmail from "./CopyEmail";
import Motion from "./Motion";
import ThemeToggle from "./ThemeToggle";
// The SVG drawings in ./Portrait (Portrait, HeroScene) are kept so we can switch back.
const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
// One-line switch: "colour" = colour sketch, "sketch" = ink outline only, "photo" = the original picture.
const ART = "colour" as "colour" | "sketch" | "photo";
const SCENE = "talking two colleagues through a plan at a meeting table with an open laptop. A whiteboard behind him lists initiatives and a quarterly roadmap.";
const art = {
  colour: { hero: "robert-colour", avatar: "robert-colour-avatar",
    heroAlt: `Colour sketch of Robert, in glasses and a navy quarter-zip, ${SCENE}`, avatarAlt: "Colour sketch of Robert Onuma" },
  sketch: { hero: "robert-sketch", avatar: "robert-sketch-avatar",
    heroAlt: `Ink sketch of Robert, in glasses and a quarter-zip, ${SCENE}`, avatarAlt: "Ink sketch of Robert Onuma" },
  photo: { hero: "robert-meeting", avatar: "robert-avatar",
    heroAlt: `Robert, in glasses and a navy quarter-zip, ${SCENE}`, avatarAlt: "Robert Onuma" },
}[ART];
import ApprovalFlow from "./ApprovalFlow";
import { profile, proof, chapters, caseStudy, aiCatches, skills, quotes, type Chapter } from "./data";

const SHOWN = 3;
const foundations = chapters[0];
const story = chapters.slice(1);

function More({ points }: { points: string[] }) {
  const shown = points.slice(0, SHOWN), more = points.slice(SHOWN);
  return (
    <div className="detail">
      <ul>{shown.map((p) => <li key={p}>{p}</li>)}</ul>
      {more.length > 0 && (
        <details className="more">
          <summary><span className="o">Show more</span><span className="c">Show less</span></summary>
          <ul>{more.map((p) => <li key={p}>{p}</li>)}</ul>
        </details>
      )}
    </div>
  );
}

function Chips({ items, label, accentFirst = false }: { items: string[]; label: string; accentFirst?: boolean }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t, i) => <li key={t} className={accentFirst && i === 0 ? "acc" : undefined}>{t}</li>)}
    </ul>
  );
}

function CaseTile() {
  // TODO: once sanitised screenshots exist, list them in caseStudy.images (app/data.ts).
  if (caseStudy.images.length) {
    return (
      <figure className="case shots rv">
        {caseStudy.images.map((im) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={im.src} src={im.src} alt={im.alt} loading="lazy" />
        ))}
        <figcaption>{caseStudy.title}. {caseStudy.blurb}</figcaption>
      </figure>
    );
  }
  return (
    <aside className="case rv" aria-label="Case study coming soon">
      <div className="case-copy">
        <p className="eyebrow">Case study</p>
        <h3>{caseStudy.title}.</h3>
        <p className="soon">Coming soon.</p>
        <p className="mute">{caseStudy.blurb}</p>
      </div>
      <div className="screen" aria-hidden="true">
        <div className="bar"><i /><i /><i /></div>
        <div className="ui"><b className="w40" /><b className="w70" /><div className="cards"><b /><b /><b /></div><b className="w90" /><b className="w60" /></div>
      </div>
    </aside>
  );
}

function Feature({ c, alt }: { c: Chapter; alt: boolean }) {
  return (
    <section className={`feature${alt ? " alt" : ""}`} id={c.id} aria-labelledby={`${c.id}-t`}>
      <div className="wrap">
        <p className="eyebrow rv">{c.where}</p>
        <div className="rv"><Chips label="Role and dates" items={[...c.role.split(" · "), c.when]} accentFirst /></div>
        <h2 id={`${c.id}-t`} className="rv">{c.title}</h2>
        <p className="lead rv">{c.lead}</p>
        <dl className="figs rv">
          {c.stats.map((s) => <div key={s.t}><dt>{s.v}</dt><dd>{s.t}</dd></div>)}
        </dl>
        <More points={c.points} />
        <Chips label="Tools and technologies" items={c.tags} />
        {c.caseStudy && <ApprovalFlow />}
        {c.caseStudy && <CaseTile />}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#highlights">Skip to content</a>
      <nav aria-label="Sections">
        <a className="brand" href="#top">Robert Onuma</a>
        <div className="links">
          <a href="#highlights">Highlights</a><a href="#captify">Story</a><a href="#ai">AI</a>
          <a href="#proof">Proof</a><a href="#specs">Specs</a><a href="#next">Contact</a>
        </div>
        <ThemeToggle />
        <a className="pill" href={`mailto:${profile.email}`}>Email</a>
      </nav>

      <main>
        <header className="hero" id="top">
          <p className="eyebrow">Available {profile.available}</p>
          <h1>Robert Onuma.</h1>
          <p className="tagline">I fix what others miss.</p>
          <p className="intro">AI product engineer, between product management and software engineering. I build AI that pays back in money and time.</p>
          <div className="ctas">
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <a className="link" href={profile.github}>GitHub <span aria-hidden="true">›</span></a>
            <a className="link" href={profile.linkedin}>LinkedIn <span aria-hidden="true">›</span></a>
          </div>
          <div className="stage">
            <picture>
              <source srcSet={`${BP}/${art.hero}.webp`} type="image/webp" />
              <img className={`hero-photo is-${ART}`} src={`${BP}/${art.hero}.jpg`} width={1536} height={1024} fetchPriority="high" alt={art.heroAlt} />
            </picture>
          </div>
        </header>

        <section className="highlights" id="highlights" aria-labelledby="hl-h">
          <div className="wrap">
            <h2 id="hl-h" className="rv">Highlights.</h2>
            <div className="hl-grid">
              {proof.map((p, i) => (
                <div className={`tile rv${i === 3 ? " wide-text" : ""}`} key={p.label} style={{ ["--d" as string]: `${i * 0.08}s` }}>
                  {p.text
                    ? <b>{p.text}</b>
                    : <b data-to={p.to} data-pre={p.pre} data-suf={p.suf}>{(p.pre || "") + p.to + (p.suf || "")}</b>}
                  <span>{p.label}</span>
                  <small>{p.from}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="built" id="foundations" aria-labelledby="built-h">
          <div className="wrap">
            <p className="eyebrow rv">Built on</p>
            <h2 id="built-h" className="rv">{foundations.title}</h2>
            <p className="lead rv">{foundations.lead}</p>
            <div className="b-grid">
              <div className="tile rv"><b>First</b><span>BSc Computer Science, University of Liverpool, 2020–23.</span></div>
              <div className="tile rv"><b>2 MScs</b><span>King&apos;s College London: Advanced Software Engineering (Merit), then Computational Finance (Merit).</span></div>
              <div className="tile rv">
                <b>96%</b>
                <span>backed launching SustainabilityCoin, the ERC20 token I built and tested in a 50-person randomised trial. 88% said they&apos;d act more sustainably.</span>
                <span className="tile-links">
                  {foundations.links?.map((l) => <a key={l.href} className="link" href={l.href}>{l.label} <span aria-hidden="true">›</span></a>)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {story.map((c, i) => <Feature key={c.id} c={c} alt={i % 2 === 1} />)}

        <section className="ai" id="ai" aria-labelledby="ai-h">
          <div className="wrap">
            <p className="eyebrow rv">How I work with AI</p>
            <h2 id="ai-h" className="rv">AI builds fast.<br />I make sure it builds the right&nbsp;thing.</h2>
            <p className="lead rv">AI agents planning a feature often invent a domain that works today but breaks the language the business already speaks. I review every plan and change against domain-driven design, and correct it before it ships.</p>
            <div className="catches">
              {aiCatches.map((d) => (
                <figure className="catch rv" key={d.ai}>
                  <div className="row"><span className="k">AI proposed</span><code className="del">{d.ai}</code></div>
                  <div className="row"><span className="k">Shipped</span><code className="add">{d.me}</code></div>
                  <figcaption>{d.why}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="proof" id="proof" aria-labelledby="proof-h">
          <div className="wrap">
            <h2 id="proof-h" className="eyebrow">What people say</h2>
            <figure className="quote rv">
              <blockquote><p>“{quotes.main.q}”</p></blockquote>
              <figcaption><strong>{quotes.main.who}</strong><span>{quotes.main.role}</span><span>{quotes.main.prev}</span></figcaption>
            </figure>
            <figure className="quote small rv">
              <blockquote><p>“{quotes.second.q}”</p></blockquote>
              <figcaption><strong>{quotes.second.who}</strong><span>{quotes.second.role}</span><span>{quotes.second.prev}</span></figcaption>
            </figure>
          </div>
        </section>

        <section className="specs" id="specs" aria-labelledby="specs-h">
          <div className="wrap">
            <h2 id="specs-h" className="rv">Tech specs.</h2>
            <dl className="spec-list">
              {skills.map((s) => (
                <div className="spec rv" key={s.h}><dt>{s.h}</dt><dd>{s.i.join(", ")}</dd></div>
              ))}
              <div className="spec rv"><dt>Based in</dt><dd>{profile.location}</dd></div>
            </dl>
          </div>
        </section>

        <section className="next" id="next" aria-labelledby="next-h">
          <div className="wrap">
            <div className="mini">
              <picture>
                <source srcSet={`${BP}/${art.avatar}.webp`} type="image/webp" />
                <img className={`mini-photo is-${ART}`} src={`${BP}/${art.avatar}.jpg`} width={400} height={400} loading="lazy" alt={art.avatarAlt} />
              </picture>
            </div>
            <h2 id="next-h">Available {profile.available}.</h2>
            <p className="tagline">Permanent or contract. Between product and engineering, boosted by AI.</p>
            <div className="ctas">
              <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
              <CopyEmail email={profile.email} />
              <a className="link" href={profile.linkedin}>LinkedIn <span aria-hidden="true">›</span></a>
              <a className="link" href={profile.github}>GitHub <span aria-hidden="true">›</span></a>
            </div>
            <p className="addr">{profile.email}</p>
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>Off the clock: sudoku, karaoke, and reading about game theory.</p>
        <p>© 2026 {profile.name}.</p>
      </footer>
      <Motion />
    </>
  );
}
