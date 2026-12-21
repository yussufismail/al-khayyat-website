import {getProducts,categories} from '../lib/catalog'; import HomeClient from './HomeClient';
export default async function Home(){const p=await getProducts(); return <HomeClient products={p} categories={categories}/>}
