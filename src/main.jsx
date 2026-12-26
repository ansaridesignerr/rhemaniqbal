import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import { About, Contact, Confirmation, Legal, NotFound } from './pages/Info'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(<BrowserRouter><CartProvider><Routes><Route element={<Layout/>}>
  <Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:slug" element={<Product/>}/>
  <Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/order-confirmation" element={<Confirmation/>}/>
  <Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/>
  {[['privacy-policy','Privacy Policy'],['terms','Terms and Conditions'],['shipping-returns','Shipping and Returns']].map(([p,t])=><Route key={p} path={`/${p}`} element={<Legal key={p} title={t}/>}/>)}
  <Route path="*" element={<NotFound/>}/></Route></Routes></CartProvider></BrowserRouter>)
