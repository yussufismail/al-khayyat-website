"use client"; import {useEffect,useState} from 'react';
export default function Checkout(){const [cart,setCart]=useState([]),[msg,setMsg]=useState('');
useEffect(()=>setCart(JSON.parse(localStorage.getItem('cart')||'[]')),[]);
const save=c=>{setCart(c);localStorage.setItem('cart',JSON.stringify(c))};
const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
async function submit(e){e.preventDefault(); if(!cart.length)return setMsg('السلة فاضية'); const f=Object.fromEntries(new FormData(e.target));
const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,items:cart,total})}); const d=await r.json();
if(!r.ok)return setMsg(d.error||'حدث خطأ');
const text=encodeURIComponent(`طلب جديد #${d.id}\n${cart.map(x=>`${x.name} ${x.unit||''} ×${x.qty}`).join('\n')}\nالإجمالي ${total} ج.م — دفع عند الاستلام\n${f.name} ${f.phone} ${f.address}`);
localStorage.removeItem('cart'); location.href=`https://wa.me/201006116673?text=${text}`;}
return <main className="wrap narrow"><h1 className="pageTitle">السلة وإتمام الطلب</h1><p className="lede">الطلب بيتحفظ في قاعدة البيانات وبيتبعت واتساب للمحل — الدفع عند الاستلام.</p>
{cart.length?cart.map((x,i)=><div className="cartRow" key={i}><div><b>{x.name}</b><small>{x.unit} · {x.mode==='wholesale'?'جملة':'قطاعي'}</small></div>
<div className="qty"><button onClick={()=>save(cart.map((y,k)=>k===i?{...y,qty:Math.max(1,y.qty-1)}:y))}>−</button><span>{x.qty}</span><button onClick={()=>save(cart.map((y,k)=>k===i?{...y,qty:y.qty+1}:y))}>+</button></div>
<b>{x.price*x.qty} ج.م</b><button className="linkBtn" onClick={()=>save(cart.filter((_,k)=>k!==i))}>حذف</button></div>):<div className="empty">السلة فاضية — <a href="/products">تصفح المنتجات</a></div>}
<h2 className="totalBox">الإجمالي: {total} ج.م <small>الدفع عند الاستلام · رسوم التوصيل اسأل عنها واتساب</small></h2>
<form className="formCard" onSubmit={submit}><input name="name" required placeholder="الاسم"/><input name="phone" required placeholder="رقم التليفون"/><textarea name="address" required placeholder="العنوان في المنيا"/><textarea name="notes" placeholder="ملاحظات"/><button className="btn gold big">تأكيد الطلب وواتساب</button></form><p className="msg">{msg}</p></main>}
