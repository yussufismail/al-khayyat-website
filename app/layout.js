import './globals.css';
export const metadata={title:'الخياط أبو هلال للمواد الغذائية | جودة.. ثقة.. توفير',description:'مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك — مواد غذائية وعطارة جملة وقطاعي في المنيا، عروض الخميس والجمعة وتوصيل.',openGraph:{title:'الخياط أبو هلال للمواد الغذائية',description:'جودة.. ثقة.. توفير — مواد غذائية وعطارة جملة وقطاعي في المنيا',type:'website',locale:'ar_EG'}};
export default function Layout({children}){return <html lang="ar" dir="rtl"><body>
<div className="announce">بنكسّر الأسعار في المنيا · عروض الخميس والجمعة · أسعار جملة للقطاعي · <a href="tel:+201033834796">01033834796</a></div>
<header><a className="brand" href="/"><span className="logoMark">خ</span><span>الخياط أبو هلال <small>للمواد الغذائية</small></span></a>
<nav><a href="/">الرئيسية</a><a href="/products">المنتجات</a><a href="/#offers">العروض</a><a href="/wholesale">الجملة</a><a href="/contact">تواصل معنا</a></nav>
<div className="headActions"><form className="headSearch" action="/products"><input name="q" placeholder="ابحث عن منتج…"/><button>بحث</button></form><a className="cartBtn" href="/checkout">السلة</a></div></header>
{children}
<footer><div className="footGrid"><div><b className="footBrand">الخياط أبو هلال للمواد الغذائية</b><p>جودة.. ثقة.. توفير<br/>مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك.</p></div>
<div><h4>تواصل</h4><p>المنيا - حي مكة - شارع المجري - عند صيدلية مروان</p><p>الإدارة: عبدالرحمن محمد<br/>مساعد الإدارة: يوسف إسماعيل</p><p><a href="tel:+201033834796">01033834796</a></p></div>
<div><h4>روابط</h4><p><a href="/products">المنتجات</a><br/><a href="/wholesale">طلب أسعار الجملة</a><br/><a href="/checkout">السلة وإتمام الطلب</a><br/><a href="/admin">لوحة التحكم</a></p></div>
<div><h4>تابعنا</h4><p><a href="https://wa.me/201006116673">واتساب</a><br/><a href="https://www.facebook.com/share/1Dpo3pYikK/">فيسبوك</a><br/><a href="https://www.instagram.com/elkya_t?knvt=MXBwbWR1MTIwbnR5MQ==">إنستجرام</a><br/><a href="https://www.tiktok.com/@user1575716159927?_r=1&_t=ZS-9CLEHg2HSXE">تيك توك</a><br/><a href="https://youtube.com/@abdla-b7i?si=AG9sZZmNspSeETLd">يوتيوب</a></p></div></div>
<p className="copy">© الخياط أبو هلال للمواد الغذائية — المنيا · مفتوح دائمًا</p></footer>
<a className="waFloat" href="https://wa.me/201006116673" aria-label="واتساب">واتساب</a>
<nav className="bottomNav"><a href="/">الرئيسية</a><a href="/products">المنتجات</a><a href="/wholesale">الجملة</a><a href="/checkout">السلة</a><a href="/contact">تواصل</a></nav>
</body></html>}
