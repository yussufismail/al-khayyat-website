"use client"; import {useEffect,useMemo,useState} from 'react'; import ProductGrid,{addToCart,ProductImage} from './ProductGrid';
const states=[
 {n:'01',label:'زيوت الطعام',cat:'oils',ghost:'زيوت',title:['زيت نقي','لأحلى طبخة'],sub:'كريستال وهلا وصني وكل زيوت الطبخ والقلي بسعر الجملة للقطاعي.',floats:['زيت صني','زيت عافية','زيت حلوة','زيوت'],cls:'s-oils',pick:'زيت كريستال عباد'},
 {n:'02',label:'بهارات وعطارة',cat:'legumes',ghost:'عطارة',title:['نكهة تليق','بسفرتك'],sub:'بهارات وعطارة وبقوليات وتمر من الخياط أبو هلال للمواد الغذائية.',floats:['٧ بهارات','ينسون','عطارة','عدس'],cls:'s-spice',pick:'7 بهارات'},
 {n:'03',label:'مؤنة الشهر',cat:'sugar',ghost:'مؤنة',title:['مؤنة شهرك','بسعر الجملة'],sub:'سكر ورز ومكرونة وشاي — أساسيات البيت في طلب واحد.',floats:['رز العمدة','سكر الصقر','مكرونة ستار','شاي العروسة'],cls:'s-moona',pick:'سكر الصقر'},
 {n:'04',label:'الجبن',cat:'cheese',ghost:'جبن',title:['جبن طازة','لفطار يشرفك'],sub:'دومتي والمراعي ورودس وعبور لاند بأسعار يومية.',floats:['دومتي','المراعي','رودس','ألبان'],cls:'s-cheese',pick:'جبنة دومتي'}];
export default function HomeClient({products,categories}){
 const [i,setI]=useState(2),[toast,setToast]=useState(''),[paused,setPaused]=useState(false),[sel,setSel]=useState({});
 useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return; const t=setInterval(()=>setI(v=>(v+1)%4),4600); return ()=>clearInterval(t)},[paused]);
 const st=states[i]; const pick=name=>products.find(p=>p.name.includes(name)&&p.retailPrice);
 const hero=pick(st.pick)||products.find(p=>p.category===st.cat&&p.retailPrice);
 const bundles=[
  {t:'مؤنة الشهر الأساسية',d:'باقة الأسبوع المميزة',items:['سكر الصقر','رز العمدة','مكرونة ستار','شاي العروسة','زيت كريستال عباد']},
  {t:'الفطار والمشروبات',d:'جبن وشاي وقهوة',items:['جبنة رودس','شاي العروسة','قهوة سادة','جبنة دومتي']},
  {t:'الطبخ اليومي',d:'زيت وصلصة ومرق وتونة',items:['زيت كريستال عباد','صلصة هاينز','تونة دولفين','مرق','مكرونة ستار']}].map(b=>({...b,ps:b.items.map(pick).filter(Boolean)}));
 const builder=[['سكر','سكر الصقر'],['رز','رز العمدة'],['زيت','زيت كريستال عباد'],['سمنة','سمن'],['مكرونة','مكرونة ستار'],['شاي','شاي العروسة']].map(x=>({label:x[0],p:pick(x[1])})).filter(x=>x.p);
 const builderTotal=builder.filter(x=>sel[x.label]).reduce((s,x)=>s+x.p.retailPrice,0);
 const brands=['كريستال','العروسة','ستار','بساطا','هلا','صني','عافية','دومتي','المراعي','عبور لاند','رودس','هاينز','هارفست','ماجي','دولفين','أبو عوف','النجار','المعبود','نسكافيه','تانج','قوت','روابي','الأصيل','الصقر','العمدة'];
 const cats=[...Object.entries(categories),['offers','عروض']];
 const count=k=>k==='offers'?products.filter(p=>p.isOffer).length:products.filter(p=>p.category===k).length;
 return <>
 <section className="oldHero">
  <div className="oldHeroInner">
   <div className="glowLogo"><span>خ</span><small>الخياط أبو هلال</small></div>
   <p className="oldBadge">كل احتياجاتك الغذائية في مكان واحد</p>
   <h1 className="hugeGold">الخياط</h1>
   <p className="oldSub">أبو هلال للمواد الغذائية</p>
   <div className="ribbon"><span>جودة.. ثقة.. توفير</span></div>
   <p className="oldTag">مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك · جملة وقطاعي في المنيا</p>
   <div className="ctaRow center"><a className="btn gold big" href="/products">تسوق الآن</a><a className="btn glass big" href="/#offers">عروض الخميس والجمعة</a></div>
   <form className="heroSearch oldSearch" action="/products"><input name="q" placeholder="ابحث عن منتج… زيت، سكر، بهارات"/><button>ابحث</button></form>
   <div className="stats oldStats"><span><b>{products.length}</b> منتج</span><span><b>{Object.keys(categories).length}</b> قسم</span><span><b>{products.filter(p=>p.isOffer).length}</b> عروض</span><span>مفتوح دائمًا · توصيل داخل المنيا</span></div>
  </div>
 </section>
 <section className="wrap oldCats">
  <h2 className="secTitle">تصنيفات المؤنة <small>كل احتياجاتك الغذائية في مكان واحد</small></h2>
  <div className="catTiles">{cats.map(([k,v])=><a key={k} href={k==='offers'?'/products?q=عرض':`/products?cat=${k}`} className="catTile"><span className="catIcon">خ</span><b>{v}</b><small>{count(k)} منتج · عرض الكل ←</small></a>)}</div>
  <div className="featureStrip oldFeatures">{['جودة مضمونة','أسعار منافسة','خدمة متميزة'].map(x=><b key={x}>{x}</b>)}<a className="btn gold" href="/products">تسوق الآن</a></div>
 </section>
 <section className="wrap trustWrap"><div className="trust five">{[['توصيل داخل المنيا','اسأل عن الرسوم واتساب'],['الدفع عند الاستلام','كاش عند وصول الطلب'],['سعر الجملة للقطاعي','بنكسّر الأسعار في المنيا'],['مفتوح دائمًا','حي مكة، شارع المجري'],['طلب واتساب','ابعت طلبك بسرعة']].map(x=><div key={x[0]}><b>{x[0]}</b><p>{x[1]}</p></div>)}</div>
 <div className="offerTiles">
  <a href="/#offers" className="tile big"><small>كل أسبوع</small><h2>عروض نهاية الأسبوع</h2><p>ادخل دلوقتي ←</p></a>
  <a href="/#bundles" className="tile"><small>جاهزة بضغطة</small><h2>مؤنة الشهر الأساسية</h2><p>ادخل دلوقتي ←</p></a>
  <a href="/wholesale" className="tile dark"><small>للمحلات والتجار</small><h2>قائمة أسعار الجملة</h2><p>ادخل دلوقتي ←</p></a></div>
 <h2 className="secTitle">تصنيفات المؤنة <small>كل احتياجاتك الغذائية في مكان واحد</small></h2>
 <div className="bento">{cats.map(([k,v],idx)=><a key={k} href={k==='offers'?'/products?q=عرض':`/products?cat=${k}`} className={`bentoCard b${idx%6} ${[0,7,12].includes(idx)?'wide':''} ${[3,9].includes(idx)?'tall':''}`}><em>{count(k)} منتج</em><span>{v}</span><small>عرض الكل ←</small></a>)}</div></section>
 <div className="marquee"><div>{['بنكسّر الأسعار في المنيا','جودة.. ثقة.. توفير','عروض الخميس والجمعة','جملة وقطاعي','مؤنة الشهر الأساسية','عطارة الخياط','الدفع عند الاستلام'].concat(['بنكسّر الأسعار في المنيا','جودة.. ثقة.. توفير','عروض الخميس والجمعة','جملة وقطاعي','مؤنة الشهر الأساسية','عطارة الخياط','الدفع عند الاستلام']).map((c,k)=><span key={k}>{c} ✦</span>)}</div></div>
 <section className="masonryWrap"><h2 className="secTitle light">من العطارة لحد المؤنة</h2><div className="masonry">
  {[['عطارة وتوابل','tall'],['مكسرات وياميش',''],['بقوليات البيت',''],['أساسيات كل يوم','tall'],['جبن وفطار',''],['مرق وتونة','']].map((x,k)=><a key={x[0]} href="/products" className={`mCard visual v${k} ${x[1]}`}><span>{x[0]}</span></a>)}
  <div className="mCard msg">بنكسّر<br/>الأسعار<br/>في المنيا</div></div></section>
 <section className="wrap" id="offers"><div className="offersBanner"><div><small>كل أسبوع</small><h2>عروض الخميس والجمعة</h2><p>أقل الأسعار من قائمة المحل اليومية</p><a className="btn lightBtn" href="/products">شوف كل العروض</a></div>
 <div className="offerMini"><ProductGrid products={products.filter(x=>x.isOffer).slice(0,2)}/></div></div></section>
 <section className="wrap" id="bundles"><h2 className="secTitle">باقات جاهزة <small>إجماليها مجموع أسعار القائمة الحقيقية</small></h2>
 <div className="bundleGrid">{bundles.map((b,bi)=><article className={`bundle ${bi===0?'featuredBundle':''}`} key={b.t}><span className="bundlePill">{b.ps.length} منتجات</span>{bi===0&&<span className="bundleTag">باقة الأسبوع المميزة</span>}<h3>{b.t}</h3><p>{b.d}</p><ul>{b.ps.map(p=><li key={p.id}>✓ {p.name} {p.unit} <b>{p.retailPrice} ج.م</b></li>)}</ul>
 <div className="bundleFoot"><span>إجمالي مكوناتها بسعر القائمة<b>{b.ps.reduce((s,p)=>s+p.retailPrice,0)} ج.م</b></span><button onClick={()=>{b.ps.forEach(p=>addToCart(p));setToast(`اتضافت باقة ${b.t} للسلة`)}}>ضيف الباقة للسلة</button></div></article>)}</div>
 <div className="builder"><div><small>على قد بيتك</small><h2>ابنِ مؤنة شهرك</h2><p>اختار الأساسيات وهنحسب الإجمالي على طول.</p><b className="builderTotal">{builderTotal} ج.م</b><br/><button className="btn gold" onClick={()=>{builder.filter(x=>sel[x.label]).forEach(x=>addToCart(x.p));setToast('اتضافت مؤنتك للسلة')}}>ضيف مؤنتك للسلة</button></div>
 <div className="builderGrid">{builder.map(x=><button key={x.label} className={sel[x.label]?'on':''} onClick={()=>setSel({...sel,[x.label]:!sel[x.label]})}><ProductImage product={x.p} compact/><span>{x.label}</span><b>{x.p.retailPrice} ج.م</b><em>{sel[x.label]?'✓':'+'}</em></button>)}</div></div></section>
 <section className="wrap"><h2 className="secTitle">مختارات المحل <small>الأكثر طلبًا عندنا</small></h2><ProductGrid products={products.filter(x=>x.featured).slice(0,10)}/></section>
 <section className="wrap"><h2 className="secTitle">وصل حديثًا</h2><ProductGrid products={products.slice(-10)}/><p className="center"><a className="btn" href="/products">تصفح كل المنتجات</a></p></section>
 <section className="wrap"><h2 className="secTitle">أشهر البراندات عندنا</h2><div className="brands">{brands.map(b=><a key={b} href={`/products?q=${encodeURIComponent(b)}`}>{b} ({products.filter(p=>p.name.includes(b)).length})</a>)}</div>
 <div className="featureStrip">{['جودة مضمونة','أسعار منافسة','خدمة متميزة'].map(x=><b key={x}>{x}</b>)}<a className="btn gold" href="/products">تسوق الآن</a></div>
 <h2 className="secTitle">ليه الخياط؟</h2><div className="why">{[['جودة تشرفك','منتجات أصلية من المحل'],['سعر يوفر جيبك','أسعار جملة للقطاعي'],['كل المؤنة في مكان واحد','مواد غذائية وعطارة'],['خدمة قريبة منك','في حي مكة بالمنيا']].map(x=><div key={x[0]}><b>{x[0]}</b><p>{x[1]}</p></div>)}</div>
 <div className="wholesaleBanner"><span className="pill">للمحلات والتجار</span><h2>أسعار الجملة من الخياط</h2><p>اطلب قائمة أسعار الجملة وهنرد عليك.</p><a className="btn gold" href="/wholesale">اطلب قائمة الجملة</a></div>
 <div className="story darkStory"><div className="storyBadge">خ<span>الخياط أبو هلال</span></div><div><h2>حكاية الخياط أبو هلال للمواد الغذائية</h2><p>اسم عيلة وثقة في المنيا. محل مواد غذائية وعطارة في حي مكة، بيبيع جملة وقطاعي بجودة تشرفك وسعر يوفر جيبك.</p>
 <p>الإدارة: <b>عبدالرحمن محمد</b> · مساعد الإدارة: <b>يوسف إسماعيل</b><br/><a href="tel:+201033834796">01033834796</a> · المنيا - حي مكة - شارع المجري - عند صيدلية مروان</p></div></div>
 <h2 className="secTitle">أسئلة شائعة</h2><div className="faq">
 {[['التوصيل فين؟','بنوصل داخل المنيا، واسأل عن الرسوم والميعاد واتساب.'],['الدفع إزاي؟','الدفع عند الاستلام كاش.'],['في أسعار جملة؟','أيوه، جملة وقطاعي.'],['عروض الخميس والجمعة؟','عروض خاصة كل خميس وجمعة.'],['المحل فين؟','المنيا - حي مكة - شارع المجري - عند صيدلية مروان.'],['مواعيدكم؟','مفتوح دائمًا.'],['أطلب إزاي؟','من السلة هنا أو واتساب المحل.'],['أتواصل إزاي؟','01033834796 أو واتساب المحل.']].map((x,k)=><details key={x[0]} open={k===0}><summary>{k+1}. {x[0]}</summary><p>{x[1]}</p></details>)}
 </div>
 <div className="aboutStrip"><div><h2>الخياط.. اسم عيلة وثقة</h2><p>المنيا - حي مكة - شارع المجري - عند صيدلية مروان · مفتوح دائمًا · يوجد توصيل</p><p>الإدارة: عبدالرحمن محمد · مساعد الإدارة: يوسف إسماعيل · <a href="tel:+201033834796">01033834796</a></p></div><a className="btn" href="/contact">تواصل معنا</a></div>
 </section>
 {toast&&<div className="toast">{toast} · <a href="/checkout">شوف السلة</a></div>}
 </>}
