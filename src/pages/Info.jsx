import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Mail, Phone, MapPin, Info as InfoIcon } from 'lucide-react'
import { storeConfig as s } from '../config/storeConfig'
import { orderMail, mailto } from '../services/orderService'
import { useCart, money } from '../context/CartContext'
import { Empty, Contacts, useMeta } from '../components/ui'
export function Confirmation() {
  useMeta('Your order request'); const {state} = useLocation(), {clear} = useCart()
  let o = state; if(!o) try { o = JSON.parse(sessionStorage.getItem('order')) } catch {}
  if(!o) return <Empty title="No order request" text="Start from your cart to prepare one."/>
  const c = o.customer
  return <div className="max-w-2xl mx-auto space-y-5"><InfoIcon className="text-blue-600" size={40}/><h1>Your order request is ready.</h1>
    <p>Please send the prepared email to submit your order request. Our team can review your order after receiving it.</p>
    <a className="btn" href={orderMail(o)}>Open email again</a><p className="text-sm text-gray-500">No email app? Send these details to {s.email} or call {s.phone}.</p>
    <div className="card space-y-2"><h2>{o.ref}</h2>{o.items.map(i=><p key={i.name} className="flex justify-between gap-3">{i.qty} × {i.name}<span>{money(i.price*i.qty)}</span></p>)}
      <p>Subtotal: {money(o.subtotal)}<br/>Shipping: {o.shippingLabel}<br/><b>Estimated total: {money(o.total)}</b><br/>Payment: {o.payment}</p>
      <p>{c.name}, {c.email}, {c.phone}<br/>{[c.street,c.unit,c.city,c.state,c.zip,c.country].filter(Boolean).join(', ')}</p></div>
    <div className="card"><h3 className="mb-2">Support</h3><Contacts/></div>
    <div className="flex flex-wrap gap-3"><Link className="btn2" to="/shop">Continue shopping</Link><button className="btn2" onClick={clear}>I sent it, clear my cart</button></div></div>
}
export function Contact() {
  useMeta('Contact us'); const [ready,setReady] = useState(false)
  const send = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); window.location.href = mailto(d.subject, `${d.message}\n\n${d.name}\n${d.email}`); setReady(true) }
  const cards = [[Mail,'Email',s.email,`mailto:${s.email}`],[Phone,'Phone',s.phone,`tel:${s.phoneLink}`],[MapPin,'Address',s.address,`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`]]
  return <><h1 className="mb-5">Contact us</h1><div className="grid md:grid-cols-2 gap-6">
    <div className="space-y-3">{cards.map(([I,t,v,h])=><a key={t} href={h} className="card flex gap-3 break-all"><I className="text-blue-600 shrink-0"/><span><b>{t}</b><br/>{v}</span></a>)}{s.businessHours&&<p>Hours: {s.businessHours}</p>}</div>
    <form onSubmit={send} className="card space-y-3">{[['name','Full name'],['email','Email address','email'],['subject','Subject']].map(([n,t,type])=><label key={n} className="block">{t}<input required name={n} type={type||'text'} className="input"/></label>)}
      <label className="block">Message<textarea required name="message" rows="5" className="input"/></label><button className="btn">Send message</button>
      <p role="status" className="text-sm text-gray-500">{ready?'Your email app should open. Press send there to deliver the message.':'This prepares an email in your own email app.'}</p></form></div></>
}
const Page = ({title,children}) => { useMeta(title); return <article className="max-w-2xl space-y-4"><nav className="text-sm text-gray-500"><Link to="/">Home</Link> / {title}</nav><h1>{title}</h1>{children}</article> }
export const About = () => <Page title="About us"><p>{s.name} is an online store focused on electronics and everyday technology.</p>
  <h2>Our mission</h2><p>To make choosing useful tech simple, with clear product information and a straightforward way to order.</p>
  <h2>Why choose us</h2><ul className="list-disc pl-5"><li>A focused range of everyday devices and accessories</li><li>Guest ordering with no account</li><li>Direct contact by email and phone</li></ul>
  <img src="/images/products/desktop-charging-station.svg" alt="Illustration of a charging station" className="w-64 rounded-xl"/><Link className="btn" to="/shop">Visit the shop</Link></Page>
const legal = {
 'Privacy Policy':[['Information you provide','Checkout and contact details are placed in an email that you choose to send.'],['Browser storage','Your cart and latest order request are stored in your browser.'],['Third parties','Fonts load from Google Fonts; map links open Google Maps.']],
 'Terms and Conditions':[['Order requests','Sending a request does not by itself create a confirmed order.'],['Prices and availability','Listed prices and stock are subject to confirmation.']],
 'Shipping and Returns':[['Shipping','Costs, regions and timing are to be confirmed by the business.'],['Returns','Return and refund conditions have not yet been finalized. Contact us before ordering.']] }
export const Legal = ({title}) => <Page title={title}><p className="card bg-amber-50">Draft: the business owner must review and complete this text before relying on it.</p>
  {legal[title].map(([h,t])=><section key={h}><h2>{h}</h2><p>{t}</p></section>)}<h2>Contact</h2><Contacts/></Page>
export const NotFound = () => { useMeta('Page not found'); return <Empty title="404: Page not found" text="The address may be wrong or the page has moved."/> }
