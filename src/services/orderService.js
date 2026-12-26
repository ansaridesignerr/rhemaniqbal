import { storeConfig as s } from '../config/storeConfig'
import { money } from '../context/CartContext'
export const mailto = (subject, body) => `mailto:${s.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
export function orderMail(o) {
  const c = o.customer
  return mailto(`Order request ${o.ref}`, [`Order reference: ${o.ref}`,`Name: ${c.name}`,`Email: ${c.email}`,`Phone: ${c.phone}`,
    `Address: ${[c.street,c.unit,c.city,c.state,c.zip,c.country].filter(Boolean).join(', ')}`,'',
    ...o.items.map(i=>`${i.qty} x ${i.name} @ ${money(i.price)} = ${money(i.price*i.qty)}`),'',
    `Subtotal: ${money(o.subtotal)}`,`Shipping: ${o.shippingLabel}`,`Estimated total: ${money(o.total)}`,`Payment: ${o.payment}`].join('\n'))
}
// Future payments: create sessions and verify prices in a Vercel function (/api), never in the browser.
export function paymentOptions() {
  const m = s.paymentMethods
  const list = [m.payOnDelivery&&'Pay on delivery', m.manualPayment&&'Manual payment (instructions to follow)'].filter(Boolean)
  return list.length ? list : ['To be arranged by email']
}
