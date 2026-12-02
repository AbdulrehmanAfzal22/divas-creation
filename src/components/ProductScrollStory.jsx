import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Pause,Play} from 'lucide-react';
import {imageUrl} from '../lib/supabase';
import ProductPrice from './ProductPrice';

function getImage(product){
  return [...(product?.product_images||[])].sort((a,b)=>a.position-b.position)[0];
}

function StoryCard({product,duplicate=false}){
  const image=getImage(product);
  return <Link className="product-marquee-card" to={`/product/${product.id}`} aria-label={`View ${product.name}`} aria-hidden={duplicate||undefined} tabIndex={duplicate?-1:undefined}>
    <span className="product-marquee-card__image"><img src={imageUrl(image.path)} alt={duplicate?'':image.alt||product.name} loading="eager" decoding="async"/><span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></span>
    <span className="product-marquee-card__name">{product.name}</span>
    <span className="product-marquee-card__price"><ProductPrice product={product}/></span>
  </Link>;
}

export default function ProductScrollStory({products=[]}){
  const sectionRef=useRef(null);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);
  const candidates=products.filter(product=>getImage(product));
  useEffect(()=>{
    const section=sectionRef.current;
    if(!section)return;
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'100px'});
    observer.observe(section);
    return()=>observer.disconnect();
  },[]);

  const lanes=Array.from({length:3},(_,laneIndex)=>{
    const laneProducts=candidates.filter((_,index)=>index%3===laneIndex);
    return laneProducts.length?laneProducts:(candidates.length?[candidates[laneIndex%candidates.length]]:[]);
  });

  return <section ref={sectionRef} className={`product-marquee${visible?' is-visible':''}${paused?' is-paused':''}`} id="scroll-story" aria-labelledby="product-marquee-title">
    <div className="product-marquee__heading">
      <div><p className="hood-kicker">The Diva’s Creations edit</p><h2 id="product-marquee-title">Crafted details, <em>your way.</em></h2></div>
      <div className="product-marquee__tools">
        <button type="button" className="product-marquee__toggle" onClick={()=>setPaused(current=>!current)} aria-label={paused?'Play product rows':'Pause product rows'} aria-pressed={paused}>
          {paused?<Play size={14}/>:<Pause size={14}/>}<span>{paused?'Play':'Pause'}</span>
        </button>
        <Link to="/shop">Shop the collection <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link>
      </div>
    </div>
    {candidates.length?<div className="product-marquee__rows">
      {lanes.map((lane,laneIndex)=>{
        const loop=Array.from({length:Math.max(8,lane.length)},(_,index)=>lane[index%lane.length]);
        return <div key={laneIndex} className={`product-marquee__lane product-marquee__lane--${laneIndex+1}`} role="group" aria-label={`Product row ${laneIndex+1}`}>
          <div className="product-marquee__track">
            <div className="product-marquee__group">{loop.map((product,index)=><StoryCard key={`${product.id}-${index}`} product={product}/>)}</div>
            <div className="product-marquee__group" aria-hidden="true">{loop.map((product,index)=><StoryCard key={`${product.id}-duplicate-${index}`} product={product} duplicate/>)}</div>
          </div>
        </div>;
      })}
    </div>:<p className="product-marquee__empty">Our next collection is being curated.</p>}
  </section>;
}
