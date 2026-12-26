import { Link } from 'react-router-dom'
import { Headphones, Watch, Cable, Smartphone, Mouse, Speaker, Lightbulb, Cpu, PackageCheck, MessageCircle, MousePointerClick, ReceiptText } from 'lucide-react'
import { products, categories } from '../data/products'
import { Grid, Img, useMeta } from '../components/ui'
const icons = [Headphones,Watch,Cable,Smartphone,Mouse,Speaker,Lightbulb,Cpu]
const why = [[PackageCheck,'Selected products','A focused range of everyday tech.'],[MessageCircle,'Customer support','Reach us by email or phone.'],[MousePointerClick,'Simple shopping','Order as a guest, no account.'],[ReceiptText,'Clear order details','Review items and totals before sending.']]
export default function Home() {
  useMeta('Electronics & smart accessories')
  return <div className="space-y-16">
    <section className="grid md:grid-cols-2 gap-8 items-center bg-[#F5F7FA] rounded-2xl p-6 md:p-12">
      <div><h1 className="!text-4xl lg:!text-6xl leading-tight">Upgrade Your Everyday Tech</h1>
        <p className="my-5 text-gray-600 max-w-md">Discover modern electronics and smart accessories designed to make everyday life easier, smarter, and more connected.</p>
        <div className="flex flex-wrap gap-3"><Link className="btn" to="/shop">Shop Now</Link><a className="btn2" href="#categories">Explore Categories</a></div></div>
      <Img src={products[0].image} alt="Illustration of over-ear headphones" className="max-w-md mx-auto"/>
    </section>
    <section id="categories" className="scroll-mt-24"><h2 className="mb-5">Shop by category</h2><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {categories.map((c,i)=>{const I=icons[i];return <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="card hover:border-blue-600 transition"><I className="text-blue-600 mb-3"/><h3>{c}</h3></Link>})}</div></section>
    <section><h2 className="mb-5">Featured products</h2><Grid list={products.filter(p=>p.featured)}/></section>
    <section className="bg-blue-600 text-white rounded-2xl p-8 md:p-12"><h2>Smarter Technology. Better Everyday Living.</h2><p className="my-3">Find practical devices and accessories for work, travel and home.</p><Link className="btn2 text-gray-900" to="/shop">Browse the shop</Link></section>
    <section><h2 className="mb-5">Popular picks</h2><Grid list={products.filter(p=>p.bestSeller)}/></section>
    <section><h2 className="mb-5">Why shop with us</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{why.map(([I,t,d])=><div key={t}><I className="text-blue-600 mb-2"/><h3>{t}</h3><p className="text-gray-500 text-sm">{d}</p></div>)}</div></section>
    <section className="card text-center"><h2>Newsletter</h2><p className="text-gray-500 my-2">Email signup is not active yet.</p>
      <div className="flex gap-2 max-w-md mx-auto"><input className="input" type="email" aria-label="Email" placeholder="Your email" disabled/><button className="btn" disabled>Subscribe</button></div></section>
  </div>
}
