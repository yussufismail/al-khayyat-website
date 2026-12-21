import {getProducts,categories} from '../lib/catalog'; import ProductGrid from './ProductGrid'; import HomeClient from './HomeClient';
export default async function Home(){const p=await getProducts(); const offers=p.filter(x=>x.isOffer); const featured=p.filter(x=>x.featured);
return <><HomeClient products={p} categories={categories}/>
<section className="wrap" id="offers"><h2 className="secTitle">عروض الخميس والجمعة <small>{offers.length} عروض من قائمة المحل</small></h2><ProductGrid products={offers}/></section>
<section className="wrap"><h2 className="secTitle">مختارات المحل <small>وصل حديثًا والأكثر طلبًا عندنا</small></h2><ProductGrid products={featured.slice(0,12)}/></section>
</>}
