import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
BadgeCheck, BadgePercent, Check, ChevronLeft, Clock, Handshake, Headphones,
ChevronDown, Flame, Home as HomeIcon, Info, Instagram, LayoutGrid, MapPin, MessageCircle,
Facebook, Minus, Package, Pencil, Phone, Plus, Search, ShieldCheck, ShoppingCart, Youtube,
Sparkles, Store, Tag, Trash2, Truck, User, Wheat, X, ArrowUp, Banknote, LayoutDashboard, SlidersHorizontal,
Pause, Play, Eye, RotateCcw, ChevronRight
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import logoImg from "./assets/logo.jpg";
import heroImg from "./assets/hero.webp";
import grainsImg from "./assets/grains.webp";
import oilsImg from "./assets/oils.webp";
import spicesImg from "./assets/spices.webp";
import essentialsImg from "./assets/essentials.webp";
import offersImg from "./assets/offers.webp";
import shopImg from "./assets/shop.webp";
import wholesaleImg from "./assets/wholesale.webp";
import nutsImg from "./assets/nuts.webp";
import legumesImg from "./assets/legumes.webp";
import cannedImg from "./assets/canned.webp";
import detergentsImg from "./assets/detergents.webp";
import dairyImg from "./assets/dairy.webp";
import woodImg from "./assets/wood.webp";
import { PRODUCT_IMAGES } from "./productImages";


type Product = ApiResponse<typeof api, "getCatalog">["products"][number];
type View = "home" | "products" | "cart" | "wholesale" | "about" | "admin";
type Mode = "retail" | "wholesale";

const WA = "https://wa.me/201006116673";
const FB_URL = "https://www.facebook.com/share/1Dpo3pYikK/";
const IG_URL = "https://www.instagram.com/elkya_t?knvt=MXBwbWR1MTIwbnR5MQ==";
const TIKTOK_URL = "https://www.tiktok.com/@user1575716159927?_r=1&_t=ZS-9CLEHg2HSXE";
const YT_URL = "https://youtube.com/@abdla-b7i?si=AG9sZZmNspSeETLd";
const PHONE_DISPLAY = "0100 611 6673";
const PHONE2_DISPLAY = "0103 383 4796";
const PHONE2_TEL = "tel:+201033834796";
const ADDRESS = "المنيا - حي مكة - شارع المجري - عند صيدلية مروان (اسم الشهرة حالياً باسم الدكتورة ياسمين)";

const CATEGORIES = [
  { key: "all", label: "الكل", img: offersImg , intro: "كل منتجات الخياط أبو هلال للمواد الغذائية في المنيا: سكر ورز ومكرونة وزيوت وسمن وشاي وقهوة وجبن وبقوليات وصلصة، جملة وقطاعي بسعر الجملة للقطاعي." },
  { key: "sugar", label: "السكر", img: PRODUCT_IMAGES["sugar-saqr"] ?? grainsImg , intro: "سكر بأنواعه وأحجامه من قائمة أسعارنا اليومية، للبيت وللتجار والمحلات في المنيا، بسعر الجملة للقطاعي." },
  { key: "rice", label: "الأرز ولقمة هنية", img: PRODUCT_IMAGES["rice-omda"] ?? grainsImg , intro: "رز وأرز بأنواع وأحجام مختلفة لحد الشكارة، ولقمة هنية، من مؤنة الشهر الأساسية عند الخياط أبو هلال للمواد الغذائية في المنيا." },
  { key: "pasta", label: "المكرونة", img: PRODUCT_IMAGES["pasta-star"] ?? essentialsImg , intro: "مكرونة بجميع الأشكال والأحجام وسباجتي ومكرونتو، بأسعار قائمة الخياط أبو هلال للمواد الغذائية اليومية جملة وقطاعي." },
  { key: "oils", label: "زيوت الطعام", img: PRODUCT_IMAGES["oil-crystal-sun"] ?? oilsImg , intro: "زيوت طعام عباد الشمس وذرة وزيوت قلي بأحجام من اللتر لحد الجركن، لأشهر البراندات وبسعر الجملة للقطاعي في المنيا." },
  { key: "ghee", label: "السمن", img: PRODUCT_IMAGES["ghee-qout"] ?? oilsImg , intro: "سمن نباتي بأحجام من الكيس لحد 11 كيلو، لأشهر البراندات، للبيت والمطاعم والمحلات في المنيا." },
  { key: "tea", label: "الشاي", img: PRODUCT_IMAGES["tea-arosa"] ?? essentialsImg , intro: "شاي العروسة بأحجامه المختلفة، من الباكو لحد اللفة الكاملة، بأسعار الجملة للقطاعي." },
  { key: "canned", label: "مرق وتونة وإضافات", img: PRODUCT_IMAGES["tuna-dolphin"] ?? cannedImg , intro: "مرقة وتونة وإضافات طبخ جاهزة من براندات معروفة، بأسعار قائمتنا اليومية." },
  { key: "drinks", label: "قهوة ومشروبات وعصائر", img: PRODUCT_IMAGES["break"] ?? essentialsImg , intro: "قهوة وبن ونسكافيه وكابتشينو وسحلب وعصائر، كل مشروبات بيتك من مكان واحد في المنيا." },
  { key: "bulk", label: "بضائع سائبة", img: PRODUCT_IMAGES["tahini"] ?? essentialsImg , intro: "بضائع سائبة بالكيلو: طحينة وحلاوة وعسل وخل وزيت وسمن سائب، تتوزن على قد احتياجك." },
  { key: "cheese", label: "الجبن", img: PRODUCT_IMAGES["cheese-domty"] ?? dairyImg , intro: "جبن بأنواع وبراندات معروفة للفطار والسندويتشات، بأسعار تنافسية جملة وقطاعي." },
  { key: "legumes", label: "بقوليات ومواد متنوعة", img: legumesImg , intro: "بقوليات ومواد متنوعة: عدس ولوبيا وفاصوليا وفشار وتمر وزبيب وبهارات، من عطارة الخياط أبو هلال للمواد الغذائية." },
  { key: "sauce", label: "الصلصة", img: PRODUCT_IMAGES["sauce-heinz"] ?? cannedImg , intro: "صلصة طماطم ظرف وبرطمان وصفيح من براندات معروفة، بأسعار قائمتنا اليومية." },
  { key: "offers", label: "عروض الخميس والجمعة", img: offersImg , intro: "عروض الخميس والجمعة والعروض الخاصة عند الخياط أبو هلال للمواد الغذائية — تابعها أول بأول واطلب قبل ما تخلص." },
] as const;

const IMAGES: Record<string, string> = {
  grains: grainsImg, oils: oilsImg, spices: spicesImg,
  essentials: essentialsImg, offers: offersImg, hero: heroImg,
  nuts: nutsImg, legumes: legumesImg, canned: cannedImg,
  detergents: detergentsImg, dairy: dairyImg,
  ...PRODUCT_IMAGES,
};
const displayDesc = (d: string) => d.replace("[صورة توضيحية]", "").trim();
const isFallbackImg = (d: string) => d.includes("[صورة توضيحية]");
const catLabel = (key: string) => CATEGORIES.find((c) => c.key === key)?.label ?? key;
const priceOf = (p: Product, mode: Mode) => (mode === "wholesale" ? p.wholesalePrice : p.retailPrice);
const fmt = (n: number) => `${n.toLocaleString("en-US")} ج.م`;
const isOut = (p: Product) => p.stockQty != null && p.stockQty <= 0;
// Discount only from a real old price the shop set in the admin panel.
const discountPct = (p: Product, mode: Mode) => {
  const price = priceOf(p, mode);
  if (price == null || p.oldPrice == null || p.oldPrice <= price) return null;
  return Math.round(((p.oldPrice - price) / p.oldPrice) * 100);
};

/* Arabic search: normalize hamza/taa-marbuta/yaa + Egyptian colloquial synonyms. */
const normalizeAr = (s: string) => s.toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g, "")
  .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
  .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
  .trim();
const SEARCH_SYNONYMS: Record<string, string[]> = {
  "ارز": ["رز"], "رز": ["ارز"], "سمنه": ["سمن"], "سمن": ["سمنه"],
  "بهارات": ["عطاره", "توابل", "سبع بهارات"], "توابل": ["بهارات", "عطاره"],
  "عطاره": ["بهارات", "توابل"], "ياميش": ["تمر", "زبيب", "مكسرات"],
  "فطار": ["جبن", "شاي", "قهوه"], "مونه": ["سكر", "رز", "زيت", "مكرونه"],
  "طماطم": ["صلصه"], "صلصه": ["طماطم"], "شوكولاته": ["شوكلت", "هوت شوكلت"],
  "كرستال": ["كريستال"], "عروسه": ["العروسه"], "بن": ["قهوه"], "قهوه": ["بن"],
  "عصير": ["تانج", "فروتي"], "جبنه": ["جبن"], "لبن": ["جبن", "البان"],
  "زيت قلي": ["زيت"], "حلو": ["حلاوه", "عسل"], "مشروبات": ["قهوه", "شاي", "نسكافيه"],
};
function matchesSearch(p: Product, query: string): boolean {
  const q = normalizeAr(query);
  if (!q) return true;
  const hay = normalizeAr(`${p.name} ${p.unit} ${p.description} ${catLabel(p.category)}`);
  return q.split(/\s+/).every((token) =>
    hay.includes(token) || (SEARCH_SYNONYMS[token] ?? []).some((syn) => hay.includes(normalizeAr(syn))));
}
/* Price-per-kg / per-litre, only when the listed unit parses unambiguously. */
function parseMeasure(unit: string): { amount: number; kind: "kg" | "litre" } | null {
  const u = unit.trim();
  if (!u || u.includes("/")) return null;
  if (u === "للكيلو") return { amount: 1, kind: "kg" };
  if (u.includes("نصف كيلو")) return { amount: 0.5, kind: "kg" };
  if (u.includes("ربع كيلو")) return { amount: 0.25, kind: "kg" };
  const kg = u.match(/([\d.]+)\s*كيلو/);
  if (kg?.[1]) return { amount: Number(kg[1]), kind: "kg" };
  if (u === "كيلو" || u.startsWith("كيلو ")) return { amount: 1, kind: "kg" };
  const g = u.match(/([\d.]+)\s*(?:جم|جرام)/);
  if (g?.[1]) return { amount: Number(g[1]) / 1000, kind: "kg" };
  const l = u.match(/([\d.]+)\s*لتر/);
  if (l?.[1]) return { amount: Number(l[1]), kind: "litre" };
  const ml = u.match(/([\d.]+)\s*مل/);
  if (ml?.[1]) return { amount: Number(ml[1]) / 1000, kind: "litre" };
  return null;
}
function unitPrice(p: Product, mode: Mode): string | null {
  const price = priceOf(p, mode);
  const m = parseMeasure(p.unit);
  if (price == null || !m || m.amount <= 0 || m.amount === 1) return null;
  const value = price / m.amount;
  const shown = value >= 100 ? Math.round(value).toLocaleString("en-US") : String(Math.round(value * 10) / 10);
  return `يعني ${m.kind === "kg" ? "الكيلو" : "اللتر"} بـ ${shown} ج.م`;
}
const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
};
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setShown(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setShown(true); io.disconnect(); }
    }, { threshold: 0.08 });
    io.observe(el);
    const fallback = window.setTimeout(() => setShown(true), 2500);
    return () => { io.disconnect(); window.clearTimeout(fallback); };
  }, []);
  return <div ref={ref} className={shown ? "reveal-in" : "reveal-wait"}>{children}</div>;
}

export function App() {
  const queryClient = useQueryClient();
  const catalog = useQuery({ queryKey: ["catalog"], queryFn: () => api.getCatalog({}) });
  const [view, setView] = useState<View>("home");
  const [mode, setMode] = useState<Mode>("retail");
  const [category, setCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<Product | null>(null);
  const [toast, setToast] = useState("");

  const products = catalog.data?.products ?? [];
  const cartItems = useMemo(
    () => Object.entries(cart)
      .map(([id, qty]) => ({ product: products.find((p) => p.id === Number(id)), qty }))
      .filter((i): i is { product: Product; qty: number } => !!i.product && i.qty > 0),
    [cart, products],
  );
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  };
  const setQty = (id: number, qty: number) => setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));
  const addToCart = (p: Product, qty = 1) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + qty }));
    showToast(`اتضاف ${p.name} للسلة`);
  };
  const addQuantitiesToCart = (list: Array<{ product: Product; qty: number }>) => {
    setCart((c) => {
      const next = { ...c };
      for (const item of list) next[item.product.id] = (next[item.product.id] ?? 0) + item.qty;
      return next;
    });
    showToast("رجّعنا طلبك اللي فات للسلة");
  };
  const addManyToCart = (list: Product[]) => {
    setCart((c) => {
      const next = { ...c };
      for (const item of list) next[item.id] = (next[item.id] ?? 0) + 1;
      return next;
    });
    showToast("اتضافت الباقة كلها للسلة");
  };
  const go = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openCategory = (key: string) => {
    setCategory(key);
    go("products");
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[var(--bg)] pb-20 text-[var(--text)] lg:pb-0">
      <div className="bg-gradient-to-l from-[#2b0608] via-[#7a0d12] to-[#2b0608] px-4 py-2 text-center text-sm font-black text-[#ffe9b8]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5"><BadgePercent className="h-4 w-4 text-[var(--gold-light)]" /> عروض الخميس والجمعة</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex"><Truck className="h-4 w-4 text-[var(--gold-light)]" /> توصيل داخل المنيا — الدفع عند الاستلام</span>
          <a href={WA} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline decoration-[var(--gold)] underline-offset-4">
            <Phone className="h-4 w-4 text-[var(--gold-light)]" /> <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <a href={PHONE2_TEL} aria-label={`اتصل بينا على ${PHONE2_DISPLAY}`} className="inline-flex items-center gap-1.5 underline decoration-[var(--gold)] underline-offset-4">
            <Phone className="h-4 w-4 text-[var(--gold-light)]" /> <span dir="ltr">{PHONE2_DISPLAY}</span>
          </a>
        </span>
      </div>
      <Header view={view} go={go} cartCount={cartCount} mode={mode} setMode={setMode}
        onCategory={openCategory} onSearch={(q) => { setSearch(q); go("products"); }} />
      {view === "home" && (
        <Home
          products={products} loading={catalog.isPending} mode={mode}
          onCategory={openCategory} onAdd={addToCart} onAddMany={addManyToCart} onAddQuantities={addQuantitiesToCart} onSelect={setSelected} go={go} cart={cart} setQty={setQty}
          onBrand={(b) => { setSearch(b); setCategory("all"); go("products"); }}
        />
      )}
      {view === "products" && (
        <ProductsView
          products={products} loading={catalog.isPending} mode={mode} setMode={setMode}
          category={category} setCategory={setCategory} search={search} setSearch={setSearch}
          onAdd={addToCart} onSelect={setSelected} cart={cart} setQty={setQty}
        />
      )}
      {view === "cart" && (
        <CartView
          items={cartItems} mode={mode} setCart={setCart} go={go} showToast={showToast}
          invalidate={() => queryClient.invalidateQueries({ queryKey: ["admin"] })}
        />
      )}
      {view === "wholesale" && <WholesaleView showToast={showToast} />}
      {view === "about" && <AboutView showToast={showToast} />}
      {view === "admin" && <AdminView products={products} showToast={showToast} />}
      <Footer go={go} onCategory={openCategory} />
      {cartCount > 0 && view !== "cart" && (
        <button type="button" onClick={() => go("cart")} aria-label={`افتح السلة، ${cartCount} منتج`}
          className="anim-rise font-display fixed bottom-safe-offset-24 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#7A0E14] py-3 pl-6 pr-4 text-lg font-black text-[#FFF8EC] shadow-2xl shadow-black/40 ring-2 ring-[#C9A227] transition hover:scale-105 lg:bottom-safe-offset-5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A227] text-[#2b0608]">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -left-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-black text-[#7A0E14]">{cartCount}</span>
          </span>
          شوف السلة
        </button>
      )}
      <a
        href={WA} target="_blank" rel="noreferrer" aria-label="اطلب واتساب"
        className="fixed bottom-safe-offset-5 left-4 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#1faa55] text-white shadow-2xl shadow-black/30 transition hover:scale-110 lg:flex"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <nav aria-label="التنقل السريع" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e8c766]/30 bg-[#4a050a]/97 pb-safe text-[#ffe9b8] shadow-2xl backdrop-blur lg:hidden">
        <div className="grid grid-cols-5">
          {([
            ["home", "الرئيسية", HomeIcon], ["products", "المنتجات", LayoutGrid],
            ["cart", "السلة", ShoppingCart], ["wholesale", "الجملة", Store], ["admin", "حسابي", User],
          ] as Array<[View, string, typeof HomeIcon]>).map(([v, label, Icon]) => (
            <button key={v} type="button" onClick={() => go(v)} aria-label={label} aria-current={view === v ? "page" : undefined}
              className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 py-2 text-xs font-black ${view === v ? "text-[var(--gold-light)]" : "text-white/75"}`}>
              <Icon className="h-6 w-6" />
              {label}
              {v === "cart" && cartCount > 0 && (
                <span className="absolute left-1/2 top-1 flex h-5 min-w-5 -translate-x-4 items-center justify-center rounded-full bg-[var(--gold)] px-1 text-[11px] font-black text-[#4a050a]">{cartCount}</span>
              )}
            </button>
          ))}
        </div>
      </nav>
      {selected && (
        <ProductModal key={selected.id} product={selected} products={products} mode={mode} onClose={() => setSelected(null)}
          onSelect={setSelected} onAdd={(p, q) => { addToCart(p, q); setSelected(null); }} />
      )}
      {toast && (
        <div role="status" className="anim-rise fixed bottom-safe-offset-24 right-1/2 z-50 flex translate-x-1/2 items-center gap-2 rounded-full bg-[var(--red-deep)] px-5 py-3 font-bold text-[#ffe9b8] shadow-2xl">
          <Check className="h-5 w-5 text-[var(--gold-light)]" /> {toast}
        </div>
      )}
    </div>
  );
}

/* ---------------- Header ---------------- */
function Header({ view, go, cartCount, mode, setMode, onCategory, onSearch }: {
  view: View; go: (v: View) => void; cartCount: number; mode: Mode; setMode: (m: Mode) => void;
  onCategory: (k: string) => void; onSearch: (q: string) => void;
}) {
  const [q, setQ] = useState("");
  const links: Array<{ label: string; icon: typeof HomeIcon; active: boolean; action: () => void }> = [
    { label: "الرئيسية", icon: HomeIcon, active: view === "home", action: () => go("home") },
    { label: "المنتجات", icon: LayoutGrid, active: view === "products", action: () => go("products") },
    { label: "العروض", icon: BadgePercent, active: false, action: () => onCategory("offers") },
    { label: "الجملة", icon: Store, active: view === "wholesale", action: () => go("wholesale") },
    { label: "من نحن", icon: Info, active: view === "about", action: () => go("about") },
    { label: "تواصل معنا", icon: Headphones, active: false, action: () => go("about") },
    { label: "حسابي", icon: User, active: view === "admin", action: () => go("admin") },
  ];
  return (
    <header className="sticky top-0 z-40 bg-[#4a050a] pt-safe text-[#fff3d6] shadow-lg shadow-black/25">
      <div className="mx-auto flex max-w-[92rem] items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4">
        <button type="button" onClick={() => go("home")} aria-label="الخياط أبو هلال للمواد الغذائية - الرئيسية" className="flex min-w-0 items-center gap-2 text-right sm:shrink-0 sm:gap-3">
          <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية" className="h-10 w-10 rounded-full object-cover ring-2 ring-[var(--gold)] sm:h-12 sm:w-12" />
          <span className="leading-tight">
            <span className="font-display block text-[13px] font-black leading-snug sm:whitespace-nowrap sm:text-lg">الخياط أبو هلال للمواد الغذائية</span>
            <span className="hidden text-xs font-bold text-[var(--gold-light)] sm:block">بنكسر الأسعار في المنيا — جملة وقطاعي</span>
          </span>
        </button>
        <form className="relative mx-2 hidden min-w-0 flex-1 xl:block"
          onSubmit={(e: FormEvent) => { e.preventDefault(); onSearch(q); }}>
          <span className="sr-only">ابحث عن منتج</span>
          <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#e8c766]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن منتج…"
            aria-label="ابحث عن منتج"
            className="w-full rounded-full bg-white/10 py-2.5 pl-4 pr-12 font-bold text-white placeholder:text-white/60 ring-1 ring-[#e8c766]/40 outline-none focus:ring-2 focus:ring-[var(--gold)]" />
        </form>
        <nav aria-label="أقسام الموقع" className="mr-auto hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <button key={l.label} type="button" onClick={l.action}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 font-bold transition ${l.active ? "bg-[var(--gold)] text-[#4a050a]" : "hover:bg-white/10"}`}>
              <l.icon className="h-4 w-4" /> {l.label}
            </button>
          ))}
        </nav>
        <div className="mr-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:mr-0">
          <div className="flex rounded-full bg-white/10 p-1" role="group" aria-label="نوع السعر">
            {(["retail", "wholesale"] as Mode[]).map((m) => (
              <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
                className={`rounded-full px-2 py-1.5 text-[11px] font-black transition sm:px-3 sm:text-sm ${mode === m ? "bg-[var(--gold)] text-[#4a050a]" : "text-[#ffe9b8]"}`}>
                {m === "retail" ? "قطاعي" : "جملة"}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go("cart")} aria-label={`السلة، ${cartCount} منتج`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[var(--red-bright)] text-white shadow-lg transition hover:scale-105 sm:h-11 sm:w-11">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -left-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--gold)] px-1 text-xs font-black text-[#4a050a]">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
      <nav aria-label="أقسام الموقع للموبايل" className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-2.5 lg:hidden">
        {links.map((l) => (
          <button key={l.label} type="button" onClick={l.action}
            className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold ${l.active ? "bg-[var(--gold)] text-[#4a050a]" : "bg-white/10"}`}>
            <l.icon className="h-3.5 w-3.5" /> {l.label}
          </button>
        ))}
      </nav>
      <div className="pattern-band h-3.5 bg-[#2b0608]" aria-hidden="true" />
    </header>
  );
}

/* ---------------- Home ---------------- */
function Home({ products, loading, mode, onCategory, onAdd, onAddMany, onAddQuantities, onSelect, go, cart, setQty, onBrand }: {
  products: Product[]; loading: boolean; mode: Mode;
  onCategory: (k: string) => void; onAdd: (p: Product) => void; onAddMany: (list: Product[]) => void;
  onAddQuantities: (list: Array<{ product: Product; qty: number }>) => void;
  onSelect: (p: Product) => void; go: (v: View) => void;
  cart: Record<number, number>; setQty: (id: number, qty: number) => void; onBrand: (b: string) => void;
}) {
  const offers = products.filter((p) => p.isOffer);
  // الأكثر مبيعًا: real order counts first; until orders build up, the
  // shop's featured picks stand in.
  const sold = products.filter((p) => p.salesCount > 0).sort((a, b) => b.salesCount - a.salesCount);
  const bestSellers = (sold.length >= 4 ? sold : products.filter((p) => p.featured)).slice(0, 10);
  const newArrivals = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id)
    .slice(0, 10);
  return (
    <main>
      <Hero go={go} products={products} mode={mode} onAdd={onAdd} onSelect={onSelect} onCategory={onCategory} />
      <CategoryCircles products={products} onCategory={onCategory} />
      {mode === "wholesale" && (
        <div className="bg-[#7A0E14] px-4 py-3 text-center font-black text-[#FFF8EC]">
          <Store className="ml-2 inline h-5 w-5 text-[#C9A227]" /> وضع الجملة مفعّل — الأسعار المعروضة أسعار جملة للتجار والمحلات
          <button type="button" onClick={() => go("wholesale")} className="mr-3 rounded-full bg-[#C9A227] px-4 py-1 text-sm text-[#2b0608]">اطلب قائمة الأسعار</button>
        </div>
      )}
      <section className="mx-auto max-w-[92rem] px-4 py-12">
        <SectionTitle title="تصنيفات المؤنة" sub="قائمة الأسعار والعروض اليومية — كل احتياجات بيتك في مكان واحد" />
        <div className="grid auto-rows-[12.5rem] grid-flow-dense grid-cols-2 gap-4 md:auto-rows-[14.5rem] md:grid-cols-4 xl:grid-cols-5">
          {CATEGORIES.slice(1).map((c, ci) => {
            const count = c.key === "offers" ? products.filter((x) => x.isOffer).length : products.filter((x) => x.category === c.key).length;
            return (
            <button key={c.key} type="button" onClick={() => onCategory(c.key)} aria-label={`${c.label}، ${count} منتج`}
              className={`tilt-card gold-frame group flex h-full flex-col overflow-hidden rounded-3xl bg-[#fff7e8] p-1.5 text-center shadow-xl shadow-red-900/20 ring-1 ring-[var(--border)] ${ci === 0 || ci === 7 || ci === 12 ? "col-span-2" : ""} ${ci === 3 || ci === 9 ? "md:row-span-2" : ""}`}>
              <span className="relative block min-h-0 flex-1 overflow-hidden rounded-[1.35rem]">
                <img src={c.img} alt={c.label} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" aria-hidden="true" />
                {count > 0 && <span className="font-display absolute bottom-2.5 right-2.5 rounded-full bg-white/[0.16] px-3 py-1 text-xs font-black text-white ring-1 ring-white/40 backdrop-blur-md">{count} منتج</span>}
              </span>
              <span className="font-display mt-1.5 flex items-center justify-center gap-1.5 rounded-[1.1rem] bg-[#FFF3D9] px-2 py-2.5 text-base font-black text-[var(--red-deep)] ring-1 ring-[var(--border)] transition group-hover:bg-[#7A0E14] group-hover:text-[#FFF8EC] md:text-lg">
                {c.label} <ChevronLeft className="h-4 w-4 text-[var(--gold)] transition group-hover:-translate-x-1" />
              </span>
            </button>
            );
          })}
        </div>
      </section>

      <Marquee />
      <TrustStrip />
      <Reveal><OfferTiles onCategory={onCategory} go={go} offerCount={offers.length} /></Reveal>
      <SpiceStory onCategory={onCategory} />
      <SpiceShelf products={products} mode={mode} onAdd={onAdd} onSelect={onSelect} />
      <SpiceMasonry onCategory={onCategory} />
      <OffersBanner offers={offers} mode={mode} onAdd={onAdd} onSelect={onSelect} onCategory={onCategory} cart={cart} setQty={setQty} />
      <Reveal><Bundles products={products} mode={mode} onAddMany={onAddMany} /></Reveal>
      <ReorderStrip products={products} mode={mode} onAddQuantities={onAddQuantities} />
      <MounaBuilder products={products} mode={mode} onAddMany={onAddMany} />
      <ProductSection rail title={sold.length >= 4 ? "الأكثر مبيعًا" : "مختارات المحل"}
        sub={sold.length >= 4
          ? (mode === "wholesale" ? "الأكثر طلبًا من التجار والمحلات" : "الأكثر طلبًا من عملائنا — بسعر الجملة للقطاعي")
          : "منتجات مميزة مختارة من قائمة أسعارنا — بسعر الجملة للقطاعي"}
        items={bestSellers} loading={loading} mode={mode} onAdd={onAdd} onSelect={onSelect} cart={cart} setQty={setQty} />
      <ProductSection title="وصل حديثًا" sub="أحدث ما أُضيف لقائمة منتجاتنا وأسعارنا اليومية"
        items={newArrivals} loading={loading} mode={mode} onAdd={onAdd} onSelect={onSelect} cart={cart} setQty={setQty} />
      <div className="pb-12 text-center">
        <button type="button" onClick={() => go("products")}
          className="font-display rounded-full bg-[var(--red)] px-8 py-3.5 text-lg font-black text-white shadow-xl shadow-red-900/30 transition hover:scale-105">
          تصفح كل المنتجات
        </button>
      </div>
      <BrandsStrip products={products} onBrand={onBrand} />
      <FeatureStrip go={go} />
      <WhyUs />
      <WholesaleBanner go={go} products={products} />
      <StoryTrust />
      <Faq />
      <AboutStrip go={go} />
    </main>
  );
}

/* Preview upgrade (2026-12-21): 3-slide hero carousel — بهارات / أرز / زيوت —
   over the approved wood storefront, glowing logo and huge gold الخياط.
   One light 3D stage (CSS perspective + parallax chips), pause control,
   swipe + arrows + dots, reduced-motion safe. Slides feature real products. */
function Hero({ go, products, mode, onAdd, onSelect, onCategory }: {
  go: (v: View) => void; products: Product[]; mode: Mode;
  onAdd: (p: Product) => void; onSelect: (p: Product) => void; onCategory: (k: string) => void;
}) {
  const reduced = usePrefersReducedMotion();
  const offerCount = products.filter((p) => p.isOffer).length;
  const pick = (cats: string[], namePart?: string) =>
    products.find((p) => cats.includes(p.category) && !isOut(p) && priceOf(p, mode) != null && (!namePart || p.name.includes(namePart)))
    ?? products.find((p) => cats.includes(p.category) && !isOut(p) && priceOf(p, mode) != null);
  const slides = [
    {
      key: "spices", num: "01", kicker: "العطارة والبهارات", ghost: "بهارات",
      title: "بهارات تظبط أكلك وتشرف سفرتك",
      text: "اطحن، اخلط، ذق — عطارة وبهارات وبقوليات بالكيلو من رف العطّار عندنا.",
      img: spicesImg, cat: "legumes", accent: "#e8a33d", product: pick(["legumes"], "بهارات"),
      chips: ["اطحن", "اخلط", "ذق"],
    },
    {
      key: "rice", num: "02", kicker: "الأرز والمؤنة", ghost: "أرز",
      title: "رز مؤنة الشهر بسعر الجملة",
      text: "أرز بأنواع وأحجام لحد الشكارة، وسكر ومكرونة وشاي — مؤنتك كاملة في طلب واحد.",
      img: grainsImg, cat: "rice", accent: "#e8c766", product: pick(["rice"]),
      chips: ["شكائر", "بسعر الجملة", "توصيل المنيا"],
    },
    {
      key: "oils", num: "03", kicker: "زيوت الطعام", ghost: "زيوت",
      title: "زيوت وسمنة لأشهر البراندات",
      text: "زيت عباد الشمس وذرة وزيوت قلي من اللتر لحد الجركن، للبيت والمطاعم والمحلات.",
      img: oilsImg, cat: "oils", accent: "#d4a017", product: pick(["oils"]),
      chips: ["عباد الشمس", "ذرة", "جراكن جملة"],
    },
  ];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const touchX = useRef<number | null>(null);
  const goSlide = (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => goSlide(index + 1), 5200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, reduced]);

  const firstSlide = slides[0];
  if (!firstSlide) return null;
  const slide = slides[index] ?? firstSlide;

  return (
    <section className="relative overflow-hidden bg-[#2b1206] text-white" aria-label="الخياط أبو هلال للمواد الغذائية">
      <img src={woodImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#1d0a02]/60 via-transparent to-[#1d0a02]/40" aria-hidden="true" />
      <div className="absolute inset-0 transition-opacity duration-1000" aria-hidden="true"
        style={{ background: `radial-gradient(55rem 30rem at 18% 30%, ${slide.accent}33, transparent 62%)` }} />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1d0a02]/70 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[92rem] items-center gap-10 px-4 pb-14 pt-10 lg:grid-cols-2 lg:pb-16 lg:pt-14">
        <div className="anim-rise text-center lg:text-right">
          <p className="font-display inline-block -rotate-1 rounded-full bg-[#FFF3D9] px-6 py-2 text-base font-black text-[#7A0E14] shadow-xl sm:text-lg">
            كل احتياجاتك الغذائية في مكان واحد
          </p>
          <h1 className="font-display mt-4 font-black leading-[1.05]">
            <span className="gold-text flex items-center justify-center gap-3 text-[4.6rem] drop-shadow-[0_16px_34px_rgba(0,0,0,.75)] sm:text-[7.5rem] lg:justify-start xl:text-[9rem]">
              الخياط
              <ShoppingCart className="h-12 w-12 shrink-0 text-[#e8c766] drop-shadow-[0_10px_20px_rgba(0,0,0,.7)] sm:h-20 sm:w-20" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-3xl text-white drop-shadow-[0_10px_24px_rgba(0,0,0,.8)] sm:text-5xl">— للمواد الغذائية —</span>
          </h1>
          <p className="font-display mt-5 inline-block bg-[#c81a24] px-10 py-2.5 text-2xl font-black text-white shadow-2xl [clip-path:polygon(4%_0,100%_0,96%_100%,0_100%)] sm:text-3xl">
            جودة .. ثقة .. توفير
          </p>
          <p className="mx-auto mt-5 max-w-xl text-lg font-bold leading-relaxed text-white drop-shadow-[0_6px_16px_rgba(0,0,0,.85)] lg:mx-0 lg:text-xl">
            <strong className="text-[#ffe9b8]">الخياط أبو هلال للمواد الغذائية</strong> — بنكسر الأسعار في المنيا،
            مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك،{" "}
            <strong className="text-[#e8c766]">بسعر الجملة للقطاعي</strong>.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
            <button type="button" onClick={() => go("products")}
              className="btn-gold font-display group relative flex items-center gap-2 overflow-hidden rounded-full px-9 py-4 text-xl font-black transition hover:scale-105">
              <ShoppingCart className="h-6 w-6" /> تسوق الآن
              <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-white/40 blur-md" style={{ animation: "shineSweep 2.8s ease-in-out infinite" }} />
            </button>
            <button type="button" onClick={() => go("wholesale")}
              className="font-display flex items-center gap-2 rounded-full bg-black/25 px-8 py-4 text-lg font-black text-[#ffe9b8] ring-2 ring-[#C9A227] backdrop-blur transition hover:bg-black/45">
              اطلب بالجملة
            </button>
            <a href={WA} target="_blank" rel="noreferrer"
              className="font-display flex items-center gap-2 rounded-full bg-[#1faa55] px-8 py-4 text-lg font-black text-white shadow-2xl transition hover:scale-105">
              <MessageCircle className="h-6 w-6" /> واتساب
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-black text-white drop-shadow-[0_4px_12px_rgba(0,0,0,.9)] lg:justify-start">
            <span className="flex items-center gap-1.5"><Truck className="h-5 w-5 text-[#e8c766]" /> يوجد توصيل داخل المنيا</span>
            <span className="flex items-center gap-1.5"><Clock className="h-5 w-5 text-[#e8c766]" /> مفتوح دائمًا</span>
            <span className="flex items-center gap-1.5"><BadgePercent className="h-5 w-5 text-[#e8c766]" /> عروض الخميس والجمعة</span>
          </div>
          <dl className="mx-auto mt-7 grid max-w-xl grid-cols-3 rounded-3xl bg-black/35 px-4 py-4 text-center shadow-2xl ring-1 ring-[#C9A227]/50 backdrop-blur-md lg:mx-0">
            {[
              [products.length > 0 ? String(products.length) : "—", "منتج"],
              ["12", "قسم مؤنة"],
              [offerCount > 0 ? String(offerCount) : "—", "عرض خاص"],
            ].map(([num, label], i) => (
              <div key={label} className={i > 0 ? "border-r border-[#e8c766]/25" : ""}>
                <dt className="text-sm font-black text-[#ffe9b8]">{label}</dt>
                <dd className="font-display text-3xl font-black text-[#e8c766]">{num}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 3D carousel stage */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-lg" style={{ perspective: "1100px" }}
          onMouseMove={(e) => {
            if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
            const r = e.currentTarget.getBoundingClientRect();
            setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
          }}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={(e) => {
            const start = touchX.current;
            const end = e.changedTouches[0]?.clientX;
            touchX.current = null;
            if (start == null || end == null || Math.abs(end - start) < 42) return;
            goSlide(index + (end < start ? 1 : -1));
          }}>
          <div className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-1000" aria-hidden="true"
            style={{ backgroundColor: `${slide.accent}55` }} />
          <div className="hero-stage relative overflow-hidden rounded-b-[2.5rem] rounded-t-[11rem] shadow-[0_50px_90px_-25px_rgba(0,0,0,.9)] ring-2 ring-[#C9A227]/70"
            style={{ transform: `rotateY(${tilt.x * -9}deg) rotateX(${tilt.y * 7}deg)`, transformStyle: "preserve-3d" }}>
            <div key={slide.key} className="hero-slide-in relative aspect-[4/5] max-h-[34rem] w-full sm:aspect-[5/5]">
              <img src={slide.img} alt={slide.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d0a02]/95 via-[#1d0a02]/30 to-[#1d0a02]/20" aria-hidden="true" />
              <span className="font-display pointer-events-none absolute left-4 top-16 select-none text-7xl font-black text-white/15 [writing-mode:vertical-rl]" aria-hidden="true">{slide.ghost}</span>
              <span className="glass-dark font-display absolute right-5 top-16 rounded-full px-4 py-1.5 font-black text-[#ffe9b8]">
                {slide.num} — {slide.kicker}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 pt-16">
                <h2 className="font-display text-3xl font-black leading-tight drop-shadow-[0_8px_20px_rgba(0,0,0,.8)] sm:text-4xl">{slide.title}</h2>
                <p className="mt-2 max-w-md font-bold text-white/92">{slide.text}</p>
                {slide.product && (
                  <div className="glass-dark mt-4 flex items-center gap-3 rounded-3xl p-3">
                    <button type="button" onClick={() => slide.product && onSelect(slide.product)} aria-label={`عرض سريع ${slide.product.name}`}
                      className="flex min-w-0 flex-1 items-center gap-3 text-right">
                      <img src={IMAGES[slide.product.imageKey] ?? essentialsImg} alt="" className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain" />
                      <span className="min-w-0">
                        <span className="font-display block truncate font-black text-white">{slide.product.name}{slide.product.unit ? ` — ${slide.product.unit}` : ""}</span>
                        <span className="font-display font-black text-[#e8c766]">
                          {priceOf(slide.product, mode) != null ? fmt(priceOf(slide.product, mode) ?? 0) : "اسأل عن السعر"}
                          <span className="mr-2 text-sm text-white/80">{mode === "wholesale" ? "سعر الجملة" : "سعر الجملة للقطاعي"}</span>
                        </span>
                      </span>
                    </button>
                    <button type="button" onClick={() => slide.product && onAdd(slide.product)} aria-label={`أضف ${slide.product.name} للسلة`}
                      className="btn-gold font-display flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 font-black">
                      <Plus className="h-5 w-5" /> ضيف
                    </button>
                  </div>
                )}
                <button type="button" onClick={() => onCategory(slide.cat)}
                  className="font-display mt-4 flex items-center gap-1.5 font-black text-[#ffe9b8] underline decoration-[#C9A227] decoration-2 underline-offset-4">
                  تسوق قسم {slide.kicker} <ChevronLeft className="h-5 w-5" />
                </button>
              </div>
            </div>
            {!paused && !reduced && (
              <span key={`bar-${index}`} className="hero-progress-bar absolute bottom-0 right-0 h-1.5 bg-[#e8c766]" aria-hidden="true" />
            )}
          </div>

          <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية"
            className="anim-floaty-slow absolute -top-4 left-2 h-24 w-24 rounded-full object-cover shadow-[0_0_70px_rgba(232,199,102,.65)] ring-4 ring-[#C9A227] sm:-left-4 sm:h-28 sm:w-28" />
          <div className="pointer-events-none absolute left-3 top-36 hidden flex-col items-start gap-2 sm:flex" aria-hidden="true">
            {slide.chips.map((chip, i) => (
              <span key={`${slide.key}-${chip}`} className="anim-floaty glass-dark font-display rounded-full px-3.5 py-1 text-xs font-black text-[#ffe9b8]"
                style={{ animationDelay: `${i * 0.9}s` }}>{chip}</span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button type="button" onClick={() => goSlide(index - 1)} aria-label="الشريحة اللي فاتت"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-[#ffe9b8] ring-1 ring-[#C9A227]/60 backdrop-blur transition hover:bg-black/55">
              <ChevronRight className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-2" role="group" aria-label="شرائح الهيرو">
              {slides.map((s, i) => (
                <button key={s.key} type="button" onClick={() => goSlide(i)} aria-label={`شريحة ${s.kicker}`} aria-current={i === index ? "true" : undefined}
                  className={`h-3 min-h-0 rounded-full p-0 transition-all ${i === index ? "w-10 bg-[#e8c766]" : "w-3 bg-white/40 hover:bg-white/70"}`} />
              ))}
            </div>
            <button type="button" onClick={() => goSlide(index + 1)} aria-label="الشريحة اللي جاية"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-[#ffe9b8] ring-1 ring-[#C9A227]/60 backdrop-blur transition hover:bg-black/55">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "تشغيل تبديل الشرائح" : "إيقاف تبديل الشرائح"} aria-pressed={paused}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/35 text-[#ffe9b8] ring-1 ring-[#C9A227]/60 backdrop-blur transition hover:bg-black/55">
              {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      <div className="pattern-band relative h-4 bg-[#2b0608]/80" aria-hidden="true" />
    </section>
  );
}

/* El Hawag-style circular category rail: every قسم as a round photo medallion. */
function CategoryCircles({ products, onCategory }: {
  products: Product[]; onCategory: (k: string) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const scrollRail = (dir: number) => railRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  return (
    <section className="mx-auto max-w-[92rem] px-4 pt-9" aria-label="أقسام المؤنة والعطارة">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-black text-[var(--red-deep)] md:text-3xl">أقسام سريعة</h2>
          <p className="font-bold text-[var(--dim)]">دوس على القسم وتشوف منتجاته بأسعارنا اليومية</p>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" onClick={() => scrollRail(1)} aria-label="مرر الأقسام لليمين"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--red)] shadow ring-1 ring-[var(--border)]">
            <ChevronRight className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => scrollRail(-1)} aria-label="مرر الأقسام لليسار"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--red)] shadow ring-1 ring-[var(--border)]">
            <ChevronLeft className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div ref={railRef} className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 md:gap-5">
        {CATEGORIES.slice(1).map((c) => {
          const count = c.key === "offers"
            ? products.filter((x) => x.isOffer).length
            : products.filter((x) => x.category === c.key).length;
          return (
            <button key={c.key} type="button" onClick={() => onCategory(c.key)}
              aria-label={`${c.label}، ${count} ${c.key === "offers" ? "عرض" : "منتج"}`}
              className="group w-24 shrink-0 snap-start text-center md:w-28">
              <span className="relative block overflow-hidden rounded-full shadow-lg shadow-red-900/20 ring-2 ring-[var(--gold)] transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-4">
                <img src={c.img} alt={c.label} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
                {count > 0 && (
                  <span className="font-display absolute bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2b0608]/80 px-2.5 py-0.5 text-[11px] font-black text-[#ffe9b8] backdrop-blur">
                    {count} {c.key === "offers" ? "عرض" : "منتج"}
                  </span>
                )}
              </span>
              <span className="font-display mt-2.5 block text-sm font-black leading-snug text-[var(--red-deep)] md:text-base">{c.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* Pinned scroll story: اطحن / اخلط / ذق — a spice jar builds layer by layer
   (كركم، بابريكا، كمون، خلطة سبع بهارات) with counter + progress, then the
   blend cards fan out. Colorway chips jump to their layer, staying in sync.
   Reduced-motion renders the finished, static version. */
const SPICE_LAYERS = [
  { name: "كركم", color: "#e9a13b", deep: "#9a5a12", note: "لون دهبي دافي للأرز والشوربة" },
  { name: "بابريكا", color: "#c23a22", deep: "#7c1d0e", note: "حمرة وحلاوة خفيفة للمشويات" },
  { name: "كمون", color: "#9a7b45", deep: "#5f4718", note: "نكهة الأرض للفول والعدس" },
  { name: "خلطة سبع بهارات", color: "#7A0E14", deep: "#42060a", note: "خلطة جاهزة تظبط أي طبخة" },
] as const;
const SPICE_STEPS = [
  { title: "اطحن", text: "عطارة وبهارات وبقوليات بالكيلو من قائمة أسعارنا اليومية، بأسعار معلنة على كل منتج." },
  { title: "اخلط", text: "خلطة 7 بهارات جاهزة في الكتالوج، وبهارات وبقوليات سائبة بالكيلو لقسم العطارة." },
  { title: "ذق", text: "جودة تشرفك وسعر يوفر جيبك — دي خلطة الخياط أبو هلال للمواد الغذائية." },
] as const;

function SpiceStory({ onCategory }: { onCategory: (k: string) => void }) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) { setProgress(1); return; }
    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [reduced]);

  const p = reduced ? 1 : progress;
  const activeLayer = Math.min(3, Math.floor(p * 3.999));
  const activeStep = Math.min(2, Math.floor(p * 2.999));
  const fan = Math.min(1, Math.max(0, (p - 0.7) / 0.3));
  const active = SPICE_LAYERS[activeLayer] ?? SPICE_LAYERS[0];

  const jumpToLayer = (i: number) => {
    const el = sectionRef.current;
    if (!el || reduced) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (i / SPICE_LAYERS.length) * total + 8, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} aria-label="قصة عطارة الخياط أبو هلال للمواد الغذائية: اطحن، اخلط، ذق"
      className={`relative ${reduced ? "" : "h-[340vh]"}`}>
      <div className={`${reduced ? "" : "sticky top-0 flex h-[100svh] items-center"} overflow-hidden bg-[#2b0608] text-white`}>
        <img src={spicesImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#2b0608] via-[#2b0608]/72 to-[#2b0608]/35" aria-hidden="true" />
        <div className="absolute inset-0 transition-opacity duration-700" aria-hidden="true"
          style={{ background: `radial-gradient(46rem 26rem at 22% 55%, ${active.color}40, transparent 62%)` }} />
        <div className="pattern-band absolute inset-x-0 top-0 h-4 opacity-60" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-[92rem] items-center gap-8 px-4 py-14 lg:grid-cols-2 lg:py-10">
          <div>
            <p className="font-display flex items-center gap-2 font-black text-[#ffe9b8]">
              <Wheat className="h-5 w-5 text-[#C9A227]" /> رف العطّار بيتبني قدامك
            </p>
            <h2 className="font-display mt-2 text-4xl font-black leading-tight md:text-6xl">
              اطحن. <span className="gold-text">اخلط.</span> ذق.
            </h2>
            <ol className="mt-6 space-y-3">
              {SPICE_STEPS.map((step, i) => (
                <li key={step.title}
                  className={`flex gap-4 rounded-3xl p-4 transition-all duration-500 ${i === activeStep ? "glass-dark translate-x-0 opacity-100" : "opacity-45"}`}>
                  <span className={`font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-black ${i === activeStep ? "bg-[#C9A227] text-[#2b0608]" : "bg-white/12 text-white"}`}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="font-display block text-xl font-black text-[#ffe9b8]">{step.title}</span>
                    <span className="font-bold leading-relaxed text-white/90">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="ألوان البهارات">
              {SPICE_LAYERS.map((layer, i) => (
                <button key={layer.name} type="button" onClick={() => jumpToLayer(i)}
                  aria-pressed={i === activeLayer} aria-label={`طبقة ${layer.name}`}
                  className={`font-display flex items-center gap-2 rounded-full px-4 py-2 font-black transition ${i === activeLayer ? "bg-[#FFF8EC] text-[#2b0608] shadow-xl" : "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"}`}>
                  <span className="h-4 w-4 rounded-full ring-2 ring-white/70" style={{ backgroundColor: layer.color }} aria-hidden="true" />
                  {layer.name}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <span className="font-display text-2xl font-black text-[#e8c766]" dir="ltr">
                {String(activeLayer + 1).padStart(2, "0")} / 04
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/15" role="progressbar"
                aria-valuenow={Math.round(p * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="تقدم بناء برطمان البهارات">
                <span className="block h-full rounded-full bg-gradient-to-l from-[#e8c766] to-[#c81a24] transition-[width] duration-150"
                  style={{ width: `${Math.round(p * 100)}%` }} />
              </span>
              <span className="font-black text-white/85">{active.name}</span>
            </div>
            {!reduced && p < 0.05 && <p className="mt-3 font-bold text-white/70">كمّل سكرول وشوف البرطمان بيتملي طبقة طبقة ↓</p>}
          </div>

          <div className="relative mx-auto w-full max-w-md">
            {/* The jar */}
            <div className="relative mx-auto w-52 sm:w-60" style={{ perspective: "900px" }}>
              <div className="mx-auto h-7 w-36 rounded-t-2xl bg-gradient-to-b from-[#e8c766] to-[#9a7b1a] shadow-lg ring-1 ring-[#fff3c4]/60" aria-hidden="true" />
              <div className="mx-auto h-4 w-44 bg-white/25 backdrop-blur-sm" aria-hidden="true" />
              <div className="spice-jar relative h-72 overflow-hidden rounded-b-[3rem] rounded-t-xl bg-white/10 shadow-[inset_0_0_40px_rgba(255,255,255,.18),0_40px_70px_-25px_rgba(0,0,0,.9)] ring-2 ring-white/35 backdrop-blur-[2px] sm:h-80">
                {SPICE_LAYERS.map((layer, i) => {
                  const fill = Math.min(1, Math.max(0, p * 3.4 - i * 0.82));
                  return (
                    <div key={layer.name} className="absolute inset-x-0 flex items-center justify-center transition-all duration-300"
                      style={{
                        bottom: `${i * 23}%`, height: `${23 * fill}%`,
                        background: `linear-gradient(180deg, ${layer.color}, ${layer.deep})`,
                        opacity: fill <= 0 ? 0 : i === activeLayer ? 1 : 0.82,
                        boxShadow: i === activeLayer ? `0 0 34px ${layer.color}` : undefined,
                      }}>
                      {fill > 0.55 && (
                        <span className="font-display px-2 text-center text-sm font-black text-white drop-shadow-[0_2px_6px_rgba(0,0,0,.65)]">
                          {layer.name}
                        </span>
                      )}
                    </div>
                  );
                })}
                <span className="pointer-events-none absolute inset-y-0 right-5 w-6 bg-gradient-to-l from-white/35 to-transparent" aria-hidden="true" />
                <span className="font-display pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2b0608]/75 px-4 py-1 text-sm font-black text-[#ffe9b8] backdrop-blur">
                  خلطة الخياط
                </span>
              </div>
              <div className="mx-auto mt-3 h-4 w-48 rounded-[50%] bg-black/55 blur-md" aria-hidden="true" />
            </div>

            {/* Blend cards fan out at the end of the scroll */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SPICE_LAYERS.map((layer, i) => (
                <button key={layer.name} type="button" onClick={() => jumpToLayer(i)} aria-label={`خلطة ${layer.name}: ${layer.note}`}
                  className="rounded-3xl p-3.5 text-right shadow-2xl ring-1 ring-white/25 transition-shadow"
                  style={{
                    background: `linear-gradient(160deg, ${layer.color}, ${layer.deep})`,
                    transform: reduced ? undefined : `rotate(${(i - 1.5) * 7 * fan}deg) translateY(${(1 - fan) * 34}px)`,
                    opacity: 0.35 + fan * 0.65,
                  }}>
                  <span className="font-display block font-black leading-snug text-white drop-shadow">{layer.name}</span>
                  <span className="mt-1 block text-[13px] font-bold leading-snug text-white/92">{layer.note}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => onCategory("legumes")}
              className="btn-gold font-display mx-auto mt-7 flex items-center gap-2 rounded-full px-8 py-3.5 text-lg font-black transition hover:scale-105">
              تسوق العطارة والبقوليات <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="pattern-band absolute inset-x-0 bottom-0 h-4 opacity-60" aria-hidden="true" />
      </div>
    </section>
  );
}

/* رف العطّار: real legumes/spices products standing on a wooden shelf rail. */
function SpiceShelf({ products, mode, onAdd, onSelect }: {
  products: Product[]; mode: Mode; onAdd: (p: Product) => void; onSelect: (p: Product) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const items = products.filter((p) => p.category === "legumes").slice(0, 12);
  if (items.length === 0) return null;
  const scrollRail = (dir: number) => railRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  return (
    <section className="mx-auto max-w-[92rem] px-4 py-14" aria-label="رف العطّار">
      <div className="mb-2 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-black text-[var(--red-deep)] md:text-4xl">رفّ العطّار</h2>
          <p className="mt-1 font-bold text-[var(--dim)]">بقوليات وبهارات وياميش بالكيلو — زي ما هي على رف المحل</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => scrollRail(1)} aria-label="مرر رف العطار لليمين"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--red)] shadow ring-1 ring-[var(--border)]">
            <ChevronRight className="h-6 w-6" />
          </button>
          <button type="button" onClick={() => scrollRail(-1)} aria-label="مرر رف العطار لليسار"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--red)] shadow ring-1 ring-[var(--border)]">
            <ChevronLeft className="h-6 w-6" />
          </button>
        </div>
      </div>
      <div className="relative">
        <div ref={railRef} className="no-scrollbar -mx-4 flex snap-x items-end gap-4 overflow-x-auto px-4 pb-1 pt-6">
          {items.map((p) => {
            const price = priceOf(p, mode);
            const out = isOut(p);
            return (
              <article key={p.id} className="group w-44 shrink-0 snap-start md:w-52">
                <button type="button" onClick={() => onSelect(p)} aria-label={`عرض سريع ${p.name}`} className="block w-full text-right">
                  <span className="relative block overflow-hidden rounded-b-2xl rounded-t-[3.5rem] bg-white shadow-lg shadow-red-900/15 ring-2 ring-[#c9a227]/50 transition duration-500 group-hover:-translate-y-2">
                    <img src={IMAGES[p.imageKey] ?? legumesImg} alt={p.name} className="aspect-[4/5] w-full object-contain p-3" loading="lazy" />
                    <span className="font-display absolute inset-x-3 bottom-3 truncate rounded-full bg-[#7A0E14] px-3 py-1 text-center text-sm font-black text-[#ffe9b8]">
                      {p.name}
                    </span>
                    {out && <span className="absolute inset-0 flex items-center justify-center bg-black/50 font-display font-black text-white">غير متوفر حاليًا</span>}
                  </span>
                </button>
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <span className="font-display font-black text-[var(--red)]">
                    {price != null ? fmt(price) : "اسأل عن السعر"}
                    {p.unit && <span className="block text-xs font-bold text-[var(--dim)]">{p.unit}</span>}
                  </span>
                  {!out && (
                    <button type="button" onClick={() => onAdd(p)} aria-label={`أضف ${p.name} للسلة`}
                      className="btn-red flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                      <Plus className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <div className="wood-shelf relative h-5 rounded-md shadow-[0_18px_28px_-12px_rgba(43,18,6,.65)]" aria-hidden="true" />
        <div className="mx-10 flex justify-between" aria-hidden="true">
          <span className="h-7 w-3 rounded-b bg-[#5a3418]" /><span className="h-7 w-3 rounded-b bg-[#5a3418]" />
        </div>
      </div>
    </section>
  );
}

/* اطلب تاني: the customer's own last order, saved on this device only. */
function ReorderStrip({ products, mode, onAddQuantities }: {
  products: Product[]; mode: Mode;
  onAddQuantities: (list: Array<{ product: Product; qty: number }>) => void;
}) {
  const [saved, setSaved] = useState<Array<{ id: number; qty: number }>>([]);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("khayyat-last-order");
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setSaved(parsed.filter((x): x is { id: number; qty: number } =>
          typeof x === "object" && x != null && typeof (x as { id?: unknown }).id === "number"));
      }
    } catch { setSaved([]); }
  }, []);
  const items = saved.flatMap((s) => {
    const product = products.find((p) => p.id === s.id);
    return product && !isOut(product) ? [{ product, qty: Math.max(1, s.qty || 1) }] : [];
  });
  if (items.length === 0) return null;
  const prices = items.map((i) => priceOf(i.product, mode));
  const total = prices.every((x) => x != null)
    ? items.reduce((sum, i) => sum + (priceOf(i.product, mode) ?? 0) * i.qty, 0)
    : null;
  return (
    <section className="mx-auto max-w-[92rem] px-4 pt-12" aria-label="اطلب تاني">
      <div className="gold-frame flex flex-wrap items-center gap-5 rounded-[2rem] bg-[#fdf0d5] p-6 shadow-lg shadow-red-900/10 ring-1 ring-[var(--border)] md:p-7">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--red)] text-[#ffe9b8] shadow-lg">
          <RotateCcw className="h-7 w-7" />
        </span>
        <div className="min-w-56 flex-1">
          <h2 className="font-display text-2xl font-black text-[var(--red-deep)]">اطلب تاني</h2>
          <p className="mt-1 font-bold text-[var(--dim)]">
            آخر طلب ليك: {items.map((i) => `${i.product.name} × ${i.qty}`).join("، ")}
            {total != null && <> — إجماليه بسعر النهاردة <strong className="text-[var(--red)]">{fmt(total)}</strong></>}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <button type="button" onClick={() => onAddQuantities(items)}
            className="btn-red font-display flex items-center gap-2 rounded-full px-7 py-3.5 font-black">
            <ShoppingCart className="h-5 w-5" /> رجّعه للسلة
          </button>
          <button type="button" aria-label="مسح آخر طلب محفوظ"
            onClick={() => { try { window.localStorage.removeItem("khayyat-last-order"); } catch { /* ignore */ } setSaved([]); }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--red)] shadow ring-1 ring-[var(--border)]">
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* Wholesale crate assembly: real مؤنة products drop into a wooden crate
   when the section scrolls into view. */
function WholesaleBanner({ go, products }: { go: (v: View) => void; products: Product[] }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [assembled, setAssembled] = useState(false);
  useEffect(() => {
    if (reduced) { setAssembled(true); return; }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setAssembled(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setAssembled(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const cratePicks = ["rice", "oils", "sugar", "ghee"].flatMap((cat) => {
    const found = products.find((p) => p.category === cat && !isOut(p));
    return found ? [found] : [];
  });

  return (
    <section className="mx-auto max-w-[92rem] px-4 pb-14">
      <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-red-900/30">
        <img src={wholesaleImg} alt="مخزن جملة الخياط أبو هلال للمواد الغذائية" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#2b0608]/96 via-[#2b0608]/78 to-[#2b0608]/30" />
        <div className="relative grid items-center gap-8 p-8 text-white md:p-12 lg:grid-cols-2">
          <div>
            <p className="font-display flex items-center gap-2 font-black text-[var(--gold-light)]"><Store className="h-5 w-5" /> للتجار والمحلات والمطاعم</p>
            <h2 className="font-display mt-2 text-4xl font-black leading-tight md:text-5xl">صندوق الجملة بيتحضّر قدامك</h2>
            <p className="mt-4 max-w-xl text-lg font-medium text-white/92">
              قائمة أسعار جملة حية بدل صورة تتقادم: بدّل لوضع «جملة» من أعلى الموقع وشوف سعر كل صنف،
              أو سيب بيانات محلك وهنبعتلك القائمة واتساب مع توصيل داخل المنيا والدفع عند الاستلام.
            </p>
            <ul className="mt-5 space-y-2 font-black">
              {["أسعار جملة على كل منتج في الموقع", "كميات وشكائر وجراكن للمحلات", "طلب واتساب مُهيكل من السلة"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-5 w-5 shrink-0 text-[#e8c766]" /> {t}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => go("wholesale")}
                className="btn-gold font-display rounded-full px-8 py-3.5 text-lg font-black transition hover:scale-105">
                اطلب قائمة الأسعار
              </button>
              <a href={`${WA}?text=${encodeURIComponent("سلام، أنا تاجر وعايز قائمة أسعار الجملة من الخياط أبو هلال للمواد الغذائية")}`}
                target="_blank" rel="noreferrer"
                className="font-display flex items-center gap-2 rounded-full bg-[#1faa55] px-7 py-3.5 text-lg font-black text-white shadow-xl">
                <MessageCircle className="h-5 w-5" /> واتساب الجملة
              </a>
            </div>
          </div>

          <div ref={ref} className="relative mx-auto w-full max-w-md" aria-hidden="true">
            <div className="relative h-80 sm:h-96" style={{ perspective: "1000px" }}>
              {cratePicks.map((p, i) => (
                <img key={p.id} src={IMAGES[p.imageKey] ?? essentialsImg} alt=""
                  className="absolute w-32 rounded-3xl bg-white object-contain p-2 shadow-2xl ring-2 ring-[#C9A227]/60 transition-all duration-700 sm:w-40"
                  style={{
                    right: `${6 + i * 21}%`, bottom: `${34 + (i % 2) * 7}%`, zIndex: i + 1,
                    transform: assembled
                      ? `translateY(0) rotate(${(i - 1.5) * 6}deg)`
                      : `translateY(-190px) rotate(${(i - 1.5) * 16}deg)`,
                    opacity: assembled ? 1 : 0,
                    transitionDelay: `${i * 180}ms`,
                    transitionTimingFunction: "cubic-bezier(.22,1.4,.36,1)",
                  }} />
              ))}
              <div className="wood-crate absolute inset-x-2 bottom-0 z-10 h-36 rounded-b-3xl shadow-[0_35px_55px_-20px_rgba(0,0,0,.85)] ring-2 ring-[#3d1e08]"
                style={{ transform: "rotateX(8deg)", transformStyle: "preserve-3d" }}>
                <span className="font-display absolute inset-0 flex items-center justify-center text-2xl font-black text-[#ffe9b8] drop-shadow-[0_3px_8px_rgba(0,0,0,.8)]">
                  الخياط أبو هلال — جملة
                </span>
              </div>
            </div>
            <p className="mt-3 text-center font-black text-[#ffe9b8]">رز وزيت وسكر وسمنة… صندوق مؤنة التاجر جاهز</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust / bundles / brands / FAQ ---------------- */
function TrustStrip() {
  const items = [
    { icon: Truck, title: "توصيل داخل المنيا", text: "لحد باب البيت أو المحل" },
    { icon: Banknote, title: "الدفع عند الاستلام", text: "كاش أو تحويل" },
    { icon: BadgePercent, title: "سعر الجملة للقطاعي", text: "بنكسر الأسعار في المنيا" },
    { icon: Clock, title: "مفتوح دائمًا", text: "حي مكة — شارع المجري" },
    { icon: MessageCircle, title: "طلب واتساب", text: "رد سريع على استفسارك" },
  ];
  return (
    <section aria-label="مميزات الشراء من الخياط أبو هلال للمواد الغذائية" className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-[92rem] grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 sm:grid-cols-3 xl:grid-cols-5">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fdf0d5] text-[var(--red)] ring-1 ring-[var(--border)]">
              <it.icon className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="font-display block font-black text-[var(--red-deep)]">{it.title}</span>
              <span className="text-sm font-bold text-[var(--dim)]">{it.text}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}


/* ---------------- Canva/Pinterest-style showcase sections ---------------- */
function OfferTiles({ onCategory, go, offerCount }: {
  onCategory: (k: string) => void; go: (v: View) => void; offerCount: number;
}) {
  const tiles = [
    { img: offersImg, kicker: "كل خميس وجمعة", title: "عروض نهاية الأسبوع", text: offerCount > 0 ? `${offerCount} عرض خاص مستنيك دلوقتي` : "تابع أقوى عروض المؤنة", action: () => onCategory("offers"), label: "شوف عروض الخميس والجمعة" },
    { img: grainsImg, kicker: "بسعر الجملة للقطاعي", title: "مؤنة الشهر الأساسية", text: "رز وسكر وزيت وسمنة وشاي في طلب واحد", action: () => go("products"), label: "تسوق مؤنة الشهر" },
    { img: wholesaleImg, kicker: "للتجار والمحلات", title: "قائمة أسعار الجملة", text: "توريد بكميات وشكائر وتوصيل داخل المنيا", action: () => go("wholesale"), label: "اطلب أسعار الجملة" },
  ];
  return (
    <section className="mx-auto max-w-[92rem] px-4 pt-12" aria-label="أقوى عروض الخياط أبو هلال للمواد الغذائية">
      <div className="grid gap-4 md:grid-cols-3">
        {tiles.map((t) => (
          <button key={t.title} type="button" onClick={t.action} aria-label={t.label}
            className="tilt-card group relative min-h-64 overflow-hidden rounded-[2rem] text-right shadow-2xl shadow-red-900/25 ring-1 ring-[#C9A227]/40">
            <img src={t.img} alt={t.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#2b0608]/95 via-[#7A0E14]/35 to-transparent" aria-hidden="true" />
            <span className="relative flex min-h-64 flex-col justify-end p-6 text-white">
              <span className="w-fit rounded-full bg-[#C9A227] px-3.5 py-1 text-sm font-black text-[#2b0608]">{t.kicker}</span>
              <span className="font-display mt-3 text-3xl font-black leading-tight">{t.title}</span>
              <span className="mt-1.5 font-bold text-white/90">{t.text}</span>
              <span className="font-display mt-4 flex items-center gap-1.5 font-black text-[#ffe9b8]">ادخل دلوقتي <ChevronLeft className="h-5 w-5 transition group-hover:-translate-x-1" /></span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function SpiceMasonry({ onCategory }: { onCategory: (k: string) => void }) {
  const cards = [
    { img: spicesImg, title: "عطارة وتوابل", text: "بهارات تظبط أكلك وتشرف سفرتك", cat: "legumes", tall: true },
    { img: nutsImg, title: "مكسرات وياميش", text: "تمر وزبيب ومكسرات للضيافة والمناسبات", cat: "legumes", tall: false },
    { img: legumesImg, title: "بقوليات البيت", text: "عدس ولوبيا وفاصوليا وفشار بالكيلو", cat: "legumes", tall: false },
    { img: essentialsImg, title: "أساسيات كل يوم", text: "مكرونة وشاي وصلصة وكل احتياجات المطبخ", cat: "pasta", tall: true },
    { img: dairyImg, title: "جبن وفطار", text: "أجبان براندات معروفة لصباحية البيت", cat: "cheese", tall: false },
    { img: cannedImg, title: "مرق وتونة وإضافات", text: "إضافات طبخ جاهزة تختصر وقتك", cat: "canned", tall: false },
  ];
  return (
    <section className="mx-auto max-w-[92rem] px-4 py-14" aria-label="عطارة وأقسام الخياط أبو هلال للمواد الغذائية">
      <SectionTitle title="من العطارة لحد المؤنة" sub="جودة تشرفك.. وسعر يوفر جيبك — دوس على أي قسم وتسوق منه" />
      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {cards.map((c) => (
          <button key={c.title} type="button" onClick={() => onCategory(c.cat)} aria-label={`تسوق ${c.title}`}
            className="tilt-card group relative block w-full break-inside-avoid overflow-hidden rounded-[1.8rem] text-right shadow-xl shadow-red-900/20 ring-1 ring-[#C9A227]/35">
            <img src={c.img} alt={c.title} className={`${c.tall ? "h-72 md:h-96" : "h-48 md:h-60"} w-full object-cover transition duration-700 group-hover:scale-110`} loading="lazy" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#2b0608]/92 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="font-display block text-2xl font-black">{c.title}</span>
              <span className="mt-1 block font-bold text-white/90">{c.text}</span>
            </span>
          </button>
        ))}
        <div className="break-inside-avoid rounded-[1.8rem] bg-[#7A0E14] p-6 text-[#FFF8EC] shadow-xl">
          <Wheat className="h-9 w-9 text-[#C9A227]" />
          <p className="font-display mt-3 text-2xl font-black leading-snug">بنكسر الأسعار في المنيا</p>
          <p className="mt-2 font-bold leading-relaxed text-white/90">سعر الجملة للقطاعي على مؤنة الشهر والعطارة، عشان بيتك يكسب في الجودة والسعر مع بعض.</p>
        </div>
      </div>
    </section>
  );
}

function MounaBuilder({ products, mode, onAddMany }: {
  products: Product[]; mode: Mode; onAddMany: (list: Product[]) => void;
}) {
  const slots = [
    { cat: "sugar", label: "سكر" }, { cat: "rice", label: "رز" },
    { cat: "oils", label: "زيت" }, { cat: "ghee", label: "سمنة" },
    { cat: "pasta", label: "مكرونة" }, { cat: "tea", label: "شاي" },
  ];
  const picks = slots.flatMap((slot) => {
    const found = products.find((x) => x.category === slot.cat && !isOut(x) && priceOf(x, mode) != null)
      ?? products.find((x) => x.category === slot.cat && !isOut(x));
    return found ? [{ ...slot, product: found }] : [];
  });
  const [chosen, setChosen] = useState<Record<number, boolean>>({});
  if (picks.length < 3) return null;
  const selected = picks.filter((x) => chosen[x.product.id] !== false).map((x) => x.product);
  const prices = selected.map((x) => priceOf(x, mode));
  const total = prices.every((x) => x != null) ? prices.reduce((sum, x) => sum + (x ?? 0), 0) : null;
  return (
    <section className="mx-auto max-w-[92rem] px-4 pt-14" aria-label="ابنِ مؤنة شهرك">
      <div className="overflow-hidden rounded-[2.5rem] bg-[#2b0608] shadow-2xl">
        <div className="grid lg:grid-cols-[1fr_1.5fr]">
          <div className="relative min-h-64">
            <img src={heroImg} alt="مؤنة شهر الخياط أبو هلال للمواد الغذائية" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2b0608]/90 to-transparent lg:bg-gradient-to-l" aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-end p-7 text-white">
              <p className="font-display flex items-center gap-2 font-black text-[#ffe9b8]"><Sparkles className="h-5 w-5 text-[#C9A227]" /> على قد بيتك</p>
              <h2 className="font-display mt-2 text-4xl font-black leading-tight">ابنِ مؤنة شهرك</h2>
              <p className="mt-2 max-w-sm font-bold text-white/90">اختار الأساسيات اللي محتاجها، وشوف إجماليها بسعر القائمة قبل ما تضيفها للسلة.</p>
            </div>
          </div>
          <div className="p-6 md:p-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {picks.map(({ label, product }) => {
                const on = chosen[product.id] !== false;
                const price = priceOf(product, mode);
                return (
                  <button key={product.id} type="button" aria-pressed={on} aria-label={`${on ? "شيل" : "ضيف"} ${label}: ${product.name}`}
                    onClick={() => setChosen((c) => ({ ...c, [product.id]: !on }))}
                    className={`flex items-center gap-3 rounded-3xl p-3.5 text-right transition ${on ? "bg-[#FFF8EC] ring-2 ring-[#C9A227]" : "bg-white/10 text-white/70 ring-1 ring-white/15"}`}>
                    <img src={IMAGES[product.imageKey] ?? essentialsImg} alt="" className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain" />
                    <span className="min-w-0 flex-1">
                      <span className={`text-xs font-black ${on ? "text-[#C9A227]" : "text-[#ffe9b8]/70"}`}>{label}</span>
                      <span className={`font-display block truncate font-black ${on ? "text-[#2b0608]" : ""}`}>{product.name}</span>
                      <span className={`text-sm font-black ${on ? "text-[#7A0E14]" : ""}`}>{price != null ? fmt(price) : "اسأل عن السعر"}</span>
                    </span>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${on ? "bg-[#1faa55] text-white" : "bg-white/15"}`}>
                      {on ? <Check className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <p className="font-display text-xl font-black text-[#ffe9b8]">
                {selected.length} أصناف{total != null ? <> — الإجمالي بسعر القائمة: <span className="text-[#C9A227]">{fmt(total)}</span></> : " — اسأل عن الإجمالي واتساب"}
              </p>
              <button type="button" disabled={selected.length === 0} onClick={() => onAddMany(selected)}
                className="btn-gold font-display mr-auto flex items-center gap-2 rounded-full px-7 py-3.5 text-lg font-black transition hover:scale-105 disabled:opacity-40">
                <ShoppingCart className="h-5 w-5" /> ضيف مؤنتك للسلة
              </button>
            </div>
            <p className="mt-3 text-sm font-bold text-white/70">تقدر تعدّل الكميات من السلة، وأي خصم إضافي بيتم تأكيده مع المحل واتساب.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryTrust() {
  const steps = [
    { icon: Wheat, title: "اسم عيلة وبراند", text: "«الخياط» اسم عيلتنا، ومحلنا الخياط أبو هلال للمواد الغذائية في حي مكة بالمنيا." },
    { icon: Package, title: "مؤنة وعطارة كاملة", text: "سكر ورز وزيت وسمنة وبهارات وبقوليات وجبن ومشروبات — كل احتياجات بيتك في مكان واحد." },
    { icon: BadgePercent, title: "سعر الجملة للقطاعي", text: "بنكسر الأسعار في المنيا بعروض الخميس والجمعة، وتوصيل ودفع عند الاستلام." },
  ];
  return (
    <section className="mx-auto max-w-[92rem] px-4 pb-14" aria-label="قصة الخياط أبو هلال للمواد الغذائية">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-l from-[#7A0E14] via-[#5c070d] to-[#2b0608] p-7 text-white shadow-2xl md:p-10">
        <div className="pattern-band absolute inset-x-0 top-0 h-4 opacity-60" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-5">
          <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية" className="h-24 w-24 rounded-full object-cover ring-4 ring-[#C9A227]" />
          <div className="min-w-64 flex-1">
            <h2 className="font-display text-3xl font-black md:text-4xl">حكاية <span className="gold-text">الخياط أبو هلال للمواد الغذائية</span></h2>
            <p className="mt-2 max-w-2xl text-lg font-bold text-white/90">جودة تثق فيها.. وسعر يرضيك — دي وعدنا لكل بيت وتاجر في المنيا.</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((st, i) => (
            <article key={st.title} className="glass-dark rounded-3xl p-6">
              <span className="flex items-center justify-between">
                <st.icon className="h-8 w-8 text-[#C9A227]" />
                <span className="font-display text-4xl font-black text-white/20">{i + 1}</span>
              </span>
              <h3 className="font-display mt-4 text-xl font-black text-[#ffe9b8]">{st.title}</h3>
              <p className="mt-2 font-bold leading-relaxed text-white/90">{st.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductSection({ title, sub, items, loading, mode, onAdd, onSelect, cart, setQty, rail = false }: {
  title: string; sub: string; items: Product[]; loading: boolean; mode: Mode; rail?: boolean;
  onAdd: (p: Product) => void; onSelect: (p: Product) => void;
  cart: Record<number, number>; setQty: (id: number, qty: number) => void;
}) {
  if (!loading && items.length === 0) return null;
  return (
    <section className="mx-auto max-w-[92rem] px-4 py-12">
      <SectionTitle title={title} sub={sub} />
      {loading ? <Loading /> : rail ? (
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2">
          {items.map((p) => (
            <div key={p.id} className="w-[15.5rem] shrink-0 snap-start sm:w-72">
              <ProductCard p={p} mode={mode} onAdd={onAdd} onSelect={onSelect} qty={cart[p.id] ?? 0} setQty={setQty} />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {items.map((p) => <ProductCard key={p.id} p={p} mode={mode} onAdd={onAdd} onSelect={onSelect} qty={cart[p.id] ?? 0} setQty={setQty} />)}
        </div>
      )}
    </section>
  );
}

// Bundles are ready-made lists of real catalogue products. The total shown is
// the plain sum of the listed prices — any bundle discount is confirmed by
// the shop on WhatsApp, never invented here.
const BUNDLES: Array<{ title: string; text: string; img: string; picks: Array<[string, string]> }> = [
  {
    title: "مؤنة الشهر الأساسية",
    text: "أساسيات كل بيت: رز وزيت وسمن ومكرونة وشاي في طلب واحد.",
    img: offersImg,
    picks: [["رز العمدة", ""], ["زيت كريستال عباد الشمس", "1 لتر"], ["سمن قوت", "700"], ["مكرونة ستار", "كيلو (جميع"], ["شاي العروسة", "250"]],
  },
  {
    title: "باقة الفطار والمشروبات",
    text: "جبنة وشاي وبن وهوت شوكلت لصباحية البيت كله.",
    img: dairyImg,
    picks: [["جبنة رودس", ""], ["شاي العروسة", "40"], ["بن النجار سادة فاتح", ""], ["بريك هوت شوكلت", "علبة"]],
  },
  {
    title: "باقة الطبخ اليومي",
    text: "عدس ومكرونة وصلصة ومرقة وزيت — غدا الأسبوع جاهز.",
    img: legumesImg,
    picks: [["عدس", "للكيلو"], ["مكرونة بساطا", "كيلو"], ["صلصة هاينز Heinz", "عبوة"], ["مرقة ماجي", "علبة"], ["زيت هلا", "1.5"]],
  },
];

function Bundles({ products, mode, onAddMany }: {
  products: Product[]; mode: Mode; onAddMany: (list: Product[]) => void;
}) {
  const resolved = BUNDLES.map((b) => {
    const items = b.picks.flatMap(([name, unit]) => {
      const found = products.find((p) => p.name === name && (unit === "" ? p.unit === "" : p.unit.startsWith(unit)) && !isOut(p));
      return found ? [found] : [];
    });
    const prices = items.map((p) => priceOf(p, mode));
    const total = prices.every((x) => x != null) ? prices.reduce((sum, x) => sum + (x ?? 0), 0) : null;
    return { ...b, items, total };
  }).filter((b) => b.items.length >= 3);
  if (resolved.length === 0) return null;
  return (
    <section className="mx-auto max-w-[92rem] px-4 pt-12">
      <SectionTitle title="باقات جاهزة" sub="قوائم مؤنة مجمعة من منتجاتنا الحقيقية — ضيفها كلها للسلة وعدّل الكميات براحتك" />
      <div className="grid gap-5 md:grid-cols-3">
        {resolved.map((b, bi) => (
          <article key={b.title} className={`tilt-card card-luxe flex flex-col overflow-hidden rounded-3xl ${bi === 0 ? "md:col-span-3 lg:grid lg:grid-cols-2" : ""}`}>
            <div className="relative">
              <img src={b.img} alt={b.title} className={`${bi === 0 ? "h-56 lg:h-full lg:min-h-80" : "h-44"} w-full object-cover`} loading="lazy" />
              {bi === 0 && <span className="font-display absolute bottom-4 right-4 rounded-full bg-[#7A0E14] px-4 py-1.5 font-black text-[#ffe9b8] shadow-xl">باقة الأسبوع المميزة</span>}
              <span className="font-display absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-[var(--gold)] px-3.5 py-1.5 text-sm font-black text-[#4a050a] shadow-lg">
                <Package className="h-4 w-4" /> {b.items.length} منتجات
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-2xl font-black text-[var(--red-deep)]">{b.title}</h3>
              <p className="mt-1.5 font-medium leading-relaxed text-[var(--dim)]">{b.text}</p>
              <ul className="mt-4 space-y-1.5 font-bold">
                {b.items.map((p) => {
                  const price = priceOf(p, mode);
                  return (
                    <li key={p.id} className="flex items-baseline justify-between gap-2">
                      <span className="flex items-center gap-1.5"><Check className="h-4 w-4 shrink-0 text-[#1faa55]" /> {p.name}{p.unit ? ` — ${p.unit}` : ""}</span>
                      <span className="shrink-0 text-[var(--red)]">{price != null ? fmt(price) : "اسأل عن السعر"}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-auto pt-4">
                <div className="price-rule mb-3" aria-hidden="true" />
                {b.total != null ? (
                  <p className="font-display text-xl font-black text-[var(--red-deep)]">
                    إجمالي مكوناتها بسعر القائمة: <span className="text-[var(--red)]">{fmt(b.total)}</span>
                  </p>
                ) : (
                  <p className="font-display text-lg font-black text-[var(--red)]">اسأل عن إجمالي الباقة واتساب</p>
                )}
                <p className="mt-1 text-sm font-bold text-[var(--dim)]">أي خصم على الباقة بيتم تأكيده مع المحل واتساب قبل التنفيذ.</p>
                <div className="mt-4 flex gap-2.5">
                  <button type="button" onClick={() => onAddMany(b.items)} aria-label={`أضف ${b.title} كلها للسلة`}
                    className="btn-red font-display flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full py-3 font-black transition active:scale-[.98]">
                    <ShoppingCart className="h-5 w-5" /> ضيف الباقة للسلة
                  </button>
                  <a href={`${WA}?text=${encodeURIComponent(`سلام، عايز أعرف سعر ${b.title} من الخياط أبو هلال للمواد الغذائية`)}`} target="_blank" rel="noreferrer"
                    aria-label={`اسأل واتساب عن ${b.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1faa55] text-white shadow-lg">
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const BRANDS = ["كريستال", "العروسة", "ستار", "بساطا", "هلا", "صني", "عافية", "دومتي", "المراعي", "عبور لاند", "رودس", "هاينز", "هارفست", "ماجي", "دولفين", "أبو عوف", "النجار", "المعبود", "نسكافيه", "تانج", "قوت", "روابي", "الأصيل", "الصقر", "العمدة"];

function BrandsStrip({ products, onBrand }: { products: Product[]; onBrand: (b: string) => void }) {
  const brands = BRANDS
    .map((name) => ({ name, count: products.filter((p) => p.name.includes(name)).length }))
    .filter((b) => b.count > 0);
  if (brands.length === 0) return null;
  return (
    <section className="mx-auto max-w-[92rem] px-4 pb-14">
      <SectionTitle title="أشهر البراندات عندنا" sub="دوس على البراند وتشوف كل منتجاته بأسعارنا" />
      <div className="flex flex-wrap justify-center gap-2.5">
        {brands.map((b) => (
          <button key={b.name} type="button" onClick={() => onBrand(b.name)}
            aria-label={`منتجات ${b.name}، ${b.count} منتج`}
            className="font-display rounded-full bg-[var(--surface)] px-5 py-2.5 text-lg font-black text-[var(--red-deep)] shadow ring-1 ring-[var(--border)] transition hover:-translate-y-0.5 hover:bg-[#fdf0d5]">
            {b.name} <span className="text-sm font-bold text-[var(--dim)]">({b.count})</span>
          </button>
        ))}
      </div>
    </section>
  );
}

const FAQS: Array<{ q: string; a: ReactNode }> = [
  {
    q: "هل يوجد توصيل؟ وبياخد وقت قد إيه وتكلفته كام؟",
    a: <>أيوه، بنوصّل داخل المنيا لحد باب البيت أو المحل. رسوم التوصيل وميعاده بيختلفوا حسب المنطقة وحجم الطلب، فاسألنا <a className="font-black text-[var(--red)] underline decoration-[var(--gold)] underline-offset-4" href={WA} target="_blank" rel="noreferrer">واتساب</a> قبل تأكيد الطلب وهنقولك بالظبط.</>,
  },
  {
    q: "الدفع إزاي؟",
    a: "الدفع عند الاستلام — كاش أو تحويل. مفيش دفع مقدم، بتدفع لما طلبك يوصلك وتتأكد منه.",
  },
  {
    q: "يعني إيه سعر الجملة للقطاعي؟",
    a: "يعني بتشتري لبيتك بنفس سعر التاجر تقريبًا. تقدر تبدّل بين «قطاعي» و«جملة» من أعلى الموقع وتشوف السعرين على كل منتج.",
  },
  {
    q: "أنا تاجر وعايز أسعار الجملة، أعمل إيه؟",
    a: "ادخل قسم «الجملة» وسيب بيانات محلك، وهنبعتلك قائمة أسعار الجملة على واتساب. أو كلمنا مباشرة واتساب وهنرد عليك بأحدث الأسعار.",
  },
  {
    q: "إمتى العروض؟",
    a: "عروضنا الأساسية كل خميس وجمعة، وفي عروض خاصة بتظهر في قسم «عروض الخميس والجمعة» أول بأول. تابع صفحاتنا على فيسبوك وإنستجرام وتيك توك عشان توصلك أول ما تنزل.",
  },
  {
    q: "منتج مكتوب عليه «اسأل عن السعر» أو «غير متوفر حاليًا»، معناه إيه؟",
    a: "الأسعار بتتحدث أول بأول، فالمنتج اللي سعره لسه بيتأكد بنكتب عليه «اسأل عن السعر» بدل ما ننشر سعر غلط. و«غير متوفر حاليًا» يعني خلص من المخزون مؤقتًا — اسألنا واتساب عن ميعاد توفره أو عن بديل مناسب.",
  },
  {
    q: "لو وصلني منتج فيه مشكلة أعمل إيه؟",
    a: <>كلمنا <a className="font-black text-[var(--red)] underline decoration-[var(--gold)] underline-offset-4" href={WA} target="_blank" rel="noreferrer">واتساب</a> أو اتصل بينا على <span dir="ltr">{PHONE2_DISPLAY}</span> وهنراجع معاك الطلب ونساعدك.</>,
  },
  {
    q: "المحل فين ومواعيده إيه؟ وإزاي أتواصل مع الإدارة؟",
    a: <>{ADDRESS}. المحل مفتوح دائمًا. الإدارة: عبدالرحمن محمد — مساعد الإدارة: يوسف إسماعيل، وللتواصل والطلبات <a className="font-black text-[var(--red)] underline decoration-[var(--gold)] underline-offset-4" href={PHONE2_TEL}><span dir="ltr">{PHONE2_DISPLAY}</span></a>، وواتساب الطلبات <span dir="ltr">{PHONE_DISPLAY}</span>.</>,
  },
];

function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-4 pb-16" aria-label="الأسئلة الشائعة">
      <SectionTitle title="الأسئلة الشائعة" sub="إجابات سريعة على أكتر الأسئلة اللي بتوصلنا" />
      <div className="space-y-3">
        {FAQS.map((f, i) => (
          <details key={f.q} className="group card-luxe rounded-3xl px-5 py-1" open={i === 0}>
            <summary className="font-display flex cursor-pointer list-none items-center gap-3 py-4 text-lg font-black text-[var(--red-deep)] [&::-webkit-details-marker]:hidden">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fdf0d5] text-base text-[var(--red)] ring-1 ring-[var(--border)]">{i + 1}</span>
              <span className="flex-1">{f.q}</span>
              <ChevronDown className="h-5 w-5 shrink-0 text-[var(--gold)] transition group-open:rotate-180" />
            </summary>
            <p className="pb-5 pr-12 font-medium leading-relaxed text-[var(--dim)]">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-center font-bold text-[var(--dim)]">
        لسه عندك سؤال؟{" "}
        <a href={WA} target="_blank" rel="noreferrer" className="font-black text-[#128c4a] underline decoration-[var(--gold)] underline-offset-4">اسألنا واتساب</a>
        {" "}أو اتصل على <a href={PHONE2_TEL} className="font-black text-[var(--red)] underline decoration-[var(--gold)] underline-offset-4"><span dir="ltr">{PHONE2_DISPLAY}</span></a>
      </p>
    </section>
  );
}

function FeatureStrip({ go }: { go: (v: View) => void }) {
  const items = [
    { icon: BadgeCheck, label: "جودة مضمونة" },
    { icon: Tag, label: "أسعار منافسة" },
    { icon: Handshake, label: "خدمة متميزة" },
  ];
  return (
    <section className="bg-gradient-to-l from-[#5c070d] via-[#8f0d15] to-[#5c070d] text-[#ffe9b8]">
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-4 md:justify-between">
        {items.map((it) => (
          <span key={it.label} className="font-display flex items-center gap-2.5 text-lg font-black md:text-xl">
            <it.icon className="h-7 w-7 text-[var(--gold-light)]" /> {it.label}
          </span>
        ))}
        <button type="button" onClick={() => go("products")}
          className="font-display flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f6e27a] to-[var(--gold)] px-7 py-3 text-lg font-black text-[#4a050a] shadow-xl transition hover:scale-105">
          <ShoppingCart className="h-5 w-5" /> تسوق الآن
        </button>
      </div>
    </section>
  );
}

function Marquee() {
  const [paused, setPaused] = useState(false);
  const items = ["بنكسر الأسعار في المنيا", "مؤنة الشهر الأساسية", "سعر الجملة للقطاعي", "عروض الخميس والجمعة", "يوجد توصيل", "مفتوح دائمًا", "جودة تشرفك وسعر يوفر جيبك"];
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y-2 border-[#C9A227]/50 bg-[#2b0608] py-3 text-[#ffe9b8]">
      <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused}
        aria-label={paused ? "تشغيل الشريط المتحرك" : "إيقاف الشريط المتحرك"}
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#7A0E14] text-[#ffe9b8] ring-1 ring-[#C9A227]/60">
        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
      <div className="marquee-track gap-0" aria-hidden="true" style={paused ? { animationPlayState: "paused" } : undefined}>
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {row.map((t, i) => (
              <span key={i} className="font-display flex items-center gap-3 px-5 text-base font-black">
                <Wheat className="h-4 w-4 text-[var(--gold)]" /> {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-7 text-center">
      <h2 className="font-display text-3xl font-black text-[var(--red-deep)] md:text-4xl">{title}</h2>
      {sub && <p className="mt-2 font-bold text-[var(--dim)]">{sub}</p>}
      <div className="mx-auto mt-4 flex w-44 items-center gap-2" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-l from-[var(--gold)] to-transparent" />
        <Wheat className="h-5 w-5 shrink-0 text-[var(--gold)]" />
        <span className="h-1.5 w-10 rounded-full bg-gradient-to-l from-[var(--gold)] via-[var(--red)] to-[var(--gold)]" />
        <Wheat className="h-5 w-5 shrink-0 -scale-x-100 text-[var(--gold)]" />
        <span className="h-px flex-1 bg-gradient-to-r from-[var(--gold)] to-transparent" />
      </div>
    </div>
  );
}

function Loading() {
  return <p className="py-10 text-center font-bold text-[var(--dim)]">جاري تحميل المنتجات…</p>;
}

/* ---------------- Product card ---------------- */
function ProductCard({ p, mode, onAdd, onSelect, qty = 0, setQty }: {
  p: Product; mode: Mode; onAdd: (p: Product) => void; onSelect: (p: Product) => void;
  qty?: number; setQty?: (id: number, qty: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const price = priceOf(p, mode);
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * -10}deg) rotateX(${y * 10}deg) translateY(-4px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };
  const out = isOut(p);
  const pct = discountPct(p, mode);
  return (
    <article ref={ref} onMouseMove={onMove} onMouseLeave={reset}
      className={`tilt-card card-luxe group flex flex-col overflow-hidden rounded-3xl ${mode === "wholesale" ? "ring-2 ring-[#C9A227]" : ""}`}>
      <div className="relative">
      <button type="button" onClick={() => onSelect(p)} aria-label={`تفاصيل ${p.name}`} className="relative block w-full text-right">
        <span className="product-stage block"><img src={IMAGES[p.imageKey] ?? essentialsImg} alt={p.name} className="aspect-square w-full object-contain p-3 transition duration-500 group-hover:scale-[1.035]" loading="lazy" /></span>
        {p.isOffer && (
          <span className="font-display absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[var(--red-bright)] px-3 py-1 text-sm font-black text-white shadow-lg">
            <BadgePercent className="h-4 w-4" /> عرض خاص
          </span>
        )}
        {pct != null && (
          <span className="font-display absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[var(--gold)] px-3 py-1 text-sm font-black text-[#4a050a] shadow-lg">
            <Flame className="h-4 w-4" /> وفّر {pct}%
          </span>
        )}
        {mode === "wholesale" && !out && (
          <span className="font-display absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-[#7A0E14] px-3 py-1 text-xs font-black text-[#ffe9b8] shadow-lg">
            <Store className="h-3.5 w-3.5 text-[#C9A227]" /> سعر جملة للتجار
          </span>
        )}
        {p.stockQty != null && p.stockQty > 0 && (
          <span className="absolute bottom-16 left-3 flex items-center gap-1 rounded-full bg-[#1faa55] px-2.5 py-1 text-xs font-black text-white shadow">
            <Check className="h-3.5 w-3.5" /> متوفر
          </span>
        )}
        {out && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/55 text-white">
            <span className="font-display text-xl font-black">غير متوفر حاليًا</span>
            <span className="text-sm font-bold text-white/85">خلص من المخزون مؤقتًا</span>
          </span>
        )}
      </button>
      <button type="button" onClick={() => onSelect(p)} aria-label={`عرض سريع ${p.name}`}
        className="absolute bottom-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#2b0608]/80 text-[#ffe9b8] shadow-lg backdrop-blur transition hover:scale-110">
        <Eye className="h-5 w-5" />
      </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-xs font-black tracking-wide text-[#9a7b1a]">{catLabel(p.category)}{p.unit ? ` • ${p.unit}` : ""}</p>
        <h3 className="font-display line-clamp-2 min-h-[3.4rem] text-lg font-black leading-snug">{p.name}</h3>
        <p className="line-clamp-2 min-h-[2.9rem] text-sm font-medium leading-relaxed text-[var(--dim)]">{displayDesc(p.description)}</p>
        <div className="mt-auto pt-2"><div className="price-rule mb-3" aria-hidden="true" />
          {price != null ? (
            <p className="font-display text-2xl font-black text-[var(--red)]">
              {fmt(price)}
              {pct != null && p.oldPrice != null && (
                <span className="mr-2 align-middle text-base font-bold text-[var(--dim)] line-through decoration-[var(--red-bright)] decoration-2">{fmt(p.oldPrice)}</span>
              )}
              <span className="mr-2 text-sm font-bold text-[var(--dim)]">{mode === "wholesale" ? "سعر الجملة" : "سعر القطاعي"}</span>
              {unitPrice(p, mode) && (
                <span className="mt-0.5 block text-sm font-black text-[#9a7b1a]">{unitPrice(p, mode)}</span>
              )}
            </p>
          ) : (
            <p className="font-display text-lg font-black text-[var(--red)]">
              اسأل عن السعر
              <span className="block text-sm font-bold text-[var(--dim)]">سعر الجملة للقطاعي — كلمنا واتساب</span>
            </p>
          )}
          {qty > 0 && setQty ? (
            <div className="mt-3 flex items-center justify-between rounded-full bg-[var(--red)] p-1 text-white shadow-md shadow-red-900/25">
              <button type="button" aria-label={`تقليل ${p.name}`} onClick={() => setQty(p.id, qty - 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15"><Minus className="h-5 w-5" /></button>
              <span className="font-display text-lg font-black" aria-label={`في السلة ${qty}`}>{qty} في السلة</span>
              <button type="button" aria-label={`زيادة ${p.name}`} onClick={() => setQty(p.id, qty + 1)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)] text-[#4a050a]"><Plus className="h-5 w-5" /></button>
            </div>
          ) : out ? (
            <a href={`${WA}?text=${encodeURIComponent(`سلام، ${p.name} غير متوفر على الموقع، هيتوفر إمتى؟`)}`} target="_blank" rel="noreferrer"
              aria-label={`اسأل واتساب عن توفر ${p.name}`}
              className="font-display mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1faa55] py-3 font-black text-white shadow-md transition active:scale-[.98]">
              <MessageCircle className="h-5 w-5" /> اسأل عن توفره
            </a>
          ) : (
            <button type="button" onClick={() => onAdd(p)} aria-label={`أضف ${p.name} للسلة`}
              className="btn-red font-display mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full py-3 font-black transition active:scale-[.98]">
              <ShoppingCart className="h-5 w-5" /> أضف للسلة
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, products, mode, onClose, onAdd, onSelect }: {
  product: Product; products: Product[]; mode: Mode; onClose: () => void;
  onAdd: (p: Product, qty: number) => void; onSelect: (p: Product) => void;
}) {
  const [qty, setQty] = useState(1);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const price = priceOf(product, mode);
  const other = priceOf(product, mode === "wholesale" ? "retail" : "wholesale");
  const pct = discountPct(product, mode);
  const out = isOut(product);
  const substitutes = products
    .filter((x) => x.id !== product.id && x.category === product.category && !isOut(x))
    .slice(0, 4);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={`تفاصيل ${product.name}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="anim-rise max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-[var(--surface)] shadow-2xl sm:rounded-[2rem]">
        <div className="relative">
          <img src={IMAGES[product.imageKey] ?? essentialsImg} alt={product.name} className="h-64 w-full bg-white object-contain p-4 md:h-80" />
          <button type="button" onClick={onClose} aria-label="إغلاق" className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white">
            <X className="h-6 w-6" />
          </button>
          {product.isOffer && <span className="font-display absolute right-4 top-4 rounded-full bg-[var(--red-bright)] px-4 py-1.5 font-black text-white">عرض خاص</span>}
          {pct != null && <span className="font-display absolute bottom-4 right-4 flex items-center gap-1 rounded-full bg-[var(--gold)] px-4 py-1.5 font-black text-[#4a050a] shadow-lg"><Flame className="h-4 w-4" /> وفّر {pct}%</span>}
          {out && <span className="font-display absolute bottom-4 left-4 rounded-full bg-black/70 px-4 py-1.5 font-black text-white">غير متوفر حاليًا</span>}
        </div>
        <div className="p-6">
          <p className="font-black text-[var(--gold)]">{catLabel(product.category)}{product.unit ? ` • ${product.unit}` : ""}</p>
          <h3 className="font-display mt-1 text-3xl font-black">{product.name}</h3>
          <p className="mt-3 text-lg font-medium leading-relaxed text-[var(--dim)]">{displayDesc(product.description)}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#fdf0d5] p-4 text-center ring-1 ring-[var(--border)]">
              <p className="text-sm font-black text-[var(--dim)]">سعر القطاعي</p>
              <p className="font-display text-2xl font-black text-[var(--red)]">{product.retailPrice != null ? fmt(product.retailPrice) : "اسأل عن السعر"}
                {product.oldPrice != null && product.retailPrice != null && product.oldPrice > product.retailPrice && (
                  <span className="mr-2 align-middle text-base font-bold text-[var(--dim)] line-through decoration-[var(--red-bright)] decoration-2">{fmt(product.oldPrice)}</span>
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-[#fdf0d5] p-4 text-center ring-1 ring-[var(--border)]">
              <p className="text-sm font-black text-[var(--dim)]">سعر الجملة</p>
              <p className="font-display text-2xl font-black text-[var(--red)]">{product.wholesalePrice != null ? fmt(product.wholesalePrice) : "اسأل عن السعر"}</p>
            </div>
          </div>
          {unitPrice(product, mode) && (
            <p className="mt-3 text-center font-black text-[#9a7b1a]">{unitPrice(product, mode)} — قارن الأحجام بسهولة</p>
          )}
          {price == null && other == null && (
            <p className="mt-3 text-center font-bold text-[var(--dim)]">الأسعار بتتحدث أول بأول — ابعتلنا واتساب وهنرد عليك بأقل سعر.</p>
          )}
          {out && substitutes.length > 0 && (
            <div className="mt-6">
              <h4 className="font-display text-lg font-black text-[var(--red-deep)]">بدائل متوفرة من نفس القسم</h4>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {substitutes.map((alt) => (
                  <button key={alt.id} type="button" onClick={() => onSelect(alt)} aria-label={`بديل: ${alt.name}`}
                    className="flex items-center gap-3 rounded-2xl bg-[#fdf0d5] p-3 text-right ring-1 ring-[var(--border)] transition hover:-translate-y-0.5">
                    <img src={IMAGES[alt.imageKey] ?? essentialsImg} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain" />
                    <span className="min-w-0">
                      <span className="font-display block truncate font-black">{alt.name}</span>
                      <span className="text-sm font-black text-[var(--red)]">
                        {priceOf(alt, mode) != null ? fmt(priceOf(alt, mode) ?? 0) : "اسأل عن السعر"}
                        {alt.unit ? <span className="font-bold text-[var(--dim)]"> • {alt.unit}</span> : null}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full ring-2 ring-[var(--border)]">
              <button type="button" aria-label="تقليل الكمية" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-12 w-12 items-center justify-center"><Minus className="h-5 w-5" /></button>
              <span className="w-8 text-center font-display text-xl font-black" aria-label={`الكمية ${qty}`}>{qty}</span>
              <button type="button" aria-label="زيادة الكمية" onClick={() => setQty(qty + 1)} className="flex h-12 w-12 items-center justify-center"><Plus className="h-5 w-5" /></button>
            </div>
            <button type="button" disabled={out} onClick={() => onAdd(product, qty)}
              className="font-display flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--red)] py-3.5 text-lg font-black text-white shadow-lg transition hover:bg-[var(--red-bright)] disabled:opacity-40">
              <ShoppingCart className="h-5 w-5" /> {out ? "غير متوفر حاليًا" : "أضف للسلة"}
            </button>
            <a href={`${WA}?text=${encodeURIComponent(`سلام، عايز أعرف سعر ${product.name}`)}`} target="_blank" rel="noreferrer" aria-label="اسأل واتساب عن السعر"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1faa55] text-white">
              <MessageCircle className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Home sections ---------------- */
function OffersBanner({ offers, mode, onAdd, onSelect, onCategory, cart, setQty }: {
  offers: Product[]; mode: Mode; onAdd: (p: Product) => void;
  onSelect: (p: Product) => void; onCategory: (k: string) => void;
  cart: Record<number, number>; setQty: (id: number, qty: number) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(110%_130%_at_15%_0%,#c81a24_0%,#7a0d12_50%,#2b0608_100%)] py-14 text-white">
      <div className="pattern-band absolute inset-x-0 top-0 h-5 opacity-70" />
      <div className="mx-auto grid max-w-[92rem] items-center gap-8 px-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="relative">
          <img src={offersImg} alt="سلة عروض الخياط أبو هلال للمواد الغذائية" className="anim-floaty-slow w-full rounded-[2.5rem] object-cover shadow-[0_40px_80px_-25px_rgba(0,0,0,.8)] ring-1 ring-[#e8c766]/50" />
          <span className="font-display absolute -top-4 right-5 rotate-[-4deg] rounded-2xl bg-[var(--gold)] px-5 py-2 text-xl font-black text-[#4a050a] shadow-2xl">أقل الأسعار</span>
        </div>
        <div>
          <p className="font-display flex items-center gap-2 text-lg font-black text-[var(--gold-light)]"><Sparkles className="h-5 w-5" /> كل أسبوع</p>
          <h2 className="font-display mt-2 text-4xl font-black leading-tight md:text-6xl">عروض <span className="gold-text">الخميس والجمعة</span></h2>
          <p className="mt-4 max-w-xl text-lg font-medium text-white/90">
            كل احتياجات بيتك في مكان واحد، بأعلى جودة وبأفضل سعر. تابع عروض نهاية الأسبوع واطلب مؤنتك قبل الزحمة.
          </p>
          {offers.length > 0 && (
            <div className="mt-7 grid grid-cols-2 gap-4">
              {offers.slice(0, 2).map((p) => <ProductCard key={p.id} p={p} mode={mode} onAdd={onAdd} onSelect={onSelect} qty={cart[p.id] ?? 0} setQty={setQty} />)}
            </div>
          )}
          <button type="button" onClick={() => onCategory("offers")}
            className="font-display mt-7 rounded-full bg-white px-8 py-3.5 text-lg font-black text-[var(--red-deep)] shadow-xl transition hover:scale-105">
            شوف كل العروض
          </button>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: BadgePercent, title: "سعر الجملة للقطاعي", text: "بتشتري لبيتك بسعر التاجر، وبنكسر الأسعار في المنيا." },
    { icon: ShieldCheck, title: "جودة تشرفك", text: "مؤنة الشهر الأساسية بأعلى جودة تثق فيها وسعر يرضيك." },
    { icon: Truck, title: "يوجد توصيل", text: "بنوصّل طلبك داخل المنيا لحد باب البيت أو المحل." },
    { icon: Clock, title: "مفتوح دائمًا", text: "محلنا في حي مكة شارع المجري، وخدمتك عندنا طول الوقت." },
  ];
  return (
    <section className="mx-auto max-w-[92rem] px-4 py-14">
      <SectionTitle title="ليه الخياط أبو هلال للمواد الغذائية؟" sub="جودة تثق فيها.. وسعر يرضيك" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((it) => (
          <div key={it.title} className="tilt-card rounded-3xl bg-[var(--surface)] p-6 shadow-lg shadow-red-900/10 ring-1 ring-[var(--border)]">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--red-bright)] to-[var(--red-deep)] text-[var(--gold-light)] shadow-lg">
              <it.icon className="h-7 w-7" />
            </span>
            <h3 className="font-display mt-4 text-xl font-black">{it.title}</h3>
            <p className="mt-2 font-medium leading-relaxed text-[var(--dim)]">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutStrip({ go }: { go: (v: View) => void }) {
  return (
    <section className="mx-auto grid max-w-[92rem] items-center gap-8 px-4 pb-16 md:grid-cols-2">
      <img src={shopImg} alt="محل الخياط أبو هلال للمواد الغذائية" className="tilt-card w-full rounded-[2.5rem] object-cover shadow-2xl shadow-red-900/25" />
      <div>
        <div className="flex items-center gap-3">
          <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية" className="h-16 w-16 rounded-full object-cover ring-2 ring-[var(--gold)]" />
          <h2 className="font-display text-3xl font-black text-[var(--red-deep)] md:text-4xl">الخياط.. اسم عيلة وثقة</h2>
        </div>
        <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--dim)]">
          «الخياط» هو اسم عيلتنا وبراندنا، ومحلنا <strong className="text-[var(--text)]">الخياط أبو هلال للمواد الغذائية</strong> في
          المنيا بيقدّم المواد الغذائية والأساسية والعطارة جملة وقطاعي — سكر ورز وزيت وسمنة وكل مؤنة الشهر —
          بأعلى جودة تشرفك وسعر يوفر جيبك.
        </p>
        <ul className="mt-5 space-y-2.5 font-bold">
          <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--red)]" /> {ADDRESS}</li>
          <li className="flex items-center gap-2"><Phone className="h-5 w-5 text-[var(--red)]" /> <span dir="ltr">{PHONE_DISPLAY}</span> — واتساب للطلبات</li>
          <li className="flex items-center gap-2"><User className="h-5 w-5 shrink-0 text-[var(--red)]" /> الإدارة: عبدالرحمن محمد — مساعد الإدارة: يوسف إسماعيل</li>
          <li className="flex items-center gap-2"><Phone className="h-5 w-5 text-[var(--red)]" /> <a href={PHONE2_TEL} aria-label={`اتصل بالإدارة على ${PHONE2_DISPLAY}`} className="underline decoration-[var(--gold)] underline-offset-4"><span dir="ltr">{PHONE2_DISPLAY}</span></a> — للتواصل والطلبات</li>
          <li className="flex items-center gap-2"><Instagram className="h-5 w-5 text-[var(--red)]" /> elkya_t</li>
        </ul>
        <div className="mt-6">
          <p className="mb-3 font-black text-[var(--red-deep)]">تابعنا على صفحاتنا الرسمية</p>
          <SocialLinks />
        </div>
        <button type="button" onClick={() => go("about")}
          className="font-display mt-7 flex items-center gap-2 rounded-full bg-[var(--red)] px-7 py-3.5 text-lg font-black text-white shadow-lg transition hover:scale-105">
          اعرفنا أكتر وتواصل معنا <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

/* ---------------- Products ---------------- */
function ProductsView({ products, loading, mode, setMode, category, setCategory, search, setSearch, onAdd, onSelect, cart, setQty }: {
  products: Product[]; loading: boolean; mode: Mode; setMode: (m: Mode) => void;
  category: string; setCategory: (c: string) => void; search: string; setSearch: (s: string) => void;
  onAdd: (p: Product) => void; onSelect: (p: Product) => void;
  cart: Record<number, number>; setQty: (id: number, qty: number) => void;
}) {
  const [sort, setSort] = useState<"featured" | "priceAsc" | "priceDesc" | "name" | "newest" | "discount">("featured");
  const [availOnly, setAvailOnly] = useState(false);
  const [pricedOnly, setPricedOnly] = useState(false);
  const [size, setSize] = useState<"all" | "small" | "mid" | "large">("all");
  const suggestions = search.trim()
    ? products.filter((x) => matchesSearch(x, search)).slice(0, 6)
    : [];
  const filtered = products.filter((p) => {
    const inCat = category === "all" ? true : category === "offers" ? p.isOffer : p.category === category;
    if (!inCat || !matchesSearch(p, search)) return false;
    if (availOnly && isOut(p)) return false;
    if (pricedOnly && priceOf(p, mode) == null) return false;
    if (size !== "all") {
      const m = parseMeasure(p.unit);
      if (!m) return false;
      if (size === "small" && m.amount >= 1) return false;
      if (size === "mid" && (m.amount < 1 || m.amount > 5)) return false;
      if (size === "large" && m.amount <= 5) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name, "ar");
    if (sort === "newest") return b.createdAt.localeCompare(a.createdAt) || b.id - a.id;
    if (sort === "discount") return (discountPct(b, mode) ?? -1) - (discountPct(a, mode) ?? -1);
    if (sort === "priceAsc" || sort === "priceDesc") {
      const pa = priceOf(a, mode); const pb = priceOf(b, mode);
      if (pa == null && pb == null) return 0;
      if (pa == null) return 1;
      if (pb == null) return -1;
      return sort === "priceAsc" ? pa - pb : pb - pa;
    }
    return Number(b.featured) - Number(a.featured) || Number(b.isOffer) - Number(a.isOffer);
  });
  return (
    <main className="mx-auto max-w-[92rem] px-4 py-10">
      <SectionTitle title={category === "all" ? "منتجاتنا" : catLabel(category)} sub={`${products.length} منتج من قائمة أسعارنا اليومية — بعض الأسعار والأحجام قابلة للتحديث والتأكيد`} />
      <p className="mx-auto -mt-3 mb-8 max-w-3xl text-center text-lg font-medium leading-relaxed text-[var(--dim)]">
        {CATEGORIES.find((c) => c.key === category)?.intro}
      </p>
      <div className="sticky top-[6.75rem] z-30 mb-6 flex flex-col gap-3 rounded-3xl bg-[var(--bg)]/90 p-2 shadow-lg shadow-red-900/5 ring-1 ring-[var(--border)] backdrop-blur md:flex-row md:items-center lg:top-24">
        <label className="relative flex-1">
          <span className="sr-only">ابحث عن منتج</span>
          <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--dim)]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="ابحث عن منتج بالعامية"
            placeholder="ابحث بالعامية: سمنة، بهارات، ياميش، رز…"
            className="w-full rounded-full bg-[var(--surface)] py-3.5 pl-4 pr-12 text-lg font-bold shadow ring-1 ring-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--gold)]" />
        </label>
        <label className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1 shadow ring-1 ring-[var(--border)]">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[var(--gold)]" />
          <span className="sr-only">ترتيب المنتجات</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="ترتيب المنتجات"
            className="bg-transparent py-2 font-black outline-none">
            <option value="featured">الأهم أولًا</option>
            <option value="newest">وصل حديثًا</option>
            <option value="discount">الأكبر خصمًا</option>
            <option value="priceAsc">السعر: من الأقل</option>
            <option value="priceDesc">السعر: من الأعلى</option>
            <option value="name">الاسم أ–ي</option>
          </select>
        </label>
        <div className="flex rounded-full bg-[var(--surface)] p-1 shadow ring-1 ring-[var(--border)]" role="group" aria-label="نوع السعر">
          {(["retail", "wholesale"] as Mode[]).map((m) => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
              className={`flex-1 rounded-full px-6 py-2.5 font-black transition md:flex-none ${mode === m ? "bg-[var(--red)] text-white" : "text-[var(--dim)]"}`}>
              {m === "retail" ? "قطاعي" : "جملة"}
            </button>
          ))}
        </div>
      </div>
      {suggestions.length > 0 && (
        <div className="card-luxe mb-4 overflow-hidden rounded-3xl" aria-label="اقتراحات منتجات مطابقة">
          {suggestions.map((x) => (
            <button key={x.id} type="button" onClick={() => onSelect(x)} aria-label={`عرض سريع ${x.name}`}
              className="flex w-full items-center gap-3 border-b border-[var(--border)] p-3 text-right transition last:border-0 hover:bg-[#fdf0d5]">
              <img src={IMAGES[x.imageKey] ?? essentialsImg} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain" />
              <span className="min-w-0 flex-1">
                <span className="font-display block truncate font-black">{x.name}{x.unit ? ` — ${x.unit}` : ""}</span>
                <span className="text-sm font-bold text-[var(--dim)]">{catLabel(x.category)}{isOut(x) ? " • غير متوفر حاليًا" : ""}</span>
              </span>
              <span className="font-display shrink-0 font-black text-[var(--red)]">
                {priceOf(x, mode) != null ? fmt(priceOf(x, mode) ?? 0) : "اسأل عن السعر"}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="فلاتر إضافية">
        <span className="flex items-center gap-1.5 font-black text-[var(--red-deep)]"><SlidersHorizontal className="h-4 w-4 text-[var(--gold)]" /> فلتر:</span>
        <button type="button" aria-pressed={availOnly} onClick={() => setAvailOnly((v) => !v)}
          className={`rounded-full px-4 py-1.5 text-sm font-black ring-1 transition ${availOnly ? "bg-[#1faa55] text-white ring-[#1faa55]" : "bg-[var(--surface)] text-[var(--dim)] ring-[var(--border)]"}`}>
          المتوفر بس
        </button>
        <button type="button" aria-pressed={pricedOnly} onClick={() => setPricedOnly((v) => !v)}
          className={`rounded-full px-4 py-1.5 text-sm font-black ring-1 transition ${pricedOnly ? "bg-[var(--red)] text-white ring-[var(--red)]" : "bg-[var(--surface)] text-[var(--dim)] ring-[var(--border)]"}`}>
          سعر مؤكد
        </button>
        <label className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1 ring-1 ring-[var(--border)]">
          <span className="text-sm font-black text-[var(--dim)]">الحجم</span>
          <select value={size} onChange={(e) => setSize(e.target.value as typeof size)} aria-label="فلتر الحجم"
            className="bg-transparent py-1 text-sm font-black outline-none">
            <option value="all">كل الأحجام</option>
            <option value="small">أقل من كيلو/لتر</option>
            <option value="mid">من 1 لـ 5</option>
            <option value="large">أكبر من 5 (شكائر وجراكن)</option>
          </select>
        </label>
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2" aria-label="اقتراحات بحث ذكية">
        <span className="flex items-center gap-1.5 font-black text-[var(--red-deep)]"><Sparkles className="h-4 w-4 text-[var(--gold)]" /> {search.trim() ? "اقتراحات:" : "الأكثر بحثًا:"}</span>
        {(search.trim()
          ? [...new Set(products.filter((x) => matchesSearch(x, search)).map((x) => x.name))].slice(0, 8)
          : ["زيت كريستال", "شاي العروسة", "سكر الصقر", "مكرونة ستار", "سمن", "قهوة", "جبنة", "صلصة"]
        ).map((t) => (
          <button key={t} type="button" onClick={() => setSearch(t)}
            className="rounded-full bg-[#fdf0d5] px-4 py-1.5 text-sm font-black text-[var(--red-deep)] ring-1 ring-[var(--border)] transition hover:-translate-y-0.5 hover:bg-[#f6e3b8]">{t}</button>
        ))}
      </div>
      <p className="mb-3 font-black text-[var(--dim)]" role="status">
        {filtered.length} منتج{category !== "all" ? ` في ${catLabel(category)}` : ""}{search.trim() ? ` لبحث «${search.trim()}»` : ""}
        {(category !== "all" || search.trim() || availOnly || pricedOnly || size !== "all") && (
          <button type="button" onClick={() => { setCategory("all"); setSearch(""); setAvailOnly(false); setPricedOnly(false); setSize("all"); }}
            className="mr-3 rounded-full bg-[var(--red)] px-4 py-1 text-sm font-black text-white">مسح الفلاتر</button>
        )}
      </p>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="تصنيفات المنتجات">
        {CATEGORIES.map((c) => (
          <button key={c.key} type="button" onClick={() => setCategory(c.key)} aria-pressed={category === c.key}
            className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 font-black shadow transition hover:-translate-y-0.5 ${category === c.key ? "bg-[var(--gold)] text-[#4a050a]" : "bg-[var(--surface)] text-[var(--dim)] ring-1 ring-[var(--border)] hover:text-[var(--red)]"}`}>
            {c.label}
          </button>
        ))}
      </div>
      {loading ? <Loading /> : filtered.length === 0 ? (
        <div className="rounded-3xl bg-[var(--surface)] p-10 text-center shadow ring-1 ring-[var(--border)]">
          <Package className="mx-auto h-12 w-12 text-[var(--gold)]" />
          <p className="font-display mt-3 text-xl font-black">مفيش منتجات مطابقة دلوقتي</p>
          <p className="mt-1 font-bold text-[var(--dim)]">جرّب كلمة تانية، أو اسألنا واتساب عن اللي محتاجه.</p>
          <a href={WA} target="_blank" rel="noreferrer" className="font-display mt-5 inline-flex items-center gap-2 rounded-full bg-[#1faa55] px-6 py-3 font-black text-white">
            <MessageCircle className="h-5 w-5" /> اسأل واتساب
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 pb-6 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filtered.map((p) => <ProductCard key={p.id} p={p} mode={mode} onAdd={onAdd} onSelect={onSelect} qty={cart[p.id] ?? 0} setQty={setQty} />)}
        </div>
      )}
    </main>
  );
}

/* ---------------- Cart / checkout ---------------- */
function CartView({ items, mode, setCart, go, invalidate }: {
  items: Array<{ product: Product; qty: number }>; mode: Mode;
  setCart: (fn: (c: Record<number, number>) => Record<number, number>) => void;
  go: (v: View) => void; showToast: (m: string) => void; invalidate: () => void;
}) {
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "", substitution: "كلمني قبل الاستبدال" });
  const [error, setError] = useState("");
  const [done, setDone] = useState<number | null>(null);
  const priced = items.filter((i) => priceOf(i.product, mode) != null);
  const total = priced.reduce((s, i) => s + (priceOf(i.product, mode) ?? 0) * i.qty, 0);
  const allPriced = priced.length === items.length && items.length > 0;

  const order = useMutation({
    mutationFn: () => api.placeOrder({
      customerName: form.name, phone: form.phone, address: form.address,
      notes: [form.notes, `لو منتج خلص: ${form.substitution}`].filter(Boolean).join(" — "),
      mode, items: items.map((i) => ({ productId: i.product.id, qty: i.qty })),
    }),
    onSuccess: (res) => {
      try {
        window.localStorage.setItem("khayyat-last-order",
          JSON.stringify(items.map((i) => ({ id: i.product.id, qty: i.qty }))));
      } catch { /* device storage unavailable */ }
      setDone(res.orderId); setCart(() => ({})); invalidate();
    },
    onError: (e) => setError(e instanceof Error ? e.message : "حصلت مشكلة، حاول تاني."),
  });

  const waText = () => {
    const lines = items.map((i) => {
      const price = priceOf(i.product, mode);
      const unit = i.product.unit ? ` (${i.product.unit})` : "";
      return `• ${i.product.name}${unit} × ${i.qty}${price != null ? ` = ${fmt(price * i.qty)}` : " — اسأل عن السعر"}`;
    });
    return encodeURIComponent(
      `طلب جديد من موقع الخياط أبو هلال للمواد الغذائية (${mode === "wholesale" ? "جملة للتجار" : "قطاعي بسعر الجملة"})\n` +
      `——————————\n${lines.join("\n")}\n——————————` +
      `${allPriced ? `\nالإجمالي بسعر القائمة: ${fmt(total)}` : "\nبرجاء تأكيد الأسعار والإجمالي"}` +
      `\nالدفع عند الاستلام — توصيل داخل المنيا` +
      `${form.name ? `\nالاسم: ${form.name}` : ""}` +
      `${form.phone ? `\nالموبايل: ${form.phone}` : ""}` +
      `${form.address ? `\nالعنوان: ${form.address}` : ""}` +
      `\nلو منتج خلص: ${form.substitution}` +
      `${form.notes ? `\nملاحظات: ${form.notes}` : ""}`,
    );
  };

  if (done != null) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#1faa55] text-white shadow-2xl"><Check className="h-10 w-10" /></span>
        <h2 className="font-display mt-6 text-4xl font-black text-[var(--red-deep)]">طلبك وصلنا!</h2>
        <p className="mt-3 text-lg font-bold text-[var(--dim)]">
          رقم الطلب #{done} — هنكلمك على {form.phone} للتأكيد والتوصيل داخل المنيا.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`${WA}?text=${encodeURIComponent(`سلام، أنا عملت طلب رقم ${done} من الموقع وعايز أأكده`)}`} target="_blank" rel="noreferrer"
            className="font-display flex items-center gap-2 rounded-full bg-[#1faa55] px-7 py-3.5 font-black text-white">
            <MessageCircle className="h-5 w-5" /> أكّد واتساب
          </a>
          <button type="button" onClick={() => go("products")} className="font-display rounded-full bg-[var(--red)] px-7 py-3.5 font-black text-white">كمّل تسوق</button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <SectionTitle title="سلة الطلب" sub={mode === "wholesale" ? "طلب جملة" : "طلب قطاعي بسعر الجملة"} />
      <ol className="mx-auto mb-8 flex max-w-xl items-center justify-center gap-2 text-center font-black" aria-label="خطوات الطلب">
        {["سلة الطلب", "بيانات التوصيل", "تأكيد واتساب"].map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className={`flex h-9 w-9 items-center justify-center rounded-full font-display ${i === 0 ? "bg-[var(--red)] text-white" : "bg-[var(--surface)] text-[var(--dim)] ring-1 ring-[var(--border)]"}`}>{i + 1}</span>
            <span className={i === 0 ? "text-[var(--red-deep)]" : "text-[var(--dim)]"}>{step}</span>
            {i < 2 && <span className="mx-1 h-px w-6 bg-[var(--border)] sm:w-10" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      {items.length === 0 ? (
        <div className="rounded-3xl bg-[var(--surface)] p-12 text-center shadow ring-1 ring-[var(--border)]">
          <ShoppingCart className="mx-auto h-14 w-14 text-[var(--gold)]" />
          <p className="font-display mt-4 text-2xl font-black">سلتك فاضية</p>
          <p className="mt-1 font-bold text-[var(--dim)]">ضيف مؤنة الشهر من منتجاتنا واطلبها توصيل أو واتساب.</p>
          <button type="button" onClick={() => go("products")} className="font-display mt-6 rounded-full bg-[var(--red)] px-8 py-3.5 font-black text-white">تصفح المنتجات</button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-3">
            {items.map(({ product: p, qty }) => {
              const price = priceOf(p, mode);
              return (
                <div key={p.id} className="flex items-center gap-4 rounded-3xl bg-[var(--surface)] p-4 shadow ring-1 ring-[var(--border)]">
                  <img src={IMAGES[p.imageKey] ?? essentialsImg} alt={p.name} className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display truncate text-lg font-black">{p.name}</h3>
                    <p className="text-sm font-bold text-[var(--dim)]">{p.unit} • {price != null ? fmt(price) : "السعر عند التأكيد"}</p>
                    {price != null && <p className="font-display font-black text-[var(--red)]">{fmt(price * qty)}</p>}
                  </div>
                  <div className="flex items-center gap-1 rounded-full ring-2 ring-[var(--border)]">
                    <button type="button" aria-label={`تقليل ${p.name}`} onClick={() => setCart((c) => ({ ...c, [p.id]: Math.max(0, qty - 1) }))} className="flex h-10 w-10 items-center justify-center"><Minus className="h-4 w-4" /></button>
                    <span className="w-7 text-center font-display font-black">{qty}</span>
                    <button type="button" aria-label={`زيادة ${p.name}`} onClick={() => setCart((c) => ({ ...c, [p.id]: qty + 1 }))} className="flex h-10 w-10 items-center justify-center"><Plus className="h-4 w-4" /></button>
                  </div>
                  <button type="button" aria-label={`حذف ${p.name} من السلة`} onClick={() => setCart((c) => ({ ...c, [p.id]: 0 }))} className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--red)] hover:bg-red-50">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              );
            })}
            <div className="gold-frame rounded-3xl bg-[#fdf0d5] p-5 ring-1 ring-[var(--border)]">
              <p className="mb-2 flex items-center justify-between font-bold text-[var(--dim)]"><span>عدد الأصناف</span><span>{items.length}</span></p>
              <p className="mb-3 flex items-center justify-between font-bold text-[var(--dim)]"><span>إجمالي القطع</span><span>{items.reduce((sum, i) => sum + i.qty, 0)}</span></p>
              <div className="price-rule mb-3" aria-hidden="true" />
              {allPriced ? (
                <p className="font-display text-2xl font-black text-[var(--red-deep)]">الإجمالي: {fmt(total)}</p>
              ) : (
                <p className="font-bold leading-relaxed text-[var(--dim)]">
                  {priced.length > 0 && <>إجمالي المنتجات المسعّرة: <strong className="text-[var(--red)]">{fmt(total)}</strong>. </>}
                  أسعار باقي المنتجات هنأكدها معاك قبل التنفيذ — إحنا بنكسر الأسعار في المنيا.
                </p>
              )}
            </div>
          </div>
          <form className="card-luxe h-fit rounded-3xl p-6 lg:sticky lg:top-28"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (!form.name.trim()) return setError("اكتب اسمك عشان نعرف الطلب باسم مين.");
              if (form.phone.trim().length < 5) return setError("اكتب رقم موبايل صحيح للتواصل والتوصيل.");
              setError("");
              order.mutate();
            }}>
            <h3 className="font-display text-2xl font-black">بيانات الطلب</h3>
            <Field label="الاسم" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="اسمك الكريم" />
            <Field label="رقم الموبايل (واتساب)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="01xxxxxxxxx" inputMode="tel" />
            <Field label="عنوان التوصيل داخل المنيا" value={form.address} onChange={(v) => setForm({ ...form, address: v })} placeholder="الحي - الشارع - علامة مميزة" />
            <Field label="ملاحظات" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="أي تفاصيل إضافية (اختياري)" />
            <label className="mt-4 block">
              <span className="font-black">لو منتج خلص من المخزون؟</span>
              <select value={form.substitution} onChange={(e) => setForm({ ...form, substitution: e.target.value })}
                aria-label="تفضيل الاستبدال عند نفاد منتج"
                className="mt-1.5 w-full rounded-2xl bg-[var(--bg)] px-4 py-3 font-bold ring-1 ring-[var(--border)]">
                <option>كلمني قبل الاستبدال</option>
                <option>استبدله ببديل مناسب</option>
                <option>شيله من الطلب</option>
              </select>
            </label>
            <p className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-[#fdf0d5] px-4 py-3 font-black text-[var(--red-deep)]">
              <Banknote className="h-5 w-5 text-[var(--gold)]" /> الدفع عند الاستلام — كاش أو تحويل
            </p>
            {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 font-bold text-[var(--red)]">{error}</p>}
            <button type="submit" disabled={order.isPending}
              className="font-display mt-5 w-full rounded-full bg-[var(--red)] py-4 text-lg font-black text-white shadow-lg transition hover:bg-[var(--red-bright)] disabled:opacity-50">
              {order.isPending ? "جاري إرسال الطلب…" : "أكّد الطلب"}
            </button>
            <a href={`${WA}?text=${waText()}`} target="_blank" rel="noreferrer"
              className="font-display mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1faa55] py-4 text-lg font-black text-white shadow-lg">
              <MessageCircle className="h-5 w-5" /> أو ابعت الطلب واتساب
            </a>
            <p className="mt-3 text-center text-sm font-bold text-[var(--dim)]">الدفع عند الاستلام — مفتوح دائمًا</p>
          </form>
        </div>
      )}
    </main>
  );
}

function Field({ label, value, onChange, placeholder, inputMode, type }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
  inputMode?: "tel" | "numeric" | "decimal"; type?: string;
}) {
  return (
    <label className="mt-4 block">
      <span className="font-black">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        inputMode={inputMode} type={type ?? "text"}
        className="mt-1.5 w-full rounded-2xl bg-[var(--bg)] px-4 py-3 font-bold ring-1 ring-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--gold)]" />
    </label>
  );
}

/* ---------------- Wholesale ---------------- */
function WholesaleView({ showToast }: { showToast: (m: string) => void }) {
  const [form, setForm] = useState({ businessName: "", contactName: "", phone: "", area: "", productsInterest: "", notes: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const submit = useMutation({
    mutationFn: () => api.submitWholesale(form),
    onSuccess: () => { setDone(true); showToast("وصلنا طلب الجملة"); },
    onError: (e) => setError(e instanceof Error ? e.message : "حصلت مشكلة، حاول تاني."),
  });
  return (
    <main>
      <section className="relative overflow-hidden">
        <img src={wholesaleImg} alt="مخزن جملة المواد الغذائية" className="h-72 w-full object-cover md:h-96" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b0608]/95 via-[#2b0608]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-4 pb-8 text-white">
          <h2 className="font-display text-4xl font-black md:text-6xl">الجملة عند <span className="gold-text">الخياط</span></h2>
          <p className="mt-3 max-w-2xl text-lg font-medium text-white/90">
            أسعار جملة حقيقية للتجار والمحلات والسوبر ماركت في المنيا، على الرز والسكر والزيت والسمنة والعطارة وكل الأساسيات.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {[
            { icon: BadgePercent, t: "أسعار منافسة", d: "بنكسر الأسعار في المنيا — قارن بنفسك." },
            { icon: Package, t: "كميات وشكائر", d: "توريد بكميات الجملة للمحلات والمطاعم." },
            { icon: Truck, t: "توصيل داخل المنيا", d: "طلب الجملة بيوصلك لحد محلك." },
          ].map((it) => (
            <div key={it.t} className="flex gap-4 rounded-3xl bg-[var(--surface)] p-5 shadow ring-1 ring-[var(--border)]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--red-bright)] to-[var(--red-deep)] text-[var(--gold-light)]"><it.icon className="h-6 w-6" /></span>
              <div><h3 className="font-display text-lg font-black">{it.t}</h3><p className="font-medium text-[var(--dim)]">{it.d}</p></div>
            </div>
          ))}
          <a href={`${WA}?text=${encodeURIComponent("سلام، أنا تاجر وعايز قائمة أسعار الجملة من الخياط أبو هلال للمواد الغذائية")}`} target="_blank" rel="noreferrer"
            className="font-display flex items-center justify-center gap-2 rounded-full bg-[#1faa55] py-4 text-lg font-black text-white shadow-lg">
            <MessageCircle className="h-5 w-5" /> اطلب القائمة واتساب مباشرة
          </a>
        </div>
        {done ? (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-[var(--surface)] p-10 text-center shadow ring-1 ring-[var(--border)]">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1faa55] text-white"><Check className="h-8 w-8" /></span>
            <h3 className="font-display mt-4 text-2xl font-black">طلبك وصلنا يا فندم</h3>
            <p className="mt-2 font-bold text-[var(--dim)]">هنبعتلك قائمة أسعار الجملة على واتساب في أقرب وقت.</p>
          </div>
        ) : (
          <form className="card-luxe rounded-3xl p-6"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (!form.businessName.trim()) return setError("اكتب اسم المحل أو النشاط.");
              if (form.phone.trim().length < 5) return setError("اكتب رقم واتساب صحيح نبعت عليه القائمة.");
              setError("");
              submit.mutate();
            }}>
            <h3 className="font-display text-2xl font-black">طلب قائمة أسعار الجملة</h3>
            <Field label="اسم المحل / النشاط" value={form.businessName} onChange={(v) => setForm({ ...form, businessName: v })} placeholder="مثال: سوبر ماركت النور" />
            <Field label="اسم المسؤول" value={form.contactName} onChange={(v) => setForm({ ...form, contactName: v })} placeholder="اسمك" />
            <Field label="رقم الواتساب" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="01xxxxxxxxx" inputMode="tel" />
            <Field label="المنطقة" value={form.area} onChange={(v) => setForm({ ...form, area: v })} placeholder="الحي أو المركز في المنيا" />
            <Field label="المنتجات المهتم بيها" value={form.productsInterest} onChange={(v) => setForm({ ...form, productsInterest: v })} placeholder="رز، سكر، زيت، عطارة…" />
            <Field label="ملاحظات" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="كميات تقريبية أو أي تفاصيل" />
            {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 font-bold text-[var(--red)]">{error}</p>}
            <button type="submit" disabled={submit.isPending}
              className="font-display mt-5 w-full rounded-full bg-[var(--red)] py-4 text-lg font-black text-white shadow-lg disabled:opacity-50">
              {submit.isPending ? "جاري الإرسال…" : "ابعت طلب الجملة"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

/* ---------------- About / contact ---------------- */
function AboutView({ showToast }: { showToast: (m: string) => void }) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState("");
  const submit = useMutation({
    mutationFn: () => api.submitContact(form),
    onSuccess: () => { setForm({ name: "", phone: "", message: "" }); showToast("وصلتنا رسالتك، شكرًا ليك"); },
    onError: (e) => setError(e instanceof Error ? e.message : "حصلت مشكلة، حاول تاني."),
  });
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="relative">
          <img src={shopImg} alt="محل الخياط أبو هلال للمواد الغذائية" className="w-full rounded-[2.5rem] object-cover shadow-2xl shadow-red-900/25" />
          <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية" className="anim-floaty absolute -bottom-6 right-6 h-28 w-28 rounded-full object-cover shadow-2xl ring-4 ring-[var(--gold)]" />
        </div>
        <div>
          <h2 className="font-display text-4xl font-black leading-tight text-[var(--red-deep)]">من نحن</h2>
          <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--dim)]">
            <strong className="text-[var(--text)]">الخياط أبو هلال للمواد الغذائية</strong> — «الخياط» اسم عيلتنا وبراندنا،
            ومحلنا في قلب المنيا بيخدم البيوت والتجار بالمواد الغذائية والأساسية والعطارة، جملة وقطاعي.
          </p>
          <p className="mt-3 text-lg font-medium leading-relaxed text-[var(--dim)]">
            رسالتنا بسيطة: <strong className="text-[var(--red)]">مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك</strong>،
            وعشان كده بنبيع بسعر الجملة للقطاعي وبنكسر الأسعار في المنيا، مع عروض كل خميس وجمعة وتوصيل داخل المنيا.
          </p>
          <div className="mt-6 space-y-3 font-bold">
            <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--red)]" /> {ADDRESS}</p>
            <p className="flex items-center gap-2"><Clock className="h-5 w-5 text-[var(--red)]" /> مفتوح دائمًا</p>
            <p className="flex items-center gap-2"><Truck className="h-5 w-5 text-[var(--red)]" /> يوجد خدمة توصيل داخل المنيا</p>
            <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-[var(--red)]" /> <span dir="ltr">{PHONE_DISPLAY}</span> — واتساب للطلبات</p>
            <p className="flex items-center gap-2"><User className="h-5 w-5 shrink-0 text-[var(--red)]" /> الإدارة: عبدالرحمن محمد — مساعد الإدارة: يوسف إسماعيل</p>
            <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-[var(--red)]" /> <a href={PHONE2_TEL} aria-label={`اتصل بالإدارة على ${PHONE2_DISPLAY}`} className="underline decoration-[var(--gold)] underline-offset-4"><span dir="ltr">{PHONE2_DISPLAY}</span></a> — للتواصل والطلبات</p>
            <p className="flex items-center gap-2"><Instagram className="h-5 w-5 text-[var(--red)]" /> elkya_t</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={WA} target="_blank" rel="noreferrer" className="font-display flex items-center gap-2 rounded-full bg-[#1faa55] px-7 py-3.5 font-black text-white shadow-lg">
              <MessageCircle className="h-5 w-5" /> كلمنا واتساب
            </a>
            <a href={IG_URL} target="_blank" rel="noreferrer"
              className="font-display flex items-center gap-2 rounded-full bg-[var(--surface)] px-7 py-3.5 font-black text-[var(--red)] shadow ring-1 ring-[var(--border)]">
              <Instagram className="h-5 w-5" /> إنستجرام
            </a>
          </div>
          <div className="mt-7">
            <p className="mb-3 font-black text-[var(--red-deep)]">صفحاتنا الرسمية — فيسبوك وإنستجرام وتيك توك ويوتيوب وواتساب</p>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: MapPin, t: "العنوان", d: ADDRESS },
          { icon: Phone, t: "للتواصل والطلبات", d: `${PHONE_DISPLAY} — ${PHONE2_DISPLAY}` },
          { icon: Clock, t: "مواعيد العمل", d: "مفتوح دائمًا" },
          { icon: Truck, t: "التوصيل", d: "داخل المنيا — الدفع عند الاستلام" },
        ].map((c) => (
          <div key={c.t} className="card-luxe tilt-card rounded-3xl p-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--red-bright)] to-[var(--red-deep)] text-[var(--gold-light)] shadow-lg"><c.icon className="h-6 w-6" /></span>
            <h3 className="font-display mt-3 text-lg font-black">{c.t}</h3>
            <p dir="auto" className="mt-1 font-bold leading-relaxed text-[var(--dim)]">{c.d}</p>
          </div>
        ))}
      </div>
      <div className="mt-14"><Faq /></div>
      <form className="card-luxe mx-auto max-w-2xl rounded-3xl p-6"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          if (!form.name.trim()) return setError("اكتب اسمك.");
          if (!form.message.trim()) return setError("اكتب رسالتك.");
          setError("");
          submit.mutate();
        }}>
        <h3 className="font-display text-2xl font-black">ابعتلنا رسالة</h3>
        <Field label="الاسم" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="اسمك" />
        <Field label="رقم الموبايل (اختياري)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="01xxxxxxxxx" inputMode="tel" />
        <label className="mt-4 block">
          <span className="font-black">رسالتك</span>
          <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4}
            placeholder="استفسار عن منتج، سعر، أو توصيل…"
            className="mt-1.5 w-full rounded-2xl bg-[var(--bg)] px-4 py-3 font-bold ring-1 ring-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--gold)]" />
        </label>
        {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 font-bold text-[var(--red)]">{error}</p>}
        <button type="submit" disabled={submit.isPending}
          className="font-display mt-5 w-full rounded-full bg-[var(--red)] py-4 text-lg font-black text-white shadow-lg disabled:opacity-50">
          {submit.isPending ? "جاري الإرسال…" : "إرسال الرسالة"}
        </button>
      </form>
    </main>
  );
}

/* ---------------- Admin ---------------- */
const emptyProduct = {
  id: null as number | null, name: "", category: "essentials", unit: "", description: "",
  imageKey: "essentials", retailPrice: "", wholesalePrice: "", oldPrice: "", stockQty: "",
  featured: false, isOffer: false,
};

function AdminView({ products, showToast }: { products: Product[]; showToast: (m: string) => void }) {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"products" | "orders" | "wholesale" | "messages">("products");
  const [adminSearch, setAdminSearch] = useState("");
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState("");
  const admin = useQuery({ queryKey: ["admin"], queryFn: () => api.adminData({}) });
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["catalog"] });
    queryClient.invalidateQueries({ queryKey: ["admin"] });
  };
  const num = (s: string) => (s.trim() === "" ? null : Number(s));
  const save = useMutation({
    mutationFn: () => api.saveProduct({
      id: form.id, name: form.name,
      category: form.category,
      unit: form.unit, description: form.description,
      imageKey: form.imageKey,
      retailPrice: num(form.retailPrice), wholesalePrice: num(form.wholesalePrice), oldPrice: num(form.oldPrice),
      stockQty: num(form.stockQty), featured: form.featured, isOffer: form.isOffer,
    }),
    onSuccess: () => { setForm(emptyProduct); refresh(); showToast("اتحفظ المنتج"); },
    onError: (e) => setError(e instanceof Error ? e.message : "تعذر الحفظ."),
  });
  const del = useMutation({
    mutationFn: (id: number) => api.deleteProduct({ id }),
    onSuccess: () => { refresh(); showToast("اتحذف المنتج"); },
  });
  const orderStatus = useMutation({
    mutationFn: (a: { id: number; status: "new" | "confirmed" | "delivered" | "cancelled" }) => api.setOrderStatus(a),
    onSuccess: refresh,
  });
  const wholesaleStatus = useMutation({
    mutationFn: (a: { id: number; status: "new" | "contacted" | "done" }) => api.setWholesaleStatus(a),
    onSuccess: refresh,
  });
  const edit = (p: Product) => setForm({
    id: p.id, name: p.name, category: p.category, unit: p.unit, description: p.description,
    imageKey: p.imageKey,
    retailPrice: p.retailPrice?.toString() ?? "", wholesalePrice: p.wholesalePrice?.toString() ?? "",
    oldPrice: p.oldPrice?.toString() ?? "",
    stockQty: p.stockQty?.toString() ?? "", featured: p.featured, isOffer: p.isOffer,
  });
  const tabs: Array<[typeof tab, string]> = [
    ["products", `المنتجات (${products.length})`],
    ["orders", `الطلبات (${admin.data?.orders.length ?? 0})`],
    ["wholesale", `طلبات الجملة (${admin.data?.wholesale.length ?? 0})`],
    ["messages", `الرسائل (${admin.data?.messages.length ?? 0})`],
  ];
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionTitle title="لوحة تحكم المحل" sub="إدارة المنتجات والأسعار والمخزون ومتابعة الطلبات" />
      {admin.isError && (
        <p role="alert" className="mx-auto mb-6 max-w-xl rounded-2xl bg-red-50 p-4 text-center font-black text-[var(--red)] ring-1 ring-red-200">
          لوحة التحكم متاحة لصاحب المحل فقط — سجّل دخولك بحساب صاحب الموقع عشان تدير المنتجات والطلبات.
        </p>
      )}
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: LayoutDashboard, t: "إجمالي المنتجات", v: products.length },
          { icon: BadgePercent, t: "عروض خاصة", v: products.filter((x) => x.isOffer).length },
          { icon: Tag, t: "أسعار تحتاج تأكيد", v: products.filter((x) => x.retailPrice == null).length },
          { icon: ShoppingCart, t: "طلبات جديدة", v: (admin.data?.orders ?? []).filter((o) => o.status === "new").length },
        ].map((k) => (
          <div key={k.t} className="card-luxe rounded-3xl p-5">
            <k.icon className="h-6 w-6 text-[var(--gold)]" />
            <p className="font-display mt-2 text-3xl font-black text-[var(--red-deep)]">{k.v}</p>
            <p className="font-black text-[var(--dim)]">{k.t}</p>
          </div>
        ))}
      </div>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="أقسام لوحة التحكم">
        {tabs.map(([t, label]) => (
          <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t}
            className={`rounded-full px-5 py-2.5 font-black shadow ${tab === t ? "bg-[var(--red)] text-white" : "bg-[var(--surface)] ring-1 ring-[var(--border)]"}`}>
            {label}
          </button>
        ))}
      </div>

      {tab === "products" && (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <form className="h-fit rounded-3xl bg-[var(--surface)] p-6 shadow ring-1 ring-[var(--border)]"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              if (!form.name.trim()) return setError("اكتب اسم المنتج.");
              setError("");
              save.mutate();
            }}>
            <h3 className="font-display text-2xl font-black">{form.id ? `تعديل: ${form.name}` : "إضافة منتج جديد"}</h3>
            <Field label="اسم المنتج" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="مثال: زيت كريستال" />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block">
                <span className="font-black">التصنيف</span>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-label="تصنيف المنتج"
                  className="mt-1.5 w-full rounded-2xl bg-[var(--bg)] px-3 py-3 font-bold ring-1 ring-[var(--border)]">
                  {CATEGORIES.filter((c) => c.key !== "all" && c.key !== "offers").map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="font-black">الصورة</span>
                <select value={form.imageKey} onChange={(e) => setForm({ ...form, imageKey: e.target.value })} aria-label="صورة المنتج"
                  className="mt-1.5 w-full rounded-2xl bg-[var(--bg)] px-3 py-3 font-bold ring-1 ring-[var(--border)]">
                  {Object.keys(IMAGES).sort().map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </label>
            </div>
            <Field label="الوحدة / الحجم" value={form.unit} onChange={(v) => setForm({ ...form, unit: v })} placeholder="كيلو، زجاجة، شكارة…" />
            <Field label="وصف قصير" value={form.description} onChange={(v) => setForm({ ...form, description: v })} placeholder="وصف يشد العميل" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="سعر القطاعي" value={form.retailPrice} onChange={(v) => setForm({ ...form, retailPrice: v })} placeholder="ج.م" inputMode="decimal" />
              <Field label="سعر الجملة" value={form.wholesalePrice} onChange={(v) => setForm({ ...form, wholesalePrice: v })} placeholder="ج.م" inputMode="decimal" />
              <Field label="السعر قبل الخصم (اختياري)" value={form.oldPrice} onChange={(v) => setForm({ ...form, oldPrice: v })} placeholder="ج.م" inputMode="decimal" />
              <Field label="المخزون (0 = غير متوفر)" value={form.stockQty} onChange={(v) => setForm({ ...form, stockQty: v })} placeholder="عدد" inputMode="numeric" />
            </div>
            <p className="mt-2 text-sm font-bold text-[var(--dim)]">سيب السعر فاضي لو لسه مش محدد، وهيظهر للعميل «اسأل عن السعر». «السعر قبل الخصم» اكتبه بس لو كان سعر حقيقي قبل كده وأعلى من السعر الحالي، وساعتها هتظهر شارة «وفّر %» على المنتج.</p>
            <div className="mt-4 flex gap-6 font-black">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-5 w-5 accent-[#a30f18]" />
                مميز / الأكثر مبيعًا
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.isOffer} onChange={(e) => setForm({ ...form, isOffer: e.target.checked })} className="h-5 w-5 accent-[#a30f18]" />
                عرض خاص
              </label>
            </div>
            {error && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 font-bold text-[var(--red)]">{error}</p>}
            <div className="mt-5 flex gap-3">
              <button type="submit" disabled={save.isPending} className="font-display flex-1 rounded-full bg-[var(--red)] py-3.5 font-black text-white shadow-lg disabled:opacity-50">
                {save.isPending ? "جاري الحفظ…" : form.id ? "حفظ التعديل" : "إضافة المنتج"}
              </button>
              {form.id != null && (
                <button type="button" onClick={() => setForm(emptyProduct)} className="rounded-full bg-[var(--bg)] px-6 font-black ring-1 ring-[var(--border)]">إلغاء</button>
              )}
            </div>
          </form>
          <div className="space-y-3">
            <label className="relative block">
              <span className="sr-only">ابحث في منتجات لوحة التحكم</span>
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--dim)]" />
              <input value={adminSearch} onChange={(e) => setAdminSearch(e.target.value)} placeholder="ابحث في المنتجات للتعديل السريع…"
                className="w-full rounded-full bg-[var(--surface)] py-3.5 pl-4 pr-12 font-bold shadow ring-1 ring-[var(--border)] outline-none focus:ring-2 focus:ring-[var(--gold)]" />
            </label>
            {products.filter((p) => !adminSearch.trim() || p.name.includes(adminSearch.trim()) || catLabel(p.category).includes(adminSearch.trim())).map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-3xl bg-[var(--surface)] p-3.5 shadow ring-1 ring-[var(--border)]">
                <img src={IMAGES[p.imageKey] ?? essentialsImg} alt={p.name} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <h4 className="font-display truncate font-black">{p.name}</h4>
                  <p className="text-sm font-bold text-[var(--dim)]">
                    {catLabel(p.category)} • قطاعي: {p.retailPrice != null ? fmt(p.retailPrice) : "غير محدد"} • جملة: {p.wholesalePrice != null ? fmt(p.wholesalePrice) : "غير محدد"}
                    {p.stockQty != null ? ` • مخزون: ${p.stockQty}` : ""}
                    {p.oldPrice != null ? ` • قبل الخصم: ${fmt(p.oldPrice)}` : ""}{p.stockQty != null && p.stockQty <= 0 ? " • غير متوفر" : ""}{p.isOffer ? " • عرض" : ""}{p.featured ? " • مميز" : ""}{isFallbackImg(p.description) ? " • ⚠ صورة توضيحية تُستبدل" : ""}
                  </p>
                </div>
                <button type="button" onClick={() => edit(p)} aria-label={`تعديل ${p.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fdf0d5] text-[var(--red)]">
                  <Pencil className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => del.mutate(p.id)} aria-label={`حذف ${p.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-[var(--red)]">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="space-y-4">
          {(admin.data?.orders ?? []).length === 0 && <EmptyNote text="لسه مفيش طلبات — أول طلب هيظهر هنا." />}
          {admin.data?.orders.map((o) => (
            <article key={o.id} className="rounded-3xl bg-[var(--surface)] p-5 shadow ring-1 ring-[var(--border)]">
              <div className="flex flex-wrap items-center gap-3">
                <h4 className="font-display text-xl font-black">طلب #{o.id} — {o.customerName}</h4>
                <span className="rounded-full bg-[#fdf0d5] px-3 py-1 text-sm font-black text-[var(--red)]">{o.mode === "wholesale" ? "جملة" : "قطاعي"}</span>
                <span className="text-sm font-bold text-[var(--dim)]">{new Date(o.createdAt).toLocaleString("ar-EG-u-nu-latn")}</span>
                <label className="mr-auto flex items-center gap-2 font-black">
                  الحالة
                  <select value={o.status} aria-label={`حالة الطلب ${o.id}`}
                    onChange={(e) => orderStatus.mutate({ id: o.id, status: e.target.value as "new" | "confirmed" | "delivered" | "cancelled" })}
                    className="rounded-full bg-[var(--bg)] px-3 py-2 font-bold ring-1 ring-[var(--border)]">
                    <option value="new">جديد</option><option value="confirmed">تم التأكيد</option>
                    <option value="delivered">تم التوصيل</option><option value="cancelled">ملغي</option>
                  </select>
                </label>
              </div>
              <p className="mt-2 font-bold text-[var(--dim)]">
                <span dir="ltr">{o.phone}</span>{o.address ? ` • ${o.address}` : ""}{o.notes ? ` • ${o.notes}` : ""}
              </p>
              <ul className="mt-3 space-y-1 font-bold">
                {o.items.map((i, idx) => (
                  <li key={idx}>• {i.productName} × {i.qty}{i.unitPrice != null ? ` — ${fmt(i.unitPrice * i.qty)}` : " — السعر عند التأكيد"}</li>
                ))}
              </ul>
              {o.total != null && <p className="font-display mt-3 text-xl font-black text-[var(--red)]">الإجمالي: {fmt(o.total)}</p>}
              <a href={`${WA.replace("201006116673", o.phone.replace(/\D/g, "").replace(/^0/, "20"))}?text=${encodeURIComponent(`سلام ${o.customerName}، بنأكد طلبك رقم ${o.id} من الخياط أبو هلال للمواد الغذائية`)}`}
                target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#1faa55] px-5 py-2.5 font-black text-white">
                <MessageCircle className="h-4 w-4" /> كلم العميل واتساب
              </a>
            </article>
          ))}
        </div>
      )}

      {tab === "wholesale" && (
        <div className="space-y-4">
          {(admin.data?.wholesale ?? []).length === 0 && <EmptyNote text="لسه مفيش طلبات جملة — طلبات التجار هتظهر هنا." />}
          {admin.data?.wholesale.map((w) => (
            <article key={w.id} className="rounded-3xl bg-[var(--surface)] p-5 shadow ring-1 ring-[var(--border)]">
              <div className="flex flex-wrap items-center gap-3">
                <h4 className="font-display text-xl font-black">{w.businessName}</h4>
                <span className="text-sm font-bold text-[var(--dim)]">{new Date(w.createdAt).toLocaleString("ar-EG-u-nu-latn")}</span>
                <label className="mr-auto flex items-center gap-2 font-black">
                  الحالة
                  <select value={w.status} aria-label={`حالة طلب جملة ${w.businessName}`}
                    onChange={(e) => wholesaleStatus.mutate({ id: w.id, status: e.target.value as "new" | "contacted" | "done" })}
                    className="rounded-full bg-[var(--bg)] px-3 py-2 font-bold ring-1 ring-[var(--border)]">
                    <option value="new">جديد</option><option value="contacted">تم التواصل</option><option value="done">تم الإرسال</option>
                  </select>
                </label>
              </div>
              <p className="mt-2 font-bold text-[var(--dim)]">
                {w.contactName && `${w.contactName} • `}<span dir="ltr">{w.phone}</span>
                {w.area ? ` • ${w.area}` : ""}{w.productsInterest ? ` • مهتم بـ: ${w.productsInterest}` : ""}
                {w.notes ? ` • ${w.notes}` : ""}
              </p>
            </article>
          ))}
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-4">
          {(admin.data?.messages ?? []).length === 0 && <EmptyNote text="لسه مفيش رسائل تواصل." />}
          {admin.data?.messages.map((m) => (
            <article key={m.id} className="rounded-3xl bg-[var(--surface)] p-5 shadow ring-1 ring-[var(--border)]">
              <h4 className="font-display text-lg font-black">{m.name}
                <span className="mr-3 text-sm font-bold text-[var(--dim)]">{new Date(m.createdAt).toLocaleString("ar-EG-u-nu-latn")}{m.phone ? ` • ${m.phone}` : ""}</span>
              </h4>
              <p className="mt-2 font-medium leading-relaxed">{m.message}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

function EmptyNote({ text }: { text: string }) {
  return (
    <div className="rounded-3xl bg-[var(--surface)] p-10 text-center shadow ring-1 ring-[var(--border)]">
      <Package className="mx-auto h-10 w-10 text-[var(--gold)]" />
      <p className="mt-3 font-display text-lg font-black">{text}</p>
    </div>
  );
}

/* ---------------- Social ---------------- */
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "فيسبوك الخياط أبو هلال للمواد الغذائية", href: FB_URL, Icon: Facebook },
  { label: "إنستجرام الخياط أبو هلال للمواد الغذائية", href: IG_URL, Icon: Instagram },
  { label: "تيك توك الخياط أبو هلال للمواد الغذائية", href: TIKTOK_URL, Icon: TikTokIcon },
  { label: "يوتيوب الخياط أبو هلال للمواد الغذائية", href: YT_URL, Icon: Youtube },
  { label: "واتساب الخياط أبو هلال للمواد الغذائية", href: WA, Icon: MessageCircle },
];

function SocialLinks({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="صفحاتنا الرسمية على السوشيال ميديا">
      {SOCIALS.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
          className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition hover:scale-110 ${dark ? "bg-white/10 text-[#ffe9b8] ring-1 ring-[#e8c766]/40 hover:bg-[var(--gold)] hover:text-[#4a050a]" : "bg-[var(--red)] text-white hover:bg-[var(--red-bright)]"}`}>
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

/* ---------------- Footer ---------------- */
function Footer({ go, onCategory }: { go: (v: View) => void; onCategory: (k: string) => void }) {
  const col = (title: string, children: ReactNode) => (
    <div>
      <h3 className="font-display text-lg font-black text-[var(--gold-light)]">{title}</h3>
      <div className="mt-3 flex flex-col items-start gap-2 font-bold text-white/85">{children}</div>
    </div>
  );
  const linkCls = "py-1 transition hover:text-[var(--gold-light)]";
  return (
    <footer className="relative overflow-hidden bg-[#2b0608] pb-safe text-white">
      <div className="pattern-band h-5 opacity-70" />
      <div className="mx-auto grid max-w-[92rem] gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="شعار الخياط أبو هلال للمواد الغذائية" className="h-16 w-16 rounded-full object-cover ring-2 ring-[var(--gold)]" />
            <p className="font-display text-xl font-black leading-snug">الخياط أبو هلال للمواد الغذائية<span className="block text-sm font-bold text-[var(--gold-light)]">بنكسر الأسعار في المنيا</span></p>
          </div>
          <p className="mt-4 font-medium leading-relaxed text-white/80">
            مؤنة الشهر الأساسية بأعلى جودة تشرفك وسعر يوفر جيبك. بنكسر الأسعار في المنيا — جملة وقطاعي.
          </p>
          <div className="mt-5"><SocialLinks dark /></div>
        </div>
        {col("التصنيفات", <span className="grid grid-cols-2 gap-x-4">{CATEGORIES.slice(1).map((c) => (
          <button key={c.key} type="button" onClick={() => onCategory(c.key)} className={`${linkCls} text-right`}>{c.label}</button>
        ))}</span>)}
        {col("الموقع", <>
          <button type="button" onClick={() => go("products")} className={linkCls}>كل المنتجات</button>
          <button type="button" onClick={() => go("wholesale")} className={linkCls}>طلبات الجملة</button>
          <button type="button" onClick={() => go("cart")} className={linkCls}>سلة الطلب</button>
          <button type="button" onClick={() => go("about")} className={linkCls}>من نحن وتواصل</button>
        </>)}
        {col("تواصل معنا", <>
          <span className="flex items-start gap-2 py-1"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold)]" /> {ADDRESS}</span>
          <a href={WA} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-2`}>
            <MessageCircle className="h-5 w-5 text-[#1faa55]" /> واتساب <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <span className="flex items-start gap-2 py-1"><User className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gold)]" /> الإدارة: عبدالرحمن محمد — مساعد الإدارة: يوسف إسماعيل</span>
          <a href={PHONE2_TEL} aria-label={`اتصل بالإدارة على ${PHONE2_DISPLAY}`} className={`${linkCls} flex items-center gap-2`}>
            <Phone className="h-5 w-5 text-[var(--gold)]" /> للتواصل والطلبات <span dir="ltr">{PHONE2_DISPLAY}</span>
          </a>
          <a href={IG_URL} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-2`}>
            <Instagram className="h-5 w-5 text-[var(--gold)]" /> elkya_t
          </a>
          <a href={FB_URL} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-2`}>
            <Facebook className="h-5 w-5 text-[var(--gold)]" /> صفحتنا على فيسبوك
          </a>
          <a href={TIKTOK_URL} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-2`}>
            <TikTokIcon className="h-5 w-5 text-[var(--gold)]" /> تيك توك
          </a>
          <a href={YT_URL} target="_blank" rel="noreferrer" className={`${linkCls} flex items-center gap-2`}>
            <Youtube className="h-5 w-5 text-[var(--gold)]" /> يوتيوب
          </a>
          <span className="flex items-center gap-2 py-1"><Clock className="h-5 w-5 text-[var(--gold)]" /> مفتوح دائمًا — يوجد توصيل</span>
        </>)}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 border-t border-white/10 px-4 py-5 text-center font-bold text-white/70">
        <span>الخياط أبو هلال للمواد الغذائية — جودة تثق فيها.. وسعر يرضيك</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="ارجع لأعلى الصفحة"
          className="btn-gold flex items-center gap-1.5 rounded-full px-5 py-2 font-black">
          <ArrowUp className="h-4 w-4" /> لأعلى
        </button>
      </div>
    </footer>
  );
}
