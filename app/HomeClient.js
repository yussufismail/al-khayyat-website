"use client"; import {useEffect,useMemo,useState} from 'react'; import {addToCart,ProductImage} from './ProductGrid';
const states=[
 {n:'01',label:'زيوت الطعام',cat:'oils',ghost:'زيوت',title:['زيت يكفي','بيتك ويوفّر'],sub:'كريستال وهلا وكل زيوت الطبخ والقلي بأسعار الجملة للقطاعي.',chips:['عباد الشمس','ذرة','قلي وتحمير'],cls:'s-oils'},
 {n:'02',label:'بهارات وعطارة',cat:'legumes',ghost:'عطارة',title:['بهارات تظبط','أي أكلة'],sub:'عدس ولوبيا وفاصوليا وتمر وبهارات من عطارة الخياط.',chips:['٧ بهارات','بقوليات','تمر وزبيب'],cls:'s-spice'},
 {n:'03',label:'مؤنة الشهر',cat:'sugar',ghost:'مؤنة',title:['مؤنة شهرك','بسعر الجملة'],sub:'سكر ورز ومكرونة وشاي — أساسيات البيت في طلب واحد.',chips:['سكر','رز','مكرونة وشاي'],cls:'s-moona'},
 {n:'04',label:'الجبن',cat:'cheese',ghost:'جبن',title:['جبن للفطار','والعشا'],sub:'دومتي ورودس وعبور لاند والمراعي بأسعار يومية.',chips:['دومتي','رودس','عبور لاند'],cls:'s-cheese'}];
export default function HomeClient({products,categories}){
 const [i,setI]=useState(0),[toast,setToast]=useState('');
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return; const t=setInterval(()=>setI(v=>(v+1)%4),5200); return ()=>clearInterval(t)},[]);
 const st=states[i];
 const heroItems=useMemo(()=>{let x=products.filter(p=>p.category===st.cat&&p.retailPrice); if(st.cat==='sugar')x=[...products.filter(p=>['sugar','rice','tea'].includes(p.category)&&p.retailPrice)]; return x.slice(0,3)},[i,products]);
 const pick=name=>products.find(p=>p.name.includes(name)&&p.retailPrice);
 const bundles=[
  {t:'مؤنة الشهر الأساسية',d:'سكر + رز + مكرونة + شاي + زيت',items:['سكر الصقر','رز العمدة','مكرونة ستار','شاي العروسة','زيت كريستال عباد']},
  {t:'الفطار والمشروبات',d:'جبن وشاي وقهوة لبداية اليوم',items:['جبنة رودس','شاي العروسة','قهوة سادة']},
  {t:'الطبخ اليومي',d:'زيت وصلصة ومرق وتونة',items:['زيت كريستال عباد','صلصة هاينز','تونة دولفين']}].map(b=>({...b,ps:b.items.map(pick).filter(Boolean)}));
 const brands=['كريستال','العروسة','دومتي','هاينز','المراعي','عبور لاند','رودس','الصقر','العمدة','هلا'];
 return <>
 <section className={`hero ${st.cls}`} onTouchStart={e=>e.currentTarget.dataset.x=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-e.currentTarget.dataset.x; if(Math.abs(d)>40)setI((i+(d>0?1:3))%4)}}>
  <div className="ghost">{st.ghost}</div>
  <div className="heroCopy"><span className="pill">عروض الخميس والجمعة · {st.label}</span>
  <h1>{st.title[0]}<br/><span>{st.title[1]}</span></h1><p>{st.sub}</p>
  <form className="heroSearch" action="/products"><input name="q" placeholder="بتدور على إيه؟ زيت، سكر، بهارات…"/><button>ابحث</button></form>
  <div className="ctaRow"><a className="btn gold" href="/products">تسوّق الآن</a><a className="btn glass" href="/wholesale">اطلب بالجملة</a></div>
  <div className="stats"><b>{products.length}</b> منتج · <b>{Object.keys(categories).length}</b> قسم · <b>{products.filter(p=>p.isOffer).length}</b> عروض</div></div>
  <div className="stage">{st.chips.map((c,k)=><span key={c} className={`chip c${k}`}>{c}</span>)}
   {heroItems.map((p,k)=><article key={p.id} className={`heroCard h${k}`}><ProductImage product={p} compact/><small>{st.label}</small><h3>{p.name}</h3><p>{p.unit}</p><b>{p.retailPrice} ج.م</b><button onClick={()=>addToCart(p)&&setToast(`اتضاف ${p.name}`)}>أضف +</button></article>)}
   <div className="arrows"><button aria-label="السابق" onClick={()=>setI((i+3)%4)}>›</button><button aria-label="التالي" onClick={()=>setI((i+1)%4)}>‹</button></div></div>
  <div className="selector">{states.map((s,k)=><button key={s.n} className={k===i?'on':''} onClick={()=>setI(k)}><b>{s.n}</b>{s.label}</button>)}</div>
 </section>
 <div className="marquee"><div>{Object.values(categories).concat(Object.values(categories)).map((c,k)=><span key={k}>{c} ✦</span>)}</div></div>
 <section className="wrap"><div className="offerTiles">
  <a href="/#offers" className="tile big"><small>كل خميس وجمعة</small><h2>عروض الخميس والجمعة</h2><p>أسعار خاصة من قائمة المحل اليومية</p></a>
  <a href="/#bundles" className="tile"><small>جاهزة بضغطة</small><h2>باقات مؤنة الشهر</h2></a>
  <a href="/wholesale" className="tile dark"><small>للمحلات</small><h2>أسعار الجملة</h2></a></div>
 <div className="trust">{[['جودة مضمونة','منتجات أصلية من المحل'],['أسعار جملة للقطاعي','بنكسّر الأسعار في المنيا'],['توصيل داخل المنيا','اسأل عن الرسوم واتساب'],['دفع عند الاستلام','كاش عند وصول الطلب']].map(x=><div key={x[0]}><b>{x[0]}</b><p>{x[1]}</p></div>)}</div>
 <h2 className="secTitle">أقسامنا <small>كل احتياجاتك الغذائية في مكان واحد</small></h2>
 <div className="bento">{Object.entries(categories).map(([k,v],idx)=><a key={k} href={`/products?cat=${k}`} className={`bentoCard b${idx%6} ${idx===3||idx===8?'wide':''} ${idx===1?'tall':''}`}><span>{v}</span><small>{products.filter(p=>p.category===k).length} منتج · عرض الكل ←</small></a>)}</div>
 </section>
 <section className="wrap" id="bundles"><h2 className="secTitle">باقات جاهزة <small>إجماليها مجموع أسعار القائمة الحقيقية</small></h2>
 <div className="bundleGrid">{bundles.map(b=><article className="bundle" key={b.t}><h3>{b.t}</h3><p>{b.d}</p><ul>{b.ps.map(p=><li key={p.id}>{p.name} {p.unit} — {p.retailPrice} ج.م</li>)}</ul>
 <div className="bundleFoot"><b>{b.ps.reduce((s,p)=>s+p.retailPrice,0)} ج.م</b><button onClick={()=>{b.ps.forEach(p=>addToCart(p));setToast(`اتضافت باقة ${b.t} للسلة`)}}>أضف الباقة للسلة</button></div></article>)}</div></section>
 <section className="masonryWrap"><h2 className="secTitle light">عطارة ومؤنة الخياط</h2><div className="masonry">
  <div className="mCard msg">بنكسّر<br/>الأسعار<br/>في المنيا</div>
  {products.filter(p=>['legumes','bulk','oils','ghee'].includes(p.category)&&p.retailPrice).slice(0,8).map(p=><article className="mCard" key={p.id}><ProductImage product={p} compact/><small>{categories[p.category]}</small><h3>{p.name}</h3><p>{p.unit}</p><b>{p.retailPrice} ج.م</b><button onClick={()=>addToCart(p)&&setToast(`اتضاف ${p.name}`)}>أضف +</button></article>)}
  <div className="mCard msg goldMsg">جودة.. ثقة.. توفير</div></div></section>
 <section className="wrap"><h2 className="secTitle">أشهر البراندات عندنا</h2><div className="brands">{brands.map(b=><a key={b} href={`/products?q=${encodeURIComponent(b)}`}>{b}</a>)}</div>
 <div className="story"><div><h2>قصة الخياط أبو هلال للمواد الغذائية</h2><p>محل مواد غذائية وعطارة في حي مكة بالمنيا، بيبيع جملة وقطاعي: سكر ورز وزيت وسمن وبهارات وكل مؤنة البيت، بجودة تشرفك وسعر يوفر جيبك.</p>
 <p>الإدارة: <b>عبدالرحمن محمد</b> · مساعد الإدارة: <b>يوسف إسماعيل</b><br/><a href="tel:+201033834796">01033834796</a> · المنيا - حي مكة - شارع المجري - عند صيدلية مروان</p></div>
 <div className="storyBadge">الخياط أبو هلال<span>للمواد الغذائية · جودة.. ثقة.. توفير</span></div></div>
 <h2 className="secTitle">أسئلة شائعة</h2><div className="faq">
 {[['التوصيل فين؟','بنوصل داخل المنيا. رسوم وميعاد التوصيل اسأل عنها واتساب قبل تأكيد الطلب.'],
 ['الدفع إزاي؟','الدفع عند الاستلام كاش، والطلب بيتبعت واتساب وبيتسجل عندنا.'],
 ['في أسعار جملة؟','أيوه، جملة وقطاعي. اطلب قائمة أسعار الجملة من صفحة الجملة.'],
 ['عروض الخميس والجمعة؟','عروض خاصة كل خميس وجمعة من قائمة أسعار المحل اليومية.'],
 ['أتواصل إزاي؟','اتصل على 01033834796 أو واتساب المحل، وإحنا مفتوحين دائمًا.']].map(x=><details key={x[0]}><summary>{x[0]}</summary><p>{x[1]}</p></details>)}
 </div></section>
 {toast&&<div className="toast">{toast} · <a href="/checkout">إتمام الطلب</a></div>}
 </>}
