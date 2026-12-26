import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart, money } from '../context/CartContext'
import { Img, Qty, Empty, Summary, useMeta } from '../components/ui'
export default function Cart() {
  useMeta('Your cart'); const {items,setQty,remove} = useCart()
  if(!items.length) return <Empty title="Your cart is empty" text="Add a product to get started."><ShoppingCart className="mx-auto mb-4"/><Link className="btn" to="/shop">Continue shopping</Link></Empty>
  return <><h1 className="mb-5">Your cart</h1><div className="grid lg:grid-cols-[1fr_340px] gap-6">
    <ul className="space-y-3">{items.map(i=><li key={i.id} className="card flex gap-4"><div className="w-20 sm:w-28 shrink-0"><Img src={i.image} alt={i.name}/></div>
      <div className="flex-1 min-w-0 space-y-2"><Link to={`/product/${i.slug}`}><h3>{i.name}</h3></Link><p className="text-gray-500">{money(i.price)} each</p><Qty value={i.qty} max={i.stockQuantity} onChange={q=>setQty(i,q)}/>
        <p className="flex justify-between font-bold">{money(i.price*i.qty)}<button className="text-red-600 font-medium" onClick={()=>remove(i.id)}>Remove</button></p></div></li>)}</ul>
    <Summary><Link className="btn w-full" to="/checkout">Proceed to checkout</Link><Link className="btn2 w-full" to="/shop">Continue shopping</Link></Summary></div></>
}
