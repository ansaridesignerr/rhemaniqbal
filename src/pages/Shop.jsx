import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import { Grid, Empty, useMeta } from '../components/ui'
export default function Shop() {
  useMeta('Shop')
  const [p,setP] = useSearchParams(), [open,setOpen] = useState(false)
  const get = k => p.get(k)||''
  const set = (k,v) => { const n = new URLSearchParams(p); v?n.set(k,v):n.delete(k); setP(n,{replace:true}) }
  const q = get('q').toLowerCase().split(/\s+/)
  const sort = { low:(a,b)=>a.price-b.price, high:(a,b)=>b.price-a.price, new:(a,b)=>b.createdAt.localeCompare(a.createdAt), name:(a,b)=>a.name.localeCompare(b.name) }[get('sort')] || ((a,b)=>b.featured-a.featured)
  const list = products.filter(x => q.every(w=>[x.name,x.category,...x.keywords].join(' ').toLowerCase().includes(w))
    && (!get('category')||x.category===get('category')) && (!get('min')||x.price>=+get('min')) && (!get('max')||x.price<=+get('max'))
    && (!get('stock')||x.stockQuantity>0) && (!get('featured')||x.featured)).sort(sort)
  const clear = () => setP({})
  return <><h1>Shop</h1><p className="text-gray-500 mb-5">{list.length} product{list.length!==1&&'s'}</p>
    <div className="flex flex-wrap gap-3 mb-5">
      <input className="input !w-auto flex-1" aria-label="Search" placeholder="Search" value={get('q')} onChange={e=>set('q',e.target.value)}/>
      <select className="input !w-auto" aria-label="Sort" value={get('sort')} onChange={e=>set('sort',e.target.value)}><option value="">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="new">Newest</option><option value="name">Product Name: A to Z</option></select>
      <button className="btn2 lg:!hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>Filters</button></div>
    <div className="grid lg:grid-cols-[220px_1fr] gap-6 items-start">
      <aside className={`card space-y-3 ${open?'':'hidden'} lg:block`}>
        <label className="block">Category<select className="input" value={get('category')} onChange={e=>set('category',e.target.value)}><option value="">All</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        {[['min','Minimum price'],['max','Maximum price']].map(([k,t])=><label key={k} className="block">{t}<input className="input" type="number" min="0" value={get(k)} onChange={e=>set(k,e.target.value)}/></label>)}
        {[['stock','In stock only'],['featured','Featured only']].map(([k,t])=><label key={k} className="flex gap-2"><input type="checkbox" checked={!!get(k)} onChange={e=>set(k,e.target.checked?'1':'')}/>{t}</label>)}
        <button className="btn2 w-full" onClick={clear}>Clear filters</button></aside>
      {list.length?<Grid list={list}/>:<Empty title="No products found" text="Try a different search or remove some filters."><button className="btn" onClick={clear}>Clear filters</button></Empty>}
    </div></>
}
