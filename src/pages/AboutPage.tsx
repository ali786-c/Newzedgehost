import { Layout } from '../components/layout/Layout';
import { AboutContent } from '../components/sections/AboutContent';
import { Container } from '../components/ui/Container';
import { aboutIntro } from '../content/about';
import { site } from '../content/site';
import { Icon } from '../components/ui/Icon';

export function AboutPage() {
 return <Layout currentPath="about-us.html">
  <section className="studio-about"><Container>
   <div className="studio-about__grid"><div><span className="studio-kicker">The people behind the platform</span><h1>About Us</h1><h2>Making the web more accessible.</h2><p>{aboutIntro}</p><a className="studio-button" href={site.contact}>Meet our support team</a></div><img src="/assets/img/studio-hero.webp" alt="ZedgeHost connected glass sculpture" width="1200" height="800"/></div>
   <div className="studio-proof"><div><Icon name="server" size={25}/><span>Technology built to grow</span></div><div><Icon name="shield" size={25}/><span>Secure hosting</span></div><div><Icon name="headset" size={25}/><span>Expert support</span></div><div><Icon name="globe" size={25}/><span>Domains and hosting</span></div></div>
  </Container></section>
  <section className="studio-about__story"><Container><AboutContent/></Container></section>
  <section className="studio-help"><Container><div className="studio-help__panel"><div><span className="studio-kicker">Let’s build together</span><h2>Ready to get online?</h2><p>Choose your hosting or talk to our team about your next project.</p><div className="studio-actions"><a className="studio-button studio-button--white" href="index.html#plans">Find a plan</a><a className="studio-help__link" href={site.contact}>Contact us</a></div></div><div className="studio-help__art"><div className="studio-help__bubble"><Icon name="globe" size={60}/></div></div></div></Container></section>
 </Layout>
}
