import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCart, money } from '../context/CartContext'
import { storeConfig as s } from '../config/storeConfig'
export function useMeta(title, desc = s.description) {
  useEffect(()=>{ document.title = `${title} | ${s.name}`; document.querySelector('meta[name=description]').content = desc },[title,desc])
}
export const Img = ({src,alt,className=''}) => <img src={src} alt={alt} loading="lazy" width="400" height="400" className={`w-full aspect-square object-contain rounded-lg bg-[#F5F7FA] ${className}`} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='/images/fallback.svg'}}/>
export function ProductCard({p}) {
  const {add} = useCart()
  return <article className="card !p-3 flex flex-col gap-2">
    <Link to={`/product/${p.slug}`}><Img src={p.image} alt={`Illustration of ${p.name}`}/></Link>
    <p className="text-xs text-gray-500">{p.badge&&`${p.badge} · `}{p.category}</p>
    <h3 className="text-sm sm:text-base"><Link to={`/product/${p.slug}`}>{p.name}</Link></h3>
    <p className="font-bold mt-auto">{money(p.price)} {p.compareAtPrice>p.price&&<s className="font-normal text-gray-500">{money(p.compareAtPrice)}</s>}</p>
    <p className={`text-xs ${p.stockQuantity?'text-green-700':'text-red-600'}`}>{p.stockQuantity?'In stock':'Out of stock'}</p>
    <button className="btn text-sm !px-2" disabled={!p.stockQuantity} onClick={()=>add(p)}>Add to cart</button>
  </article>
}
export const Grid = ({list}) => <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>
export const Qty = ({value,max,onChange}) => <div className="inline-flex items-center gap-1" role="group" aria-label="Quantity">
  <button className="btn2" aria-label="Decrease quantity" disabled={value<=1} onClick={()=>onChange(value-1)}>−</button><span className="w-10 text-center">{value}</span>
  <button className="btn2" aria-label="Increase quantity" disabled={value>=max} onClick={()=>onChange(value+1)}>+</button></div>
export const Empty = ({title,text,children}) => <div className="card text-center py-14 my-8"><h2>{title}</h2><p className="text-gray-500 my-3">{text}</p>{children||<Link className="btn" to="/shop">Continue shopping</Link>}</div>
export function Summary({children}) {
  const {subtotal,total,shippingLabel} = useCart()
  return <aside className="card h-fit space-y-3 bg-[#F5F7FA]"><h2>Order summary</h2>
    <p className="flex justify-between">Subtotal<span>{money(subtotal)}</span></p><p className="flex justify-between">Shipping<span>{shippingLabel}</span></p>
    <p className="flex justify-between font-bold border-t border-gray-200 pt-3">Estimated total<span>{money(total)}</span></p>
    {shippingLabel==='To be confirmed'&&<p className="text-xs text-gray-500">Total excludes shipping.</p>}{children}</aside>
}
export const Contacts = () => <ul className="space-y-2 break-words">
  <li><a href={`mailto:${s.email}`}>{s.email}</a></li><li><a href={`tel:${s.phoneLink}`}>{s.phone}</a></li>
  <li><a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`}>{s.address}</a></li></ul>
