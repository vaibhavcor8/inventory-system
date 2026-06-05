import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function App() {
  const [dashboard, setDashboard] = useState({ total_products: 0, total_customers: 0, total_orders: 0, low_stock_count: 0 });
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);

  // Forms States (यहाँ cForm की चाबियाँ बैकएंड स्कीमा के अनुसार बदल दी गई हैं)
  const [pForm, setPForm] = useState({ name: '', sku: '', price: '', quantity: '' });
  const [cForm, setCForm] = useState({ full_name: '', email: '', phone_number: '' });
  const [oForm, setOForm] = useState({ customer_id: '', product_id: '', quantity: '' });

  const [msg, setMsg] = useState({ text: '', isError: false });

  const showMsg = (text, isError = false) => {
    setMsg({ text, isError });
    setTimeout(() => setMsg({ text: '', isError: false }), 4000);
  };

  const fetchData = async () => {
    try {
      const dRes = await fetch(`${API_URL}/dashboard`);
      const dData = await dRes.json();
      setDashboard(dData);

      const pRes = await fetch(`${API_URL}/products`);
      setProducts(await pRes.json());

      const cRes = await fetch(`${API_URL}/customers`);
      setCustomers(await cRes.json());

      const oRes = await fetch(`${API_URL}/orders`);
      setOrders(await oRes.json());
    } catch (err) {
      console.error("Error loading data from API");
    }
  };

  useEffect(() => { fetchData(); }, []);

  // Submit Product
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if(pForm.price <= 0 || pForm.quantity < 0) return showMsg("Invalid Price or Quantity", true);
    
    const res = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pForm)
    });
    if(res.ok) { showMsg("Product Added!"); setPForm({name:'', sku:'', price:'', quantity:''}); fetchData(); }
    else { const e = await res.json(); showMsg(e.detail || "Error", true); }
  };

  // Submit Customer (अब यह सही पेलोड full_name और phone_number भेजेगा)
  const handleCustomerSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cForm)
    });
    if(res.ok) { 
      showMsg("Customer Added!"); 
      setCForm({full_name:'', email:'', phone_number:''}); // फॉर्म रीसेट किया
      fetchData(); 
    }
    else { const e = await res.json(); showMsg(e.detail || "Error", true); }
  };

  // Submit Order
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(oForm)
    });
    if(res.ok) { showMsg("Order Placed Successfully!"); setOForm({customer_id:'', product_id:'', quantity:''}); fetchData(); }
    else { const e = await res.json(); showMsg(e.detail || "Insufficient Stock / Error", true); }
  };

  // Delete Handlers
  const deleteItem = async (path, id) => {
    if(window.confirm("Are you sure?")) {
      await fetch(`${API_URL}/${path}/${id}`, { method: 'DELETE' });
      showMsg("Deleted Successfully");
      fetchData();
    }
  };

  return (
    <div>
      <div className="navbar">Inventory & Order System Dashboard</div>
      <div className="container">
        {msg.text && <div className={`msg ${msg.isError ? 'error' : 'success'}`}>{msg.text}</div>}

        {/* Dashboard Grid */}
        <div className="dashboard-grid">
          <div className="card"><h3>Total Products</h3><p>{dashboard.total_products}</p></div>
          <div className="card"><h3>Total Customers</h3><p>{dashboard.total_customers}</p></div>
          <div className="card"><h3>Total Orders</h3><p>{dashboard.total_orders}</p></div>
          <div className="card alert"><h3>Low Stock Products</h3><p>{dashboard.low_stock_count}</p></div>
        </div>

        {/* Product Section */}
        <div className="section">
          <h2>Product Management</h2>
          <form onSubmit={handleProductSubmit}>
            <input type="text" placeholder="Product Name" value={pForm.name} onChange={e => setPForm({...pForm, name:e.target.value})} required />
            <input type="text" placeholder="SKU Code" value={pForm.sku} onChange={e => setPForm({...pForm, sku:e.target.value})} required />
            <input type="number" placeholder="Price" value={pForm.price} onChange={e => setPForm({...pForm, price:e.target.value})} required />
            <input type="number" placeholder="Stock Qty" value={pForm.quantity} onChange={e => setPForm({...pForm, quantity:e.target.value})} required />
            <button type="submit">Add Product</button>
          </form>
          <table>
            <thead><tr><th>Name</th><th>SKU</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
            <tbody>
              {products.map(p => <tr key={p.id}><td>{p.name}</td><td>{p.sku}</td><td>${p.price}</td><td>{p.quantity}</td><td><button className="delete-btn" onClick={() => deleteItem('products', p.id)}>Delete</button></td></tr>)}
            </tbody>
          </table>
        </div>

        {/* Customer Section */}
        <div className="section">
          <h2>Customer Management</h2>
          <form onSubmit={handleCustomerSubmit}>
            <input type="text" placeholder="Full Name" value={cForm.full_name} onChange={e => setCForm({...cForm, full_name:e.target.value})} required />
            <input type="email" placeholder="Email Address" value={cForm.email} onChange={e => setCForm({...cForm, email:e.target.value})} required />
            <input type="text" placeholder="Phone" value={cForm.phone_number} onChange={e => setCForm({...cForm, phone_number:e.target.value})} required />
            <button type="submit">Add Customer</button>
          </form>
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Action</th></tr></thead>
            <tbody>
              {/* यहाँ c.name और c.phone को बदलकर c.full_name और c.phone_number किया गया है */}
              {customers.map(c => <tr key={c.id}><td>{c.full_name}</td><td>{c.email}</td><td>{c.phone_number}</td><td><button className="delete-btn" onClick={() => deleteItem('customers', c.id)}>Delete</button></td></tr>)}
            </tbody>
          </table>
        </div>

        {/* Order Section */}
        <div className="section">
          <h2>Order Management</h2>
          <form onSubmit={handleOrderSubmit}>
            <select value={oForm.customer_id} onChange={e => setOForm({...oForm, customer_id: e.target.value})} required>
              <option value="">Select Customer</option>
              {/* ड्रॉपडाउन में भी c.full_name इस्तेमाल किया */}
              {customers.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}
            </select>
            <select value={oForm.product_id} onChange={e => setOForm({...oForm, product_id: e.target.value})} required>
              <option value="">Select Product</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} (${p.price})</option>)}
            </select>
            <input type="number" placeholder="Quantity Ordered" value={oForm.quantity} onChange={e => setOForm({...oForm, quantity: e.target.value})} required />
            <button type="submit">Place Order</button>
          </form>
          <table>
            <thead><tr><th>Order ID</th><th>Customer ID</th><th>Product ID</th><th>Qty</th><th>Total Amount</th><th>Action</th></tr></thead>
            <tbody>
              {orders.map(o => <tr key={o.id}><td>#{o.id}</td><td>{o.customer_id}</td><td>{o.product_id}</td><td>{o.quantity}</td><td>${o.total_amount}</td><td><button className="delete-btn" onClick={() => deleteItem('orders', o.id)}>Cancel Order</button></td></tr>)}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}