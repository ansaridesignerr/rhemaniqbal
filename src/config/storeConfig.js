export const storeConfig = {
  name: 'Rehmani Electronics',
  description: 'Modern electronics and accessories for everyday life.',
  currency: 'USD',
  email: 'zubair@rhemaniqbal.com',
  phone: '+1 (303)-616-5991',
  phoneLink: '+13036165991',
  address: '1500 N Grant St Ste 7815, Denver, CO 80203, USA',
  country: 'United States',
  announcement: { enabled: true, text: 'Explore the latest electronics and everyday tech essentials.' },
  demoMode: true,
  paymentMethods: { payOnDelivery: false, manualPayment: false, onlinePayment: false }, // onlinePayment needs a backend first
  shipping: { enabled: true, defaultRate: 0 }, // 0 = not configured, shown as "To be confirmed"
  freeShipping: false, // true only if you really offer it
  businessHours: '',
  social: [], // { label: 'Instagram', url: 'https://...' }
}
