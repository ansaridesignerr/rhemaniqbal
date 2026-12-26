import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, Search, Zap } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { storeConfig as s } from '../config/storeConfig'
import { Contacts } from './ui'
const nav = [['/','Home'],['/shop','Shop'],['/about','About'],['/contact','Contact']]
export default function Layout() {
  const [open,setOpen] = useState(false), {pathname} = useLocation(), go = useNavigate(), {count} = useCart()
  useEffect(()=>{ setOpen(false); window.scrollTo(0,0) },[pathname])
  const search = e => { e.preventDefault(); go(`/shop?q=${encodeURIComponent(e.target.q.value.trim())}`); setOpen(false) }
  const links = nav.map(([to,t])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>`py-2 font-medium ${isActive?'text-blue-600':''}`}>{t}</NavLink>)
  const form = <form onSubmit={search} role="search" className="flex gap-2 w-full"><input name="q" className="input" aria-label="Search products" placeholder="Search products"/><button className="btn2" aria-label="Search"><Search size={18}/></button></form>
  const logo = <Link to="/" className="flex items-center gap-2 font-extrabold"><span className="bg-blue-600 text-white rounded-lg p-1.5"><Zap size={18}/></span>{s.name}</Link>
  return <div className="min-h-screen flex flex-col">
    {s.announcement.enabled&&<p className="bg-gray-900 text-white text-center text-sm p-2">{s.announcement.text}</p>}
    <header className="sticky top-0 bg-white border-b border-gray-200 z-40">
      <div className="wrap flex items-center gap-4 h-16">{logo}<nav className="hidden lg:flex gap-6 ml-6">{links}</nav>
        <div className="hidden md:block ml-auto w-72">{form}</div>
        <Link to="/cart" className="relative ml-auto md:ml-0 p-2" aria-label={`Cart, ${count} items`}><ShoppingCart/><span className="absolute -top-0.5 -right-1 bg-blue-600 text-white text-xs rounded-full px-1.5">{count}</span></Link>
        <button className="lg:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu/></button></div>
      {open&&<nav className="lg:hidden wrap flex flex-col pb-4">{links}{form}</nav>}
    </header>
    <main className="wrap py-8 flex-1"><Outlet/></main>
    <footer className="bg-[#F5F7FA] border-t border-gray-200 text-sm">
      <div className="wrap py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>{logo}<p className="mt-3 text-gray-500">{s.description}</p>{s.social.map(x=><a key={x.url} href={x.url} className="mr-3">{x.label}</a>)}</div>
        <div className="flex flex-col gap-2"><h3>Quick links</h3>{nav.map(([to,t])=><Link key={to} to={to}>{t}</Link>)}</div>
        <div className="flex flex-col gap-2"><h3>Customer support</h3><Link to="/shipping-returns">Shipping & Returns</Link><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link><Link to="/contact">Contact support</Link></div>
        <div><h3 className="mb-2">Contact</h3><Contacts/></div>
      </div><p className="wrap py-4 border-t border-gray-200 text-gray-500">© {new Date().getFullYear()} {s.name}{s.demoMode&&'. Demo catalog: products, prices and images are placeholders.'}</p>
    </footer>
  </div>
}
