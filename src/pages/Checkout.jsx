import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart, money } from '../context/CartContext'
import { storeConfig as s } from '../config/storeConfig'
import { paymentOptions, orderMail } from '../services/orderService'
import { Empty, Summary, Contacts, Img, useMeta } from '../components/ui'
const fields = [['name','Full name','name'],['email','Email address','email','email'],['phone','Phone number','tel','tel'],['street','Street address','address-line1'],['unit','Apartment, suite or unit (optional)','address-line2'],['city','City','address-level2'],['state','State / Province','address-level1'],['zip','ZIP / Postal code','postal-code'],['country','Country','country-name']]
export default function Checkout() {
  useMeta('Checkout')
  const cart = useCart(), go = useNavigate(), options = paymentOptions()
  const [f,setF] = useState({country:s.country}), [err,setErr] = useState({}), [payment,setPayment] = useState(options[0])
  if(!cart.items.length) return <Empty title="Nothing to check out" text="Your cart is empty."/>
  const submit = e => { e.preventDefault()
    const er = {}
    fields.forEach(([k,label])=>{ if(k!=='unit'&&!f[k]?.trim()) er[k]=`Enter your ${label.toLowerCase()}.` })
    if(f.email&&!/^\S+@\S+\.\S+$/.test(f.email)) er.email='Enter a valid email address.'
    if(f.phone&&(!/^[+()\d\s.-]+$/.test(f.phone)||f.phone.replace(/\D/g,'').length<7)) er.phone='Enter a valid phone number.'
    if(f.zip&&!(/^(united states|usa|us)$/i.test(f.country?.trim())?/^\d{5}(-\d{4})?$/:/^[A-Za-z0-9 -]{3,10}$/).test(f.zip.trim())) er.zip='Enter a valid postal code.'
    setErr(er); const first = Object.keys(er)[0]
    if(first) return document.getElementById(first).focus()
    const order = { ref:`RE-${Date.now().toString(36).toUpperCase()}`, customer:f, payment, items:cart.items.map(({name,price,qty})=>({name,price,qty})), subtotal:cart.subtotal, total:cart.total, shippingLabel:cart.shippingLabel }
    try { sessionStorage.setItem('order',JSON.stringify(order)) } catch {}
    go('/order-confirmation',{state:order})
    window.location.href = orderMail(order)
  }
  return <><h1 className="mb-5">Checkout</h1><form noValidate onSubmit={submit} className="grid lg:grid-cols-[1fr_380px] gap-6">
    <div className="space-y-4"><h2>Contact and shipping</h2><div className="grid sm:grid-cols-2 gap-4">{fields.map(([k,label,auto,type])=><div key={k}><label htmlFor={k}>{label}{k!=='unit'&&' *'}</label>
      <input id={k} className="input" type={type||'text'} autoComplete={auto} value={f[k]||''} aria-invalid={!!err[k]} aria-describedby={err[k]?`${k}-e`:undefined} onChange={e=>setF({...f,[k]:e.target.value})}/>
      {err[k]&&<p id={`${k}-e`} className="text-red-600 text-sm">{err[k]}</p>}</div>)}</div>
      <fieldset className="card"><legend className="font-semibold">Payment method</legend>{options.map(o=><label key={o} className="flex gap-2"><input type="radio" checked={payment===o} onChange={()=>setPayment(o)}/>{o}</label>)}<p className="text-sm text-gray-500">No payment is taken on this website.</p></fieldset></div>
    <div className="space-y-4"><Summary>{cart.items.map(i=><div key={i.id} className="flex gap-3 text-sm"><div className="w-12"><Img src={i.image} alt=""/></div><span className="flex-1">{i.name}<br/>{i.qty} × {money(i.price)}</span></div>)}
      <p className="text-sm">Payment: {payment}</p><button className="btn w-full">Prepare order email</button><p className="text-sm text-gray-500">Your request is sent only after you press send in your email app.</p></Summary>
      <div className="card text-sm"><h3 className="mb-2">Need help?</h3><Contacts/></div></div></form></>
}
