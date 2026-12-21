"use client"; import {useEffect,useState} from 'react';
export function addToCart(p,mode='retail'){const price=mode==='retail'?p.retailPrice:p.wholesalePrice; if(!price)return false; const c=JSON.parse(localStorage.getItem('cart')||'[]'); const f=c.find(x=>x.id===p.id&&x.mode===mode); if(f)f.qty++; else c.push({...p,mode,qty:1,price}); localStorage.setItem('cart',JSON.stringify(c)); window.dispatchEvent(new Event('cart')); return true}
const icons={sugar:'سكر',rice:'رز',pasta:'مكرونة',oils:'زيت',ghee:'سمن',tea:'شاي',canned:'معلبات',drinks:'مشروبات',bulk:'عطارة',cheese:'جبن',legumes:'بقوليات',sauce:'صلصة'};
export default function ProductGrid({products}){const [mode,setMode]=useState('retail'),[toast,setToast]=useState('');
useEffect(()=>{if(!toast)return; const t=setTimeout(()=>setToast(''),2400); return ()=>clearTimeout(t)},[toast]);
return <><div className="modeBar"><span>نوع الشراء</span><div className="seg"><button className={mode==='retail'?'on':''} onClick={()=>setMode('retail')}>قطاعي</button><button className={mode==='wholesale'?'on':''} onClick={()=>setMode('wholesale')}>جملة</button></div>{mode==='wholesale'&&<a href="/wholesale">اطلب قائمة أسعار الجملة ←</a>}</div>
<div className="grid">{products.map(p=>{const price=mode==='retail'?p.retailPrice:p.wholesalePrice; const out=p.stockQty===0; return <article className="card product" key={p.id}>
<div className={`thumb t-${p.category}`}><span>{icons[p.category]||'الخياط'}</span>{p.isOffer&&<em>عرض خاص</em>}{out&&<em className="out">غير متوفر حاليًا</em>}</div>
<h3>{p.name}</h3><p className="unit">{p.unit||'من قائمة أسعار المحل'}</p>
<p className="price">{price?`${price} ج.م`:'اسأل عن السعر'}</p>
<button disabled={!price||out} onClick={()=>addToCart(p,mode)&&setToast(`اتضاف ${p.name} للسلة`)}>{out?'غير متوفر':'أضف للسلة +'}</button></article>})}</div>
{toast&&<div className="toast">{toast} · <a href="/checkout">إتمام الطلب</a></div>}</>}
