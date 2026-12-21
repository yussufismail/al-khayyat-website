import {Pool} from 'pg';
let pool; export function db(){ if(!process.env.DATABASE_URL) return null; pool??=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_URL.includes('localhost')?false:{rejectUnauthorized:false}}); return pool; }
export async function ensure(){const p=db(); if(!p)return false; await p.query(`CREATE TABLE IF NOT EXISTS products(id SERIAL PRIMARY KEY,name TEXT,category TEXT,unit TEXT,retail_price NUMERIC,wholesale_price NUMERIC,description TEXT,featured BOOLEAN DEFAULT false,is_offer BOOLEAN DEFAULT false,image_key TEXT,stock_qty INT);
CREATE TABLE IF NOT EXISTS orders(id SERIAL PRIMARY KEY,customer_name TEXT,phone TEXT,address TEXT,notes TEXT,mode TEXT,total NUMERIC,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS order_items(id SERIAL PRIMARY KEY,order_id INT REFERENCES orders(id) ON DELETE CASCADE,product_id INT,name TEXT,unit TEXT,price NUMERIC,qty INT);
CREATE TABLE IF NOT EXISTS wholesale_requests(id SERIAL PRIMARY KEY,name TEXT,shop TEXT,phone TEXT,products TEXT,status TEXT DEFAULT 'new',created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS contact_messages(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,message TEXT,created_at TIMESTAMPTZ DEFAULT now());`); return true;}
