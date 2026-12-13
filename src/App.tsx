import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CircleDollarSign,
  Clock3,
  Mail,
  Menu,
  MessageCircle,
  MoveUpRight,
  ShieldCheck,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';

const telegramUrl = 'https://t.me/+HAb6-jSraWUyNmJl';
const contactEmail = 'Pankajbhardwaj0016@gmail.com';
const heroImage = '/manoj.jpeg';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: string;
};

function Reveal({ children, className = '', delay = '' }: RevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = document.querySelector(`[data-reveal-id="${delay || className}"]`);
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [className, delay]);

  return (
    <div
      data-reveal-id={delay || className}
      className={`reveal ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: delay && delay.includes('ms') ? delay : undefined }}
    >
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFormStatus('error');
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`,
    );
    setFormStatus('ready');
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Pankaj Bhardwaj home">
            <span className="brand-mark"><TrendingUp size={19} strokeWidth={2.5} /></span>
            <span>
              <strong>PANKAJ</strong>
              <small>BHARDWAJ</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Primary navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href={telegramUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Join Telegram <MoveUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-pad" id="home">
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> THE DISCIPLINED EDGE</div>
              <h1>Master the markets.<br /><em>Stock with discipline.</em></h1>
              <p className="hero-lede">Learn, analyze and understand the financial markets with Pankaj Bhardwaj.</p>
              <p className="hero-description">With over 15 years of experience in stock and market analysis, Pankaj focuses on helping stock learners develop a clear, structured and disciplined approach to the markets.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={telegramUrl} target="_blank" rel="noreferrer">
                  Join our community <ArrowUpRight size={17} />
                </a>
                <a className="button button-quiet" href="#experience">Explore experience <ArrowUpRight size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="avatars"><span>PB</span><span>15</span><span><Check size={13} /></span></div>
                <div><strong>15+ years</strong><small>of market experience</small></div>
              </div>
            </Reveal>

            <Reveal className="hero-visual" delay="120ms">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="hero-image-wrap">
                <div className="image-label"><span className="pulse-dot" /> LIVE MARKET MINDSET</div>
                <img src={heroImage} alt="Pankaj Bhardwaj speaking at the Stock Mastermind" fetchPriority="high" />
                <div className="image-gradient" />
                <div className="image-caption"><span>01</span><div><strong>Stock Mastermind</strong><small>Rules over impulse.</small></div></div>
              </div>
              <div className="floating-stat stat-top"><BarChart3 size={17} /><span><strong>01</strong><small>clear philosophy</small></span></div>
              <div className="floating-stat stat-bottom"><CircleDollarSign size={17} /><span><strong>Risk first</strong><small>Always.</small></span></div>
            </Reveal>
          </div>
          <div className="scroll-cue"><span>Scroll to explore</span><ArrowDownRight size={16} /></div>
        </section>

        <section className="ticker-strip" aria-label="Stock principles">
          <div className="ticker-track">
            <span>UNDERSTAND THE MARKET</span><i>✦</i><span>RESPECT THE RISK</span><i>✦</i><span>STOCK WITH DISCIPLINE</span><i>✦</i><span>UNDERSTAND THE MARKET</span><i>✦</i><span>RESPECT THE RISK</span><i>✦</i><span>STOCK WITH DISCIPLINE</span>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="container experience-panel">
            <Reveal className="experience-heading"><div className="eyebrow"><span className="eyebrow-line" /> THE LONG VIEW</div><h2>15+ years of<br /><em>market experience.</em></h2></Reveal>
            <Reveal className="experience-body" delay="120ms">
              <p>Successful stock investing is not about chasing every opportunity. It is about understanding the market, managing risk, and maintaining discipline.</p>
              <div className="stats-grid">
                <Stat value="15+" label="Years of experience" icon={<Clock3 size={17} />} />
                <Stat value="04" label="Core learning services" icon={<Target size={17} />} />
                <Stat value="01" label="Stock community" icon={<MessageCircle size={17} />} />
                <Stat value="∞" label="Continuous learning" icon={<TrendingUp size={17} />} />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="community section-pad" id="community">
          <div className="container community-panel">
            <div className="community-glow" />
            <Reveal className="community-copy"><div className="eyebrow"><span className="eyebrow-line" /> THE NEXT MOVE</div><h2>Your stock journey<br /><em>starts here.</em></h2><p>Join the Pankaj Bhardwaj Telegram community and become part of a learning-focused environment where market education, intraday analysis, and stock discussions come together.</p><a className="button button-light" href={telegramUrl} target="_blank" rel="noreferrer">Join Telegram community <ArrowUpRight size={17} /></a></Reveal>
            <Reveal className="community-mark" delay="120ms"><div className="telegram-symbol"><MessageCircle size={38} fill="currentColor" /></div><div className="community-lines"><span /><span /><span /></div><small>LEARN · ANALYZE · EXECUTE</small></Reveal>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact-grid">
            <Reveal className="contact-intro"><div className="eyebrow"><span className="eyebrow-line" /> START A CONVERSATION</div><h2>Let's talk<br /><em>markets.</em></h2><p>For business inquiries, professional collaborations, and stock education-related questions, feel free to get in touch.</p><a className="email-link" href={`mailto:${contactEmail}`}><Mail size={17} /> {contactEmail}</a><a className="contact-telegram" href={telegramUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Message on Telegram <ArrowUpRight size={15} /></a></Reveal>
            <Reveal className="contact-form-card" delay="120ms"><div className="form-head"><span>DIRECT INQUIRY</span><ShieldCheck size={18} /></div><form onSubmit={handleSubmit} noValidate><label htmlFor="name">Your name<input id="name" name="name" type="text" placeholder="Pankaj's next student" required minLength={2} /></label><label htmlFor="email">Email address<input id="email" name="email" type="email" placeholder="you@example.com" required /></label><label htmlFor="message">Message<textarea id="message" name="message" rows={4} placeholder="Tell me how I can help..." required minLength={10} /></label><button className="button button-primary form-submit" type="submit">Prepare email <ArrowUpRight size={17} /></button>{formStatus === 'error' && <p className="form-message form-error">Please complete every field with valid details.</p>}{formStatus === 'ready' && <p className="form-message form-ready">Your email app is opening with the message prepared.</p>}<p className="form-note">This opens your email app so your message goes directly to Pankaj.</p></form></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark"><TrendingUp size={19} strokeWidth={2.5} /></span><span><strong>PANKAJ</strong><small>BHARDWAJ</small></span></a><p>Stock Analyst · Market Educator</p><div className="footer-links"><a href="#home">Home</a><a href="#experience">Experience</a><a href={telegramUrl} target="_blank" rel="noreferrer">Telegram <ArrowUpRight size={13} /></a></div></div><div className="container footer-bottom"><span>© 2026 Pankaj Bhardwaj. All rights reserved.</span><span>Stock market activity involves significant risk. Educational content only.</span></div></footer>

      <a className="floating-telegram" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Join Telegram community"><MessageCircle size={21} fill="currentColor" /><span className="floating-label">Join Telegram</span></a>
    </div>
  );
}

type StatProps = { value: string; label: string; icon: React.ReactNode };
function Stat({ value, label, icon }: StatProps) {
  return <div className="stat"><span className="stat-icon">{icon}</span><strong>{value}</strong><span>{label}</span></div>;
}

export default App;
