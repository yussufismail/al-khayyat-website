"use client"; import {useMemo,useState} from 'react'; import ProductGrid from '../ProductGrid';
export default function SearchGrid({products,categories,initialCat,initialQ}){const [q,setQ]=useState(initialQ||''),[cat,setCat]=useState(initialCat),[sort,setSort]=useState('');
const list=useMemo(()=>{let x=products.filter(p=>(!cat||p.category===cat)&&(p.name.includes(q)||(p.unit||'').includes(q))); if(sort==='low')x=[...x].sort((a,b)=>(a.retailPrice||1e9)-(b.retailPrice||1e9)); if(sort==='high')x=[...x].sort((a,b)=>(b.retailPrice||0)-(a.retailPrice||0)); if(sort==='name')x=[...x].sort((a,b)=>a.name.localeCompare(b.name,'ar')); return x},[q,cat,sort,products]);
const sug=q&&list.length?list.slice(0,5):[];
return <><div className="toolbar"><input placeholder="ابحث بالاسم أو البراند أو الوزن…" value={q} onChange={e=>setQ(e.target.value)}/>
<select value={cat} onChange={e=>setCat(e.target.value)}><option value="">كل الأقسام</option>{Object.entries(categories).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
<select value={sort} onChange={e=>setSort(e.target.value)}><option value="">الترتيب</option><option value="low">السعر: الأقل</option><option value="high">السعر: الأعلى</option><option value="name">الاسم</option></select></div>
{sug.length>0&&<div className="sugs">{sug.map(p=><button key={p.id} onClick={()=>setQ(p.name)}>{p.name}</button>)}</div>}
<p className="count">{list.length} منتج {(q||cat)&&<button className="linkBtn" onClick={()=>{setQ('');setCat('')}}>مسح الفلاتر</button>}</p>
{list.length?<ProductGrid products={list}/>:<div className="empty">مفيش منتجات مطابقة — جرّب كلمة تانية أو اسألنا واتساب.</div>}</>}
