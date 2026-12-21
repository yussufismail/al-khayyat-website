"use client"; import {useState} from 'react';
export default function P(){const [msg,setMsg]=useState('');
async function s(e){e.preventDefault();const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});setMsg(r.ok?'تم إرسال رسالتك، هنرد عليك قريب.':'حصل خطأ، كلمنا واتساب.')}
return <main className="wrap narrow"><h1 className="pageTitle">تواصل معنا</h1>
<div className="contactCards"><div><b>العنوان</b><p>المنيا - حي مكة - شارع المجري - عند صيدلية مروان</p></div>
<div><b>الإدارة</b><p>عبدالرحمن محمد<br/>مساعد الإدارة: يوسف إسماعيل</p></div>
<div><b>تليفون</b><p><a href="tel:+201033834796">01033834796</a><br/><a href="https://wa.me/201006116673">واتساب المحل</a></p></div>
<div><b>مواعيدنا</b><p>مفتوح دائمًا</p></div></div>
<form className="formCard" onSubmit={s}><input name="name" required placeholder="الاسم"/><input name="phone" placeholder="التليفون"/><textarea name="message" required placeholder="رسالتك"/><button className="btn gold big">إرسال</button></form><p className="msg">{msg}</p></main>}
