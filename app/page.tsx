import Link from 'next/link';
import HeroFight from '@/components/HeroFight';
import ProjectThumb from '@/components/ProjectThumb';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <main>
      <section className="home-hero-wrap">
        <div className="container">
          <div className="home-hero">
            <span className="label eyebrow">Portfolio · 2026</span>
            <h1 className="display-xl home-hero__title">Hi, I&apos;m Diana.</h1>
            <p className="body-lg home-hero__lead">
              UX Researcher &amp; Designer crafting calm, human-centered products.
            </p>
            <div className="actions">
              <Link href="/projects" className="ds-btn ds-btn--primary">View Work →</Link>
              <Link href="/contact" className="ds-btn ds-btn--secondary">Get In Touch</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="block block--ruled">
        <div className="container">
          <div className="split split--center">
            <Reveal>
              <span className="label eyebrow">Currently</span>
              <h2 className="display-lg title">Interning at PayLocity</h2>
              <p className="body prose">
                <b>Web Design &amp; Marketing Intern 2026<br /></b>
                Building AI-powered tools for workflow automation, conducting user testing, designing website components.
              </p>
              <div className="actions">
                <Link href="/projects" className="ds-btn ds-btn--text">See All Projects →</Link>
              </div>
            </Reveal>
            <Reveal>
              <Link href="/projects/paylocity" className="ds-card">
                <ProjectThumb initial="P" label="PayLocity project thumbnail" />
                <span className="label ds-card__eyebrow">Web Design &amp; Marketing Intern</span>
                <h3 className="ds-card__title">PayLocity</h3>
                <ul className="ds-card__list">
                  <li>Claude-powered AI tool selected by CEO</li>
                  <li>30% improvement in conversion rates via A/B testing</li>
                  <li>AI-driven smoke testing &amp; QA automation</li>
                </ul>
                <div className="ds-card__tags">
                  <span className="ds-tag">AI Builder</span>
                  <span className="ds-tag">A/B Testing</span>
                  <span className="ds-tag ds-tag--quiet">2026</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="block block--ruled">
        <div className="container">
          <div className="split split--center game-egg">
            <Reveal>
              <span className="label eyebrow">Off the clock</span>
              <h2 className="display-lg title">What I do for fun?</h2>
              <p className="body prose">
                When I&apos;m not designing, I captain the UIUC women&apos;s boxing team. Click to throw a
                punch — first to a knockout wins.
              </p>
            </Reveal>
            <Reveal>
              <HeroFight />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
