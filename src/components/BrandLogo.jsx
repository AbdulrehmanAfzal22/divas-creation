import {STORE_NAME} from '../config/hoodStore';

export default function BrandLogo({className='',compact=false}){
  const asset=compact?'divas-creations-icon.webp':'divas-creations-logo.webp';
  const size=compact?144:480;
  return <img className={`hood-logo ${className}`} src={`/assets/brand/${asset}`} alt={compact?'':STORE_NAME} width={size} height={size} decoding="async"/>;
}
