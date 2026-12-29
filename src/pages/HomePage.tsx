import { useCurrency } from '../app/currency';
import { Layout } from '../components/layout/Layout';
import { DomainSearch } from '../components/sections/DomainSearch';
import { FAQSection } from '../components/sections/FAQSection';
import { PlanGrid } from '../components/sections/PlanGrid';
import { Container } from '../components/ui/Container';
import { Icon, type IconName } from '../components/ui/Icon';
import { PromoCodeCopy } from '../components/ui/PromoCodeCopy';
import { homeFaqs, homePlans } from '../content/home';
import { site } from '../content/site';
import { formatPrice } from '../lib/format';

const services: { title: string; text: string; href: string; icon: IconName; label: string }[] = [
  { title: 'WordPress', text: 'Launch and grow your site on a stack made for WordPress.', href: 'wordpress-hosting.html', icon: 'layers', label: 'Optimized for creators' },
  { title: 'Cloud', text: 'More room and resources for growing businesses.', href: 'cloud-hosting.html', icon: 'cloud', label: 'Built to scale' },
  { title: 'Reseller', text: 'Build your own hosting business with white-label tools.', href: 'reseller-hosting.html', icon: 'database', label: 'For agencies' },
  { title: 'Dedicated', text: 'Take control of an entire server for your workloads.', href: 'dedicated-server.html', icon: 'server', label: 'Full control' },
];

export function HomePage() {
  const { currency } = useCurrency();
  return (
    <Layout currentPath="index.html">
      <section className="studio-hero">
        <Container>
          <div className="studio-hero__grid">
            <div className="studio-hero__copy">
              <span className="studio-kicker">Your next chapter starts here</span>
              <h1>Make your next <span>idea live.</span></h1>
              <p>Powerful web hosting, domains and cloud infrastructure. Everything you need to build, launch and grow online.</p>
              <div className="studio-actions">
                <a className="studio-button" href="#plans">Find your hosting plan</a>
                <a className="studio-textlink" href="#domain">Find a domain <Icon name="arrow-right" size={20} /></a>
              </div>
              <p className="studio-hero__price">Hosting from <strong>{formatPrice(1499, currency)}</strong> / year <span>•</span> Easy PKR payments</p>
            </div>
            <div className="studio-hero__visual">
              <img src="/assets/img/studio-hero.webp" alt="Sculptural blue glass forms connected in a luminous studio" width="1200" height="800" fetchPriority="high" />
              <div className="studio-hero__caption"><span className="studio-status-dot" /><span>Designed for the open web</span></div>
            </div>
          </div>
          <div className="studio-proof">
            <div><Icon name="gauge" size={25}/><span><strong>99.9%</strong> uptime commitment</span></div>
            <div><Icon name="lock" size={25}/><span><strong>Free SSL</strong> on hosting plans</span></div>
            <div><Icon name="bolt" size={25}/><span><strong>NVMe</strong> high-speed storage</span></div>
            <div><Icon name="headset" size={25}/><span><strong>24/7</strong> expert support</span></div>
          </div>
        </Container>
      </section>

      <section className="studio-domain" id="domain">
        <Container>
          <div className="studio-domain__grid">
            <div><span className="studio-kicker">Domains</span><h2>Every great idea<br/>has a name.</h2><p>Find the address for yours.</p></div>
            <div className="studio-domain__form">
              <DomainSearch />
              <div className="studio-domain__prices">
                <span><b>.com</b><strong>{formatPrice(2499,currency)}</strong><small>/ 1 yr</small></span>
                <span><b>.pk</b><strong>{formatPrice(4999,currency)}</strong><small>/ 2 yrs</small></span>
                <a href="domain-promos.html">See all domain pricing <Icon name="arrow-right" size={16}/></a>
              </div>
              <p>Use <PromoCodeCopy code="COM2499" /> for the introductory .com price. <a href="domain-search.html">Explore domains</a>.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="studio-services">
        <Container>
          <div className="studio-section-heading"><span className="studio-kicker">Find your fit</span><h2>Build on your own terms.</h2><p>From your first website to ambitious applications, the right platform is ready for you.</p></div>
          <div className="studio-bento">
            <article className="studio-bento__lead">
              <div className="studio-bento__lead-copy"><span className="studio-kicker">Web hosting</span><h3>Start something.<br/>Make it yours.</h3><p>Fast, dependable hosting for businesses, portfolios and online stores. Get free SSL, cPanel and support from day one.</p><a className="studio-button studio-button--white" href="shared-hosting.html">Explore web hosting</a></div>
              <div className="studio-bento__orb" aria-hidden="true"><i/><i/><i/><span/></div>
            </article>
            <article className="studio-bento__vps">
              <span className="studio-kicker">Cloud & servers</span><h3>Power without limits.</h3><p>Flexible virtual servers for your applications and developer workflows.</p><a className="studio-textlink" href="linux-vps-server.html">Explore VPS <Icon name="arrow-right" size={18}/></a>
              <div className="studio-vps-mark" aria-hidden="true"><Icon name="server" size={112}/></div>
            </article>
            <div className="studio-service-list">{services.map(s=><a key={s.title} href={s.href} className="studio-service"><div className="studio-service__icon"><Icon name={s.icon} size={26}/></div><div><small>{s.label}</small><h3>{s.title}</h3><p>{s.text}</p></div><Icon name="arrow-right" size={19}/></a>)}</div>
          </div>
        </Container>
      </section>

      <section className="studio-pricing" id="plans">
        <Container>
          <div className="studio-section-heading studio-section-heading--center"><span className="studio-kicker">Straightforward pricing</span><h2>Big ideas. Fair prices.</h2><p>Choose a plan that fits today, with a clear yearly price and renewal cost.</p></div>
          <PlanGrid plans={homePlans.plans} note="SSL, cPanel and 24/7 support included." compact />
          <div className="studio-pricing__note"><a href="shared-hosting.html">Compare every feature</a><a href="refund-policy.html">Refund eligibility & terms</a></div>
        </Container>
      </section>

      <section className="studio-performance">
        <Container>
          <div className="studio-performance__grid">
            <div className="studio-performance__image"><img src="/assets/img/studio-infrastructure.webp" alt="Conceptual illustration of hosting infrastructure in blue and silver" width="1200" height="800" loading="lazy"/></div>
            <div><span className="studio-kicker">Performance by design</span><h2>Ready for what’s next.</h2><p>Build a website that feels fast, secure and reliable, backed by a modern hosting stack.</p>
              <div className="studio-detail"><Icon name="bolt" size={24}/><div><h3>Fast from the ground up</h3><p>NVMe storage and optimized LiteSpeed caching.</p></div></div>
              <div className="studio-detail"><Icon name="shield" size={24}/><div><h3>Security comes standard</h3><p>Free SSL, weekly backups and proactive protection.</p></div></div>
              <div className="studio-detail"><Icon name="refresh" size={24}/><div><h3>Move without the hassle</h3><p>Get help migrating your existing website for free.</p></div></div>
              <a className="studio-textlink" href="shared-hosting.html">Discover our hosting <Icon name="arrow-right" size={18}/></a>
            </div>
          </div>
        </Container>
      </section>

      <section className="studio-help">
        <Container>
          <div className="studio-help__panel"><div><span className="studio-kicker">Here when you need us</span><h2>Real people.<br/>Real support.</h2><p>Get help with migration, setup, domains and technical questions, around the clock.</p><div className="studio-actions"><a className="studio-button studio-button--white" href={site.contact}>Talk to our team</a><a className="studio-help__link" href={site.whatsapp}>Chat on WhatsApp</a></div></div><div className="studio-help__art" aria-hidden="true"><div className="studio-help__bubble"><Icon name="headset" size={67}/></div><div className="studio-help__bubble studio-help__bubble--small"><Icon name="check" size={42}/></div></div></div>
        </Container>
      </section>
      <FAQSection items={homeFaqs} title="A little more clarity." subtitle="Your questions, answered. Find out how ZedgeHost fits your needs." cta={{ label: 'Contact our support team', href:site.contact }}/>
    </Layout>
  );
}
