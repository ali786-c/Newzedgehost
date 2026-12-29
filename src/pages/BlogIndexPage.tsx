import { useState } from 'react';
import { blogIndex } from '../content/blog';
import { BlogCard } from '../components/blog/BlogCard';
import { Layout } from '../components/layout/Layout';
import { Container } from '../components/ui/Container';
import { Icon } from '../components/ui/Icon';

export function BlogIndexPage() {
 const [category,setCategory]=useState('All articles');
 const [search,setSearch]=useState('');
 const featured=blogIndex.cards[0];
 const query=search.trim().toLowerCase();
 const cards=blogIndex.cards.filter(card=>(category==='All articles'||category===card.category)&&(!query||`${card.title} ${card.description}`.toLowerCase().includes(query)));
 return <Layout currentPath="blog.html">
   <section className="studio-editorial">
    <Container>
     <div className="studio-editorial__heading"><span className="studio-kicker">Ideas, guides & resources</span><h1>{blogIndex.title}</h1><p>{blogIndex.intro}</p></div>
     {featured && <a className="studio-editorial__feature" href={featured.href}><div><span className="studio-kicker">Latest guide</span><h2>{featured.title}</h2><p>{featured.description}</p><span className="studio-textlink">Read the article <Icon name="arrow-right" size={20}/></span></div><img src="/assets/img/studio-infrastructure.webp" alt="Hosting infrastructure" width="1200" height="800"/></a>}
    </Container>
   </section>
   <section className="studio-editorial__articles"><Container>
    <div className="studio-editorial__tools"><div className="studio-editorial__filters" role="group" aria-label="Filter articles">{['All articles',...blogIndex.categories].map(c=><button key={c} onClick={()=>setCategory(c)} aria-pressed={category===c}>{c}</button>)}</div><label> <span className="sr-only">Search articles</span><input type="search" placeholder="Search articles" value={search} onChange={e=>setSearch(e.target.value)}/></label></div>
    <p className="studio-editorial__count" aria-live="polite">{cards.length} articles</p>
    <div className="zh-post-grid">{cards.map(card=><BlogCard card={card} key={card.href}/>)}</div>
    {cards.length===0&&<p className="studio-editorial__empty">No articles found. Try a different search or category.</p>}
   </Container></section>
 </Layout>
}
