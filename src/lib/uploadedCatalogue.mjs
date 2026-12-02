import data from '../data/uploadedCatalogue.json' with {type:'json'};
import {CATEGORIES} from '../config/hoodStore.js';

export const uploadedCategories=CATEGORIES.map((category,display_order)=>({
  ...category,
  id:category.slug,
  description:category.tag,
  display_order,
  is_active:true,
}));

const categoriesBySlug=new Map(uploadedCategories.map(category=>[category.slug,category]));

export const uploadedProducts=data.products.map(({id,name,category,price_cents,featured=false,best_seller=false})=>{
  const collection=categoriesBySlug.get(category);
  return {
    id,
    name,
    status:'published',
    description:collection.tag,
    category_id:collection.id,
    categories:collection,
    created_at:'2026-12-02T00:00:00+00:00',
    price_cents,
    enquiry_only:false,
    featured,
    best_seller,
    product_images:[{
      id:`${id}-front`,
      path:`/assets/catalog/${category}/${id}.webp`,
      alt:name,
      position:0,
    }],
    product_variants:[{id:`${id}-default`,active:true}],
  };
});

export function filterUploadedProducts(products,{admin=false,categoryId=null,isAccessory=null}={}){
  return products.filter(product=>
    (admin||product.status==='published')&&
    (!categoryId||product.category_id===categoryId||product.categories?.slug===categoryId)&&
    (isAccessory===null||Boolean(product.categories?.is_accessory)===isAccessory)
  );
}
