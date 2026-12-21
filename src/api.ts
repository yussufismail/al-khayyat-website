const ADMIN=new Set(["adminData","saveProduct","deleteProduct","setOrderStatus","setWholesaleStatus"]);
async function call(action:string,args:any){
 const headers:any={"content-type":"application/json"};
 if(ADMIN.has(action)){let p=sessionStorage.getItem("adminPassword"); if(!p){p=prompt("كلمة سر الإدارة")||""; sessionStorage.setItem("adminPassword",p);} headers["x-admin-password"]=p;}
 const r=await fetch("/api/actions",{method:"POST",headers,body:JSON.stringify({action,args})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){ if(r.status===401) sessionStorage.removeItem("adminPassword"); throw new Error(j.error||"حدث خطأ"); }
 return j;
}
export const api:any=new Proxy({},{get:(_,k:string)=> (args:any)=>call(k,args||{})});
export type ApiResponse<T,A extends string>=any;
