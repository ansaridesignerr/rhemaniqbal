import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart, money } from '../context/CartContext'
import { Img, Qty, Grid, Empty, useMeta } from '../components/ui'
export default function Product() { const {slug} = useParams(); return <Details key={slug} p={products.find(p=>p.slug===slug)}/> }
function Details({p}) {
  useMeta(p?.name||'Product not found', p?.shortDescription)
  const [img,setImg] = useState(p?.image), [qty,setQty] = useState(1), [tab,setTab] = useState('Description'), {add} = useCart(), go = useNavigate()
  if(!p) return <Empty title="Product not found" text="This product may have been removed."/>
  return <div className="space-y-12"><nav className="text-sm text-gray-500"><Link to="/shop">Shop</Link> / {p.name}</nav>
    <div className="grid md:grid-cols-2 gap-8"><div><Img src={img} alt={`Illustration of ${p.name}`}/>
      {p.gallery.length>1&&<div className="flex gap-2 mt-3">{p.gallery.map((g,i)=><button key={g} className="w-20" aria-label={`Show image ${i+1}`} aria-pressed={g===img} onClick={()=>setImg(g)}><Img src={g} alt=""/></button>)}</div>}</div>
      <div className="space-y-4"><p className="text-gray-500">{p.category} · SKU {p.sku}</p><h1>{p.name}</h1>
        <p className="text-2xl font-bold">{money(p.price)} {p.compareAtPrice>p.price&&<s className="text-base text-gray-500">{money(p.compareAtPrice)}</s>}</p>
        <p>{p.shortDescription}</p><p className={p.stockQuantity?'text-green-700':'text-red-600'}>{p.stockQuantity?'In stock':'Out of stock'}</p>
        <Qty value={qty} max={p.stockQuantity} onChange={setQty}/>
        <div className="flex flex-wrap gap-3"><button className="btn" disabled={!p.stockQuantity} onClick={()=>add(p,qty)}>Add to cart</button>
          <button className="btn2" disabled={!p.stockQuantity} onClick={()=>{add(p,qty);go('/checkout')}}>Buy now</button></div></div></div>
    <section><div className="flex flex-wrap gap-2 mb-4">{['Description','Specifications','Shipping'].map(t=><button key={t} className={tab===t?'btn':'btn2'} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</div>
      {tab==='Description'?<p>{p.description}</p>:tab==='Specifications'?<dl>{Object.entries(p.specifications).map(([k,v])=><div key={k} className="flex justify-between gap-4 border-b border-gray-200 py-2 max-w-lg"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>:<p>Shipping cost and timing are confirmed after we review your order request. <Link className="text-blue-600" to="/shipping-returns">Shipping & Returns</Link></p>}</section>
    <section><h2 className="mb-4">Related products</h2><Grid list={[...products.filter(x=>x.id!==p.id&&x.category===p.category),...products.filter(x=>x.category!==p.category&&x.featured&&x.id!==p.id)].slice(0,4)}/></section>
  </div>
}
