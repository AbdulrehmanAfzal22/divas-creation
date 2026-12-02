import {Link} from 'react-router-dom';
import {ArrowUpRight,Package} from 'lucide-react';
import {CATEGORIES} from '../config/hoodStore';
import LuxuryProductCard from './LuxuryProductCard';
const categoryCovers=[
  {slug:'earrings',background:'#bde1f6',image:'/assets/catalog/earrings/earring-28.webp'},
  {slug:'bracelets',background:'#e8ddfa'},
  {slug:'necklaces',background:'#cef2e6'},
  {slug:'candles',background:'#fbe0d5',image:'/assets/catalog/candles/candle-06.webp'},
  {slug:'pebble-paintings',background:'#f6e8de'},
].map(cover=>({...CATEGORIES.find(category=>category.slug===cover.slug),...cover}));

export function ShopByCategory(){
  return <section className="hood-section" id="categories" aria-labelledby="home-category-title">
    <div className="hood-section__heading">
      <h2 id="home-category-title">Shop by <em>category.</em></h2>
      <Link to="/shop">Shop all <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link>
    </div>
    <div className="hood-categories">
      {categoryCovers.map(category=><Link key={category.slug} to={`/shop?category=${category.slug}`} className="hood-category">
        <div className="hood-category__art" style={{'--category-background':category.background}}><img src={category.image||category.image_path} alt="" width="768" height="768" loading="lazy" decoding="async"/></div>
        <h3>{category.name}</h3>
      </Link>)}
    </div>
  </section>;
}

export function HomeProductSection({title,eyebrow,products=[],loading,error,retry,emptyText,link='/shop',id}){return <section className="hood-section hood-home-products" id={id}><div className="hood-section__heading"><div>{eyebrow&&<p className="hood-kicker">{eyebrow}</p>}<h2>{title}</h2></div><Link to={link}>View all <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>{loading?<p className="hood-section__empty" role="status">Loading the collection…</p>:error?<div className="hood-section__empty" role="alert"><p>We couldn’t load these pieces.</p><button className="button outline" onClick={retry}>Try again</button></div>:products.length?<div className="hood-home-products__grid">{products.slice(0,4).map(p=><LuxuryProductCard product={p} key={p.id}/>)}</div>:<div className="hood-section__empty"><Package size={27}/><p>{emptyText}</p><Link to={link}>Explore the shop <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>}</section>;}
export {default as CustomerReviews} from './CustomerReviews';
