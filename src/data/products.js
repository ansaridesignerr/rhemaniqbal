export const categories = ['Headphones & Earbuds','Smart Watches','Chargers & Cables','Mobile Accessories','Computer Accessories','Bluetooth Speakers','Smart Home Devices','Electronic Gadgets']
// name, category index, price, compareAtPrice, stock, description, specs
const rows = [
 ['Wireless Over-Ear Headphones',0,89.99,null,20,'Cushioned over-ear headphones for music and calls.',{Connection:'Bluetooth 5.3',Charging:'USB-C'}],
 ['Wireless Bluetooth Earbuds',0,49.99,null,35,'Compact earbuds with a pocket charging case.',{Connection:'Bluetooth 5.3',Case:'USB-C'}],
 ['Smart Fitness Watch',1,79.99,null,18,'Track activity and see phone notifications.',{Display:'1.4 in color',Charging:'Magnetic'}],
 ['Portable Bluetooth Speaker',5,39.99,null,22,'A small speaker that travels easily.',{Connection:'Bluetooth 5.0',Charging:'USB-C'}],
 ['USB-C Fast Charger',2,24.99,null,50,'Compact wall charger for phones and tablets.',{Output:'30 W',Port:'USB-C'}],
 ['Wireless Charging Pad',2,19.99,null,30,'Slim pad for compatible phones.',{Output:'Up to 15 W',Input:'USB-C'}],
 ['Braided USB-C Cable',2,11.99,null,80,'Durable braided cable for charging and data.',{Length:'6 ft',Ends:'USB-C to USB-C'}],
 ['Compact Power Bank',3,34.99,null,25,'Backup power for your day.',{Capacity:'10,000 mAh',Port:'USB-C'}],
 ['Wireless Computer Mouse',4,22.99,null,40,'Comfortable mouse with a USB receiver.',{Connection:'2.4 GHz',Buttons:'3'}],
 ['Mechanical Keyboard',4,69.99,null,0,'Tactile keys in a space-saving layout.',{Layout:'75%',Connection:'USB-C'}],
 ['Adjustable Laptop Stand',4,29.99,null,27,'Raise your screen to a comfortable height.',{Material:'Aluminum',Fits:'10–16 in'}],
 ['Multi-Port USB Hub',4,32.99,null,33,'Add ports to your laptop.',{Ports:'HDMI, 3 x USB-A, USB-C'}],
 ['Smart LED Light',6,18.99,null,45,'App-controlled color light.',{Network:'2.4 GHz Wi-Fi',Base:'E26'}],
 ['Desktop Charging Station',7,44.99,null,15,'Charge several devices in one tidy spot.',{Ports:'4',Output:'60 W total'}],
 ['Phone Stand',3,12.99,null,60,'Steady, foldable desk stand.',{Material:'Aluminum'}],
]
export const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
export const products = rows.map(([name,c,price,compareAtPrice,stockQuantity,description,specifications],i)=>{
  const slug = slugify(name), image = `/images/products/${slug}.svg`
  return { id:`p${i+1}`, name, slug, category:categories[c], price, compareAtPrice, image, gallery:[image],
    shortDescription:description, description:`${description} This is a demo listing; details will be updated with actual inventory.`,
    specifications, sku:`DEMO-${String(i+1).padStart(3,'0')}`, stockQuantity, stockStatus:stockQuantity?'in_stock':'out_of_stock',
    featured:i<4, bestSeller:i>=4&&i<8, badge:'Demo', keywords:[categories[c],...name.split(' ')], createdAt:`2026-${String(Math.min(i+1,12)).padStart(2,'0')}-01` }
})
