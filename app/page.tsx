import CopyEmail from "./CopyEmail";
import { profile, figures, timeline, jobs, skills, education, quotes } from "./data";

const START = 2020, END = 2027, SPAN = END - START;
const pos = (y: number, m: number) => ((y + (m - 1) / 12 - START) / SPAN) * 100;
const linkedinShort = profile.linkedin.replace("https://www.", "");
const githubShort = profile.github.replace("https://", "");

function Timeline() {
  const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
  return (
    <div className="tl" role="img" aria-label="Timeline: BSc Computer Science Oct 2020 to Jun 2023, MSc Advanced Software Engineering Sep 2023 to Sep 2024, MSc Computational Finance Sep 2024 to Sep 2025, Captify Jan to Sep 2025, Foresight Group Oct 2025 to Feb 2026, Checkout.com Apr 2026 to present.">
      <div className="row">
        <div className="who" />
        <div className="axis">
          {years.map((y) => (
            <span key={y} style={{ left: `${pos(y, 1)}%` }}>{y === 2027 ? "" : y}</span>
          ))}
        </div>
      </div>
      {timeline.map((r, i) => {
        const l = pos(...r.a);
        const w = pos(r.b[0], r.b[1] + 1) - l;
        return (
          <div className="row" key={r.n}>
            <div className="who">{r.n}<em>{r.s}</em></div>
            <div className="track">
              <i className={r.k} style={{ left: `${l}%`, width: `${w}%`, animationDelay: `${i * 0.08}s` }} />
            </div>
          </div>
        );
      })}
      <div className="key">
        <span><i style={{ background: "var(--slate)" }} />Study</span>
        <span><i style={{ background: "var(--red)" }} />Work</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <nav aria-label="Sections">
        <div className="wrap">
          <a className="tab" href="#top">RO</a>
          <div className="links">
            <a href="#impact">Impact</a><a href="#work">Experience</a><a href="#project">Project</a>
            <a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="band hero" id="top"><div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">AI Engineer <span>·</span> AI Product Engineer at Checkout.com <span>·</span> London</p>
        <div className="hgrid">
          <div className="intro">
            <p>I build the AI tools and automations that let operations teams run themselves: approval workflows, AI-powered intake and planning, and data pipelines that replace manual work and outside vendors.</p>
            <p>Right now I&apos;m an AI Product Engineer (contract) at Checkout.com, shipping full-stack products in TypeScript, Next.js, PostgreSQL and AWS Bedrock. Before that I was the founding data analyst at Foresight Group and a junior insights analyst at Captify. I hold a first-class BSc in Computer Science and two MScs from King&apos;s College London, in Advanced Software Engineering and Computational Finance.</p>
          </div>
          <aside className="contact" aria-label="Contact details">
            <dl>
              <dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              <dt>LinkedIn</dt><dd><a href={profile.linkedin}>{linkedinShort}</a></dd>
              <dt>GitHub</dt><dd><a href={profile.github}>{githubShort}</a></dd>
              <dt>Based in</dt><dd>{profile.location}</dd>
              <dt>Looking for</dt><dd>{profile.lookingFor}</dd>
            </dl>
            <CopyEmail email={profile.email} linkedin={profile.linkedin} github={profile.github} />
          </aside>
        </div>
      </div></header>

      <section className="band figs" id="impact"><div className="wrap">
        <h2>What the work changed</h2>
        <p className="lede">Results from the last two years, as measured by the teams I built for.</p>
        <div className="fgrid">
          {figures.map((f) => (
            <div className="f" key={f.v + f.c}><b>{f.v}</b><span>{f.t}</span><small>{f.c}</small></div>
          ))}
        </div>
      </div></section>

      <section className="band" id="work"><div className="wrap">
        <h2>Experience</h2>
        <p className="lede">Study and work since 2020, drawn to scale. The two overlap in 2025, when I joined Captify while finishing my second MSc.</p>
        <Timeline />
        {jobs.map((j) => (
          <article className="job-card" key={j.o}>
            <div className="meta">
              <h3>{j.r}</h3><strong>{j.o}</strong>{j.d} · {j.p}{j.x && <><br />{j.x}</>}
            </div>
            <div>
              <ul>{j.b.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="tags">{j.t.map((x) => <span key={x}>{x}</span>)}</div>
            </div>
          </article>
        ))}
      </div></section>

      <section className="band alt" id="project"><div className="wrap">
        <div className="proj">
          <div>
            <h2>SustainabilityCoin (STC)</h2>
            <p className="lede" style={{ marginBottom: 16 }}>My top academic project: a cryptocurrency that rewards people for sustainable activity.</p>
            <p>STC rewards users for taking part in activities linked to the 17 UN Sustainable Development Goals, and lets them pay others for sustainable activities that benefit them. The token is an ERC20 smart contract written in Solidity, with restrictions on how transfers can be made, and the app on top of it is built with Python and React.</p>
            <p>I tested the prototype in a randomised controlled trial with 50 people from a range of backgrounds, all with a basic understanding of cryptocurrency.</p>
            <div className="tags">{["Python", "Solidity", "TypeScript", "JavaScript", "React.js", "HTML", "CSS"].map((t) => <span key={t}>{t}</span>)}</div>
            <div className="btns" style={{ marginTop: 20 }}>
              <a className="btn" href={`${profile.github}/SustainabilityCoin`}>Code on GitHub</a>
              <a className="btn ghost" href="https://youtu.be/yi7GJrkSM_I">Watch the demo</a>
            </div>
          </div>
          <div className="stats" aria-label="Trial results">
            <div className="stat"><b>50</b><div>participants in a randomised controlled trial</div></div>
            <div className="stat"><b>96%</b><div>supported launching the app<div className="meter"><i style={{ width: "96%" }} /></div></div></div>
            <div className="stat"><b>88%</b><div>said they&apos;d be more likely to do sustainable activities through it<div className="meter"><i style={{ width: "88%" }} /></div></div></div>
          </div>
        </div>
      </div></section>

      <section className="band" id="words"><div className="wrap">
        <h2>What colleagues say</h2>
        <p className="lede">Two recommendations from people I&apos;ve worked with.</p>
        <div className="quotes">
          {quotes.map((q) => (
            <blockquote key={q.who}>
              <p>“{q.q}”</p>
              <footer><strong>{q.who}</strong>, {q.role}</footer>
            </blockquote>
          ))}
        </div>
      </div></section>

      <section className="band alt" id="skills"><div className="wrap">
        <h2>Skills</h2>
        <p className="lede">What I use day to day, grouped by the kind of problem it solves.</p>
        <div className="skills">
          {skills.map((s) => (
            <div className="sk" key={s.h}>
              <h3>{s.h}</h3>
              <div className="tags" style={{ marginTop: 0 }}>{s.i.map((x) => <span key={x}>{x}</span>)}</div>
            </div>
          ))}
        </div>
      </div></section>

      <section className="band" id="education"><div className="wrap">
        <h2>Education</h2>
        <p className="lede">Computer science first, then software engineering, then finance.</p>
        <div className="edu-list">
          {education.map((e) => (
            <div className="ed" key={e.h}><h3>{e.h}</h3><p>{e.s}</p><p>{e.d} · <span className="res">{e.r}</span></p></div>
          ))}
        </div>
        <p className="interests">Outside work: sudoku, karaoke, and reading, especially about game theory.</p>
      </div></section>

      <footer className="band end" id="contact"><div className="wrap">
        <h2>Hiring for AI engineering? Let&apos;s talk.</h2>
        <p style={{ maxWidth: "60ch", marginBottom: 22 }}>The quickest way to reach me is by email: {profile.email}. I&apos;m based in London.</p>
        <div className="btns">
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn ghost" href={profile.linkedin}>LinkedIn</a>
          <a className="btn ghost" href={profile.github}>GitHub</a>
        </div>
        <p className="fine">© 2026 {profile.name}</p>
      </div></footer>
    </>
  );
}
