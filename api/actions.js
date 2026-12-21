import { Pool } from 'pg';
import catalog from '../data/products.json' with { type: 'json' };
let pool;
const db=()=>{ if(!process.env.DATABASE_URL) return null; pool??=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false}}); return pool; };
async function ensure(p){
 await p.query(`CREATE TABLE IF NOT EXISTS products(id SERIAL PRIMARY KEY,name TEXT,category TEXT,unit TEXT,retail_price NUMERIC,wholesale_price NUMERIC,description TEXT,featured BOOLEAN DEFAULT false,is_offer BOOLEAN DEFAULT false,image_key TEXT,stock_qty INT,old_price NUMERIC,sort INT DEFAULT 999,created_at TIMESTAMPTZ DEFAULT now());
 CREATE TABLE IF NOT EXISTS orders(id SERIAL PRIMARY KEY,customer_name TEXT,phone TEXT,address TEXT,notes TEXT,mode TEXT,total NUMERIC,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now());
 CREATE TABLE IF NOT EXISTS order_items(id SERIAL PRIMARY KEY,order_id INT REFERENCES orders(id) ON DELETE CASCADE,product_id INT,name TEXT,unit TEXT,price NUMERIC,qty INT);
 CREATE TABLE IF NOT EXISTS wholesale_requests(id SERIAL PRIMARY KEY,name TEXT,shop TEXT,phone TEXT,products TEXT,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now(),business_name TEXT,contact_name TEXT,area TEXT,products_interest TEXT,notes TEXT);
 CREATE TABLE IF NOT EXISTS contact_messages(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,message TEXT,created_at TIMESTAMPTZ DEFAULT now());
 ALTER TABLE products ADD COLUMN IF NOT EXISTS old_price NUMERIC; ALTER TABLE products ADD COLUMN IF NOT EXISTS sort INT DEFAULT 999; ALTER TABLE products ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();
 ALTER TABLE wholesale_requests ADD COLUMN IF NOT EXISTS business_name TEXT; ALTER TABLE wholesale_requests ADD COLUMN IF NOT EXISTS contact_name TEXT; ALTER TABLE wholesale_requests ADD COLUMN IF NOT EXISTS area TEXT; ALTER TABLE wholesale_requests ADD COLUMN IF NOT EXISTS products_interest TEXT; ALTER TABLE wholesale_requests ADD COLUMN IF NOT EXISTS notes TEXT;`);
 const r=await p.query('SELECT count(*)::int c FROM products');
 if(r.rows[0].c===0){
   for(const [i,x] of catalog.entries())
     await p.query('INSERT INTO products(id,name,category,unit,retail_price,wholesale_price,old_price,description,featured,is_offer,image_key,stock_qty,sort) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)',
       [x.id,x.name,x.category,x.unit||'',x.retailPrice,x.wholesalePrice,x.oldPrice??null,x.description,!!x.featured,!!x.isOffer,x.imageKey,x.stockQty??null,i]);
   await p.query("SELECT setval('products_id_seq',(SELECT max(id) FROM products))");
 }
}
const prod=x=>({id:x.id,name:x.name,category:x.category,unit:x.unit||'',description:x.description||'',imageKey:x.image_key,retailPrice:x.retail_price==null?null:Number(x.retail_price),wholesalePrice:x.wholesale_price==null?null:Number(x.wholesale_price),oldPrice:x.old_price==null?null:Number(x.old_price),salesCount:Number(x.sales_count||0),createdAt:(x.created_at||new Date()).toISOString?.()||String(x.created_at),stockQty:x.stock_qty,featured:!!x.featured,isOffer:!!x.is_offer});
const fallback=()=>catalog.map((x,i)=>({...x,oldPrice:x.oldPrice??null,salesCount:0,createdAt:new Date().toISOString(),stockQty:x.stockQty??null}));
export default async function handler(req,res){
 if(req.method!=='POST') return res.status(405).json({error:'method'});
 const {action,args={}}=req.body||{};
 const admin=['adminData','saveProduct','deleteProduct','setOrderStatus','setWholesaleStatus'].includes(action);
 if(admin && (!process.env.ADMIN_PASSWORD || req.headers['x-admin-password']!==process.env.ADMIN_PASSWORD))
   return res.status(401).json({error:'لوحة التحكم متاحة لصاحب المحل فقط.'});
 const p=db();
 try{
  if(action==='getCatalog'){
    if(!p) return res.json({products:fallback()});
    await ensure(p);
    const r=await p.query(`SELECT pr.*,COALESCE(sum(oi.qty),0) sales_count FROM products pr LEFT JOIN order_items oi ON oi.product_id=pr.id GROUP BY pr.id ORDER BY pr.sort,pr.id`);
    return res.json({products:r.rows.length?r.rows.map(prod):fallback()});
  }
  if(!p) return res.status(503).json({error:'قاعدة البيانات غير مهيأة'});
  await ensure(p);
  if(action==='placeOrder'){
    const ids=args.items.map(x=>x.productId);
    const r=await p.query('SELECT * FROM products WHERE id=ANY($1)',[ids]);
    const by=new Map(r.rows.map(x=>[x.id,x]));
    const lines=args.items.flatMap(it=>{const x=by.get(it.productId); if(!x)return[]; const unitPrice=args.mode==='wholesale'?x.wholesale_price:x.retail_price; return [{productId:x.id,productName:x.name,unit:x.unit||'',qty:it.qty,unitPrice:unitPrice==null?null:Number(unitPrice)}];});
    if(!lines.length) throw new Error('السلة فاضية أو المنتجات غير متاحة.');
    const total=lines.every(l=>l.unitPrice!=null)?lines.reduce((s,l)=>s+l.unitPrice*l.qty,0):null;
    const o=await p.query('INSERT INTO orders(customer_name,phone,address,notes,mode,total) VALUES($1,$2,$3,$4,$5,$6) RETURNING id',[args.customerName,args.phone,args.address||'',args.notes||'',args.mode,total]);
    for(const l of lines) await p.query('INSERT INTO order_items(order_id,product_id,name,unit,price,qty) VALUES($1,$2,$3,$4,$5,$6)',[o.rows[0].id,l.productId,l.productName,l.unit,l.unitPrice,l.qty]);
    return res.json({orderId:o.rows[0].id,total});
  }
  if(action==='submitWholesale'){
    const r=await p.query('INSERT INTO wholesale_requests(business_name,contact_name,phone,area,products_interest,notes,name,shop,products) VALUES($1,$2,$3,$4,$5,$6,$2,$1,$5) RETURNING id',[args.businessName,args.contactName||'',args.phone,args.area||'',args.productsInterest||'',args.notes||'']);
    return res.json({id:r.rows[0].id});
  }
  if(action==='submitContact'){
    const r=await p.query('INSERT INTO contact_messages(name,phone,message) VALUES($1,$2,$3) RETURNING id',[args.name,args.phone||'',args.message]);
    return res.json({id:r.rows[0].id});
  }
  if(action==='adminData'){
    const [o,i,w,m]=await Promise.all([
      p.query('SELECT * FROM orders ORDER BY id DESC LIMIT 100'),
      p.query('SELECT * FROM order_items'),
      p.query('SELECT * FROM wholesale_requests ORDER BY id DESC LIMIT 100'),
      p.query('SELECT * FROM contact_messages ORDER BY id DESC LIMIT 100')]);
    return res.json({
      orders:o.rows.map(x=>({id:x.id,customerName:x.customer_name,phone:x.phone,address:x.address||'',notes:x.notes||'',mode:x.mode,total:x.total==null?null:Number(x.total),status:x.status,createdAt:x.created_at.toISOString(),items:i.rows.filter(y=>y.order_id===x.id).map(y=>({productName:y.name,qty:y.qty,unitPrice:y.price==null?null:Number(y.price)}))})),
      wholesale:w.rows.map(x=>({id:x.id,businessName:x.business_name||x.shop||'',contactName:x.contact_name||x.name||'',phone:x.phone,area:x.area||'',productsInterest:x.products_interest||x.products||'',notes:x.notes||'',status:x.status,createdAt:x.created_at.toISOString()})),
      messages:m.rows.map(x=>({id:x.id,name:x.name,phone:x.phone||'',message:x.message,createdAt:x.created_at.toISOString()}))});
  }
  if(action==='saveProduct'){
    const old=args.oldPrice!=null&&args.retailPrice!=null&&args.oldPrice>args.retailPrice?args.oldPrice:null;
    const v=[args.name,args.category,args.unit||'',args.description||'',args.imageKey,args.retailPrice,args.wholesalePrice,old,args.stockQty,!!args.featured,!!args.isOffer];
    if(args.id==null){
      const r=await p.query('INSERT INTO products(name,category,unit,description,image_key,retail_price,wholesale_price,old_price,stock_qty,featured,is_offer,sort) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,999) RETURNING id',v);
      return res.json({id:r.rows[0].id});
    }
    await p.query('UPDATE products SET name=$1,category=$2,unit=$3,description=$4,image_key=$5,retail_price=$6,wholesale_price=$7,old_price=$8,stock_qty=$9,featured=$10,is_offer=$11 WHERE id=$12',[...v,args.id]);
    return res.json({id:args.id});
  }
  if(action==='deleteProduct'){ await p.query('DELETE FROM products WHERE id=$1',[args.id]); return res.json({ok:true}); }
  if(action==='setOrderStatus'){ await p.query('UPDATE orders SET status=$1 WHERE id=$2',[args.status,args.id]); return res.json({ok:true}); }
  if(action==='setWholesaleStatus'){ await p.query('UPDATE wholesale_requests SET status=$1 WHERE id=$2',[args.status,args.id]); return res.json({ok:true}); }
  if(action==='seedCatalog'||action==='importPriceList') return res.json({ok:true,count:catalog.length,alreadyImported:true});
  return res.status(400).json({error:'unknown action'});
 }catch(e){ console.error(e); return res.status(500).json({error:e.message}); }
}
