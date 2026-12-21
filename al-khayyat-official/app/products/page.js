import {getProducts,categories} from '../../lib/catalog'; import SearchGrid from './SearchGrid';
export default async function Page({searchParams}){const p=await getProducts(); const sp=await searchParams;
return <main className="wrap"><h1 className="pageTitle">المنتجات</h1><p className="lede">{p.length} منتج من قائمة أسعار الخياط اليومية — قطاعي وجملة، والدفع عند الاستلام.</p>
<SearchGrid products={p} categories={categories} initialCat={sp.cat||''} initialQ={sp.q||''}/></main>}
