"use client"; import {useState} from 'react';
export default function Admin(){const [d,setD]=useState(null),[msg,setMsg]=useState('');
async function login(e){e.preventDefault(); const r=await fetch('/api/admin/data',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))}); const j=await r.json(); if(!r.ok)return setMsg(j.error||'كلمة السر غلط'); setD(j); setMsg('')}
const rows=(title,arr)=>arr&&<><h2 className="secTitle">{title} <small>{arr.length}</small></h2>{arr.length?arr.map((x,i)=><div className="cartRow" key={i}><div>{Object.entries(x).map(([k,v])=><div key={k}><b>{k}:</b> {String(v??'')}</div>)}</div></div>):<div className="empty">لا يوجد بعد</div>}</>;
return <main className="wrap narrow"><h1 className="pageTitle">لوحة التحكم</h1><p className="lede">الطلبات وطلبات الجملة والرسائل المحفوظة في قاعدة البيانات.</p>
<form className="formCard" onSubmit={login}><input type="password" name="password" placeholder="كلمة سر الإدارة"/><button className="btn gold big">دخول وعرض البيانات</button></form><p className="msg">{msg}</p>
{d&&<>{rows('الطلبات',d.orders)}{rows('طلبات الجملة',d.wholesale)}{rows('الرسائل',d.contact)}</>}</main>}
