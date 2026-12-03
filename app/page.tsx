import Link from 'next/link';
import { ArrowUpRight, MoveUpRight, Sparkles, Layers3, Bot, Code2, Building2, CarFront, Stethoscope, MoveDown } from 'lucide-react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import OrbLoader from '@/components/OrbLoader';

const demos = [
  { name: 'EstateX', type: 'REAL ESTATE / SPATIAL EXPERIENCE', desc: 'Architecture, atmosphere and discovery brought together in a digital world.', href: '/demos/estatex', icon: Building2, number: '01', className: 'estate' },
  { name: 'AutoVerse', type: 'AUTOMOTIVE / DIGITAL SHOWROOM', desc: 'A new kind of showroom, built around movement, material and desire.', href: '/demos/autoverse', icon: CarFront, number: '02', className: 'auto' },
  { name: 'MediSphere', type: 'HEALTHCARE / HUMAN EXPERIENCE', desc: 'A calmer digital front door for modern care and connected journeys.', href: '/demos/medisphere', icon: Stethoscope, number: '03', className: 'medical' },
];

export default function Home() {
  return (
    <main className="immersive-home">
      <Nav />
      <section className="immersive-hero">
        <div className="hero-atmosphere" />
        <div className="hero-topline"><span>INDEPENDENT DIGITAL EXPERIENCE STUDIO</span><span>INDIA · WORKING WORLDWIDE</span></div>
        <div className="hero-stage">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> STRATEGY / DESIGN / TECHNOLOGY</div>
            <h1>Make the<br /><em>digital</em> feel<br />extraordinary.</h1>
            <p>We build immersive digital experiences, intelligent products and new ways for ambitious brands to connect with people.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:hello@bizai.in">Start a conversation <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#worlds">Explore our worlds <MoveDown size={15} /></a>
            </div>
          </div>
          <div className="hero-object"><div className="object-halo halo-one" /><div className="object-halo halo-two" /><OrbLoader /><div className="object-caption"><span>OBJECT Nº 001</span><span>FORM IN MOTION</span></div><div className="object-coordinate">38° 14' N&nbsp; / &nbsp; 27° 08' E</div></div>
        </div>
        <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>DESIGNED FOR WHAT'S NEXT</span></div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-kicker">A DIFFERENT KIND OF DIGITAL PARTNER <span>— 01</span></div>
        <Reveal><h2>Not just websites.<br /><span>Worlds people want<br />to spend time in.</span></h2></Reveal>
        <Reveal><p>We combine design, engineering and emerging technology to turn complex ideas into clear, memorable experiences. Every interaction has a reason. Every detail has a place.</p></Reveal>
        <div className="manifesto-mark">B<span>✳</span>AI</div>
      </section>

      <section id="services" className="capabilities-section">
        <div className="section-heading"><div><div className="eyebrow">WHAT WE CREATE / 02</div><h2>Where ideas<br /><i>become experience.</i></h2></div><p>From first impression to intelligent infrastructure, we create the pieces that move a business forward.</p></div>
        <div className="capability-grid">
          <Reveal className="capability-card cap-immersive"><span className="cap-no">01</span><div className="cap-art"><div className="cap-arch" /><div className="cap-light" /></div><span className="card-index">EXPERIENCE DESIGN</span><h3>Immersive<br />digital worlds</h3><p>3D, motion and interaction designed to make your brand impossible to confuse.</p><ArrowUpRight className="cap-arrow" /></Reveal>
          <Reveal className="capability-card cap-intelligence"><span className="cap-no">02</span><div className="cap-art"><div className="cap-nodes"><i /><i /><i /><i /><i /></div></div><span className="card-index">APPLIED INTELLIGENCE</span><h3>AI that does<br />real work</h3><p>Useful agents and automation that bring clarity, speed and leverage to your operations.</p><ArrowUpRight className="cap-arrow" /></Reveal>
          <Reveal className="capability-card cap-engineering"><span className="cap-no">03</span><div className="cap-art"><div className="cap-cube" /></div><span className="card-index">PRODUCT ENGINEERING</span><h3>Technology<br />with purpose</h3><p>Digital products and scalable systems, engineered around the people who use them.</p><ArrowUpRight className="cap-arrow" /></Reveal>
        </div>
      </section>

      <section id="worlds" className="worlds-section">
        <div className="worlds-intro"><div className="eyebrow">SELECTED WORLDS / 03</div><h2>Explore a few<br /><i>possibilities.</i></h2><p>Concept experiences that show how storytelling, motion and technology can reshape a customer's first impression.</p></div>
        <div className="world-list">{demos.map((d) => <Reveal key={d.name}><Link href={d.href} className={`world-card ${d.className}`}><div className="world-art"><div className="world-art-core" /><div className="world-art-ring" /><span className="world-no">{d.number}</span><d.icon className="world-icon" strokeWidth={1} /><span className="world-enter"><ArrowUpRight /></span></div><div className="world-meta"><div><span className="card-index">{d.type}</span><h3>{d.name}</h3><p>{d.desc}</p></div><MoveUpRight className="world-arrow" /></div></Link></Reveal>)}</div>
      </section>

      <section id="about" className="studio-section">
        <div className="studio-orbit"><div /><div /><div /><Sparkles /></div>
        <div className="studio-copy"><div className="eyebrow">THE STUDIO / 04</div><h2>Technology is the medium.<br /><i>Feeling is the difference.</i></h2><p>We believe the best digital experiences are equal parts precision and emotion. Built to work beautifully. Designed to stay with you.</p><a className="text-link" href="mailto:hello@bizai.in">Get to know BIZ AI <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="finale-section"><div className="finale-glow" /><div className="eyebrow">HAVE SOMETHING IN MIND?</div><h2>Let's make<br /><i>an impression.</i></h2><a className="button button-light" href="mailto:hello@bizai.in">Start a project <ArrowUpRight size={17} /></a><span className="finale-note">BIZ AI — DIGITAL EXPERIENCES FOR WHAT'S NEXT</span></section>
      <Footer />
    </main>
  );
}
