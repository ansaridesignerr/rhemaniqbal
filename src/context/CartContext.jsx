import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '../data/products'
import { storeConfig as s } from '../config/storeConfig'
const Ctx = createContext()
export const useCart = () => useContext(Ctx)
export const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:s.currency}).format(n)
const clamp = (q,p) => Math.max(1, Math.min(Math.floor(q)||1, p.stockQuantity))
function load() {
  try {
    const seen = new Set()
    return JSON.parse(localStorage.getItem('cart')||'[]').filter(x => {
      const p = products.find(p=>p.id===x?.id)
      if (!p?.stockQuantity || seen.has(x.id)) return false
      return seen.add(x.id)
    }).map(x=>({id:x.id, qty:clamp(x.qty, products.find(p=>p.id===x.id))}))
  } catch { return [] }
}
export function CartProvider({children}) {
  const [cart,setCart] = useState(load), [toast,setToast] = useState('')
  useEffect(()=>{ try { localStorage.setItem('cart',JSON.stringify(cart)) } catch {} },[cart])
  useEffect(()=>{ if(!toast) return; const t=setTimeout(()=>setToast(''),2500); return ()=>clearTimeout(t) },[toast])
  const add = (p,q=1) => { if(!p.stockQuantity) return
    setCart(c => c.some(x=>x.id===p.id) ? c.map(x=>x.id===p.id?{...x,qty:clamp(x.qty+q,p)}:x) : [...c,{id:p.id,qty:clamp(q,p)}])
    setToast(`${p.name} added to cart`) }
  const setQty = (p,q) => setCart(c=>c.map(x=>x.id===p.id?{...x,qty:clamp(q,p)}:x))
  const remove = id => setCart(c=>c.filter(x=>x.id!==id))
  const items = cart.map(x=>({...products.find(p=>p.id===x.id), qty:x.qty}))
  const subtotal = items.reduce((a,i)=>a+Math.round(i.price*100)*i.qty,0)/100
  const known = s.freeShipping || (s.shipping.enabled && s.shipping.defaultRate>0)
  const shipping = !items.length||s.freeShipping ? 0 : known ? s.shipping.defaultRate : 0
  const shippingLabel = s.freeShipping ? 'Free' : known ? `${money(shipping)} (estimate)` : 'To be confirmed'
  return <Ctx.Provider value={{items,add,setQty,remove,clear:()=>setCart([]),subtotal,total:subtotal+shipping,shippingLabel,count:items.reduce((a,i)=>a+i.qty,0)}}>
    {children}
    <div role="status" className="fixed bottom-4 inset-x-4 flex justify-center pointer-events-none z-50">{toast && <span className="bg-gray-900 text-white rounded-lg px-4 py-3 text-sm">{toast}</span>}</div>
  </Ctx.Provider>
}
