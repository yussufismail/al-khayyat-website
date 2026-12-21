"use client"; import {useEffect,useState} from 'react';
export function addToCart(p,mode='retail'){const price=mode==='retail'?p.retailPrice:p.wholesalePrice; if(!price)return false; const c=JSON.parse(localStorage.getItem('cart')||'[]'); const f=c.find(x=>x.id===p.id&&x.mode===mode); if(f)f.qty++; else c.push({...p,mode,qty:1,price}); localStorage.setItem('cart',JSON.stringify(c)); window.dispatchEvent(new Event('cart')); return true}
const icons={sugar:'سكر',rice:'رز',pasta:'مكرونة',oils:'زيت',ghee:'سمن',tea:'شاي',canned:'معلبات',drinks:'مشروبات',bulk:'عطارة',cheese:'جبن',legumes:'بقوليات',sauce:'صلصة'};
const shapes={oils:'bottle',ghee:'jar',sauce:'jar',canned:'can',drinks:'cup',tea:'box',cheese:'box',pasta:'box',sugar:'sack',rice:'sack',legumes:'sack',bulk:'sack'};
export function ProductImage({product,compact=false}){const shape=shapes[product.category]||'box'; const label=icons[product.category]||'الخياط';
 return <div className={`productImage t-${product.category} ${compact?'compact':''}`} role="img" aria-label={`صورة ${product.name}`}>
  <svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id={`g-${product.id}-${compact?'c':'f'}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff8ec"/><stop offset="1" stopColor="#f3d99b"/></linearGradient></defs>
  <circle cx="100" cy="96" r="72" fill="#ffffff55"/><ellipse cx="100" cy="168" rx="54" ry="10" fill="#00000022"/>
  {shape==='bottle'&&<><rect x="88" y="24" width="24" height="18" rx="4" fill="#7a0e14"/><path d="M88 42h24l10 24v88a14 14 0 0 1-14 14H92a14 14 0 0 1-14-14V66z" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/></>}
  {shape==='jar'&&<><rect x="62" y="38" width="76" height="18" rx="7" fill="#7a0e14"/><path d="M58 62h84v88a18 18 0 0 1-18 18H76a18 18 0 0 1-18-18z" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/></>}
  {shape==='can'&&<><ellipse cx="100" cy="48" rx="42" ry="13" fill="#d9d9d9" stroke="#c9a227" strokeWidth="4"/><path d="M58 48v104c0 8 19 14 42 14s42-6 42-14V48" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/></>}
  {shape==='cup'&&<><path d="M66 48h68l-8 116H74z" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/><path d="M112 24l-14 42" stroke="#7a0e14" strokeWidth="8" strokeLinecap="round"/></>}
  {shape==='box'&&<><rect x="52" y="42" width="96" height="122" rx="14" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/><path d="M52 72h96" stroke="#c9a227" strokeWidth="4"/></>}
  {shape==='sack'&&<><path d="M70 42h60l14 28 8 82a16 16 0 0 1-16 18H64a16 16 0 0 1-16-18l8-82z" fill={`url(#g-${product.id}-${compact?'c':'f'})`} stroke="#c9a227" strokeWidth="4"/><path d="M62 72h76" stroke="#c9a227" strokeWidth="4"/></>}
  <circle cx="100" cy="112" r="31" fill="#7a0e14" stroke="#e3b94e" strokeWidth="3"/><text x="100" y="121" textAnchor="middle" fontSize="24" fontWeight="900" fill="#ffe9b0" fontFamily="Cairo,Arial">خ</text></svg>
  <span className="imageLabel">{product.name}</span></div>}
export default function ProductGrid({products}){const [mode,setMode]=useState('retail'),[toast,setToast]=useState('');
useEffect(()=>{if(!toast)return; const t=setTimeout(()=>setToast(''),2400); return ()=>clearTimeout(t)},[toast]);
return <><div className="modeBar"><span>نوع الشراء</span><div className="seg"><button className={mode==='retail'?'on':''} onClick={()=>setMode('retail')}>قطاعي</button><button className={mode==='wholesale'?'on':''} onClick={()=>setMode('wholesale')}>جملة</button></div>{mode==='wholesale'&&<a href="/wholesale">اطلب قائمة أسعار الجملة ←</a>}</div>
<div className="grid">{products.map(p=>{const price=mode==='retail'?p.retailPrice:p.wholesalePrice; const out=p.stockQty===0; return <article className="card product" key={p.id}>
<div className="thumbWrap"><ProductImage product={p}/>{p.isOffer&&<em>عرض خاص</em>}{out&&<em className="out">غير متوفر حاليًا</em>}</div>
<div className="cardTop"><span>{icons[p.category]||'الخياط'}</span>{p.oldPrice&&price&&p.oldPrice>price&&<span>وفّر {Math.round((1-price/p.oldPrice)*100)}%</span>}</div><h3>{p.name}</h3><p className="unit">{p.unit||'من قائمة أسعار المحل'}</p>
<div className="priceRow"><p className="price">{price?`${price} ج.م`:'اسأل عن السعر'}</p>{p.oldPrice&&price&&p.oldPrice>price&&<span className="oldPrice">{p.oldPrice} ج.م</span>}</div>
<button disabled={!price||out} onClick={()=>addToCart(p,mode)&&setToast(`اتضاف ${p.name} للسلة`)}>{out?'غير متوفر':'أضف للسلة +'}</button></article>})}</div>
{toast&&<div className="toast">{toast} · <a href="/checkout">إتمام الطلب</a></div>}</>}
