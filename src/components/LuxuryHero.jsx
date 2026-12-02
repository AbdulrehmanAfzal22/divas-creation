import {Link} from 'react-router-dom';

export default function LuxuryHero(){
  return <section className="luxury-hero home-hero" aria-labelledby="hero-title">
    <div className="home-hero__media">
      <img className="luxury-hero__image" src="/assets/campaign/divas-hero-portrait.png" alt="Model wearing a blue floral earring with a black dupatta" width="1599" height="817" fetchPriority="high" decoding="async"/>
    </div>
    <div className="luxury-hero__content">
      <h1 id="hero-title" className="luxury-hero__title hero-enter hero-enter--two">Crafted with <em>colour.</em></h1>
      <p className="luxury-hero__description hero-enter hero-enter--three">Statement jewellery, decorative candles and painted pebbles.</p>
      <Link className="luxury-outline-button hero-enter hero-enter--four" to="/shop">Shop the collection</Link>
    </div>
  </section>;
}
