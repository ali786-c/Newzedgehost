import { studioProductCopy } from '../../content/studioProductCopy';
import type { HeroData } from '../../content/types';
import { useCurrency } from '../../app/currency';
import { formatPrice } from '../../lib/format';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { DomainSearch } from './DomainSearch';

export function StudioProductHero({ data, currentPath }: { data: HeroData; currentPath: string }) {
  const { currency } = useCurrency();
  const copy=studioProductCopy[currentPath];
  const label=copy?.label ?? data.eyebrow ?? 'Hosting solutions';
  const title=copy?.title ?? data.title;
  const intro=copy?.intro ?? data.subtitle;
  return (
    <section className="studio-product-hero">
      <Container>
        <nav className="studio-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>{label}</span></nav>
        <div className="studio-product-hero__grid">
          <div>
            <span className="studio-kicker">{label}</span>
            <h1>{title}</h1>
            {intro && <p className="studio-product-hero__intro">{intro}</p>}
            {data.priceFrom !== undefined && <div className="studio-product-hero__price"><small>Starting at</small><strong>{formatPrice(data.priceFrom,currency)}</strong><span>/{data.priceSuffix ?? 'year'}</span>{data.priceRegular !== undefined && <s>{formatPrice(data.priceRegular,currency)}</s>}</div>}
            <div className="studio-actions">
              {data.primaryCta && <a className="studio-button" href={data.primaryCta.href}>{data.primaryCta.label}</a>}
              {data.secondaryCta && <a className="studio-textlink" href={data.secondaryCta.href}>{data.secondaryCta.label}<Icon name="arrow-right" size={19}/></a>}
            </div>
            {data.showDomainSearch && <div className="studio-product-hero__form"><p>{data.searchLabel ?? 'Find your domain'}</p><DomainSearch/></div>}
          </div>
          <div className="studio-product-hero__art"><img src={data.image.src} alt={data.image.alt} width="900" height="600" fetchPriority="high"/></div>
        </div>
        {((data.ticks?.length ?? 0)>0 || (data.chips?.length ?? 0)>0) && <ul className="studio-product-hero__facts">
          {data.ticks?.map(tick=><li key={tick}><Icon name="check-circle" size={22}/>{tick}</li>)}
          {data.chips?.map(chip=><li key={chip.label}><Icon name={chip.icon} size={22}/>{chip.label}</li>)}
        </ul>}
      </Container>
    </section>
  );
}
