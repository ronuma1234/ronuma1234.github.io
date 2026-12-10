import CopyEmail from "./CopyEmail";
import { MailIcon, ProfileIcon, CodeIcon, ArrowIcon } from "./Icons";
import Motion from "./Motion";
import HeroFilm from "./HeroFilm";
import ScrollMotion from "./ScrollMotion";
import ThemeToggle from "./ThemeToggle";
// The SVG drawings in ./Portrait (Portrait, HeroScene) are kept so we can switch back.
const MAILTO = `mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Robert Onuma")}`;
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
import MorePoints from "./MorePoints";
import HighlightViz from "./HighlightViz";
import Reviews from "./Reviews";
import { DegreeTimeline, MscVenn, TrialResults } from "./FoundationViz";
import { profile, proof, chapters, aiCatches, skills, quotes, impact, howIWork, type Chapter } from "./data";

const SHOWN = 3;
const foundations = chapters[0];
const story = chapters.slice(1);

function Chips({ items, label, accentFirst = false }: { items: string[]; label: string; accentFirst?: boolean }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t, i) => <li key={t} className={accentFirst && i === 0 ? "acc" : undefined}>{t}</li>)}
    </ul>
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
        <MorePoints points={c.points} shown={SHOWN} />
        <Chips label="Tools and technologies" items={c.tags} />
        {c.approvalFlow && <ApprovalFlow />}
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
          <a href="#highlights">Highlights</a><a href="#impact">Impact</a><a href="#captify">Story</a><a href="#ai">AI</a>
          <a href="#proof">Proof</a><a href="#specs">Specs</a><a href="#next">Contact</a>
        </div>
        <ThemeToggle />
        <a className="pill" href={`mailto:${profile.email}`}>Email</a>
        <span className="progress" aria-hidden="true" />
      </nav>

      <main>
        <HeroFilm />

        <header className="hero" id="top">
          <p className="eyebrow">Available {profile.available}</p>
          <h1>Robert Onuma.</h1>
          <p className="tagline">I fix what others miss.</p>
          <p className="intro">I work where product, delivery and engineering meet, turning messy problems into shipped tools that pay back in money and time.</p>
          <div className="ctas">
            <a className="btn primary" href={MAILTO}><MailIcon />Email me</a>
            <a className="btn outline" href={profile.linkedin}><ProfileIcon />LinkedIn<ArrowIcon /></a>
            <a className="btn outline" href={profile.github}><CodeIcon />GitHub<ArrowIcon /></a>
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
                <div className={`tile hl-card rv${i === 3 ? " wide-text" : ""}`} key={p.label} style={{ ["--d" as string]: `${i * 0.08}s` }}>
                  {p.text
                    ? <b>{p.text}</b>
                    : <b data-to={p.to} data-pre={p.pre} data-suf={p.suf}>{(p.pre || "") + p.to + (p.suf || "")}</b>}
                  <span>{p.label}</span>
                  <HighlightViz i={i} />
                  <small>{p.from}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="impact" id="impact" aria-labelledby="impact-h">
          <div className="wrap">
            <p className="eyebrow rv">Where I make impact</p>
            <h2 id="impact-h" className="rv">Product. Delivery. Engineering.</h2>
            <div className="impact-grid">
              {impact.map((a, i) => (
                <div className="imp rv" key={a.h} style={{ ["--d" as string]: `${i * 0.08}s` }}>
                  <h3>{a.h}</h3>
                  <p className="k">{a.k}</p>
                  <ul>{a.i.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="how">
              <h3 className="rv">How I work.</h3>
              <dl className="how-grid">
                {howIWork.map((w) => (
                  <div className="how-item rv" key={w.h}>
                    <dt>{w.h}</dt>
                    <dd>{w.t}{w.by && <cite>{w.by}</cite>}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="built" id="foundations" aria-labelledby="built-h">
          <div className="wrap">
            <p className="eyebrow rv">Built on</p>
            <h2 id="built-h" className="rv">{foundations.title}</h2>
            <p className="lead rv">{foundations.lead}</p>
            <div className="b-grid">
              <div className="tile b-card rv"><b>First</b><span>BSc Computer Science, University of Liverpool, 2020–23. First-class honours.</span><DegreeTimeline /><span className="tile-links" /></div>
              <div className="tile b-card rv"><b>2 MScs</b><span>King&apos;s College London: Advanced Software Engineering, then Computational Finance. Both with Merit.</span><MscVenn /><span className="tile-links" /></div>
              <div className="tile b-card rv">
                <b>96%</b>
                <span>Backed SustainabilityCoin, the ERC20 token I built and tested in a 50-person randomised trial.</span>
                <TrialResults />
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
            <p className="rev-title">In their words.</p>
          </div>
          <Reviews items={[
            { ...quotes.main, ini: "TD" },
            { ...quotes.third, ini: "AD" },
            { ...quotes.second, ini: "AK" },
          ]} />
        </section>

        <section className="specs" id="specs" aria-labelledby="specs-h">
          <div className="wrap">
            <h2 id="specs-h" className="rv">Tech specs.</h2>
            <dl className="spec-list">
              {skills.map((s) => (
                <div className="spec rv" key={s.h}><dt>{s.h}</dt><dd>{s.i.join(", ")}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="next" id="next" aria-labelledby="next-h">
          <div className="wrap">
            <div className="mini">
              <picture>
                <source srcSet={`${BP}/robert-portrait.webp`} type="image/webp" />
                <img className="mini-photo" src={`${BP}/robert-portrait.jpg`} width={480} height={480} loading="lazy" alt="Robert Onuma in a light suit and dark-framed glasses" />
              </picture>
            </div>
            <h2 id="next-h">Available {profile.available}.</h2>
            <p className="tagline">Product, delivery or engineering. Permanent or contract.</p>
            <div className="ctas end">
              <a className="btn primary" href={MAILTO}><MailIcon />Email me</a>
              <CopyEmail email={profile.email} />
              <a className="btn outline" href={profile.linkedin}><ProfileIcon />LinkedIn<ArrowIcon /></a>
              <a className="btn outline" href={profile.github}><CodeIcon />GitHub<ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="foot">
        <p>Off the clock: sudoku, karaoke, and reading about game theory.</p>
        <p>© 2026 {profile.name}.</p>
      </footer>
      <Motion />
      <ScrollMotion />
    </>
  );
}
