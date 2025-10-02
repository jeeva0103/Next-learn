import { useAtom } from 'jotai';
import React, { useState } from 'react';
import { cartAtom } from '../jotai/cartAtoms';

const Orders = () => {
  const [isShowForm, setIsShowForm] = useState(true);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [cart] = useAtom(cartAtom);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const courseIds = cart.map(c => c.id);
      const payload = { ...formData, courses: courseIds };

      const res = await fetch('http://localhost:3000/saveOrders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error('Server error:', txt);
        setIsShowForm(false);
        setIsOrderPlaced(false);
        throw new Error('Bad response: ' + res.status);
      }

      const data = await res.json();
      console.log('Response JSON:', data);
      setIsShowForm(false);
      setIsOrderPlaced(true);
    } catch (err) {
      console.error('fetch error:', err);
    }
  };

  if (isShowForm) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "15px" }}>
          <h2 className="text-center mb-4 text-primary">Complete Your Order</h2>
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                className="form-control rounded-pill"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control rounded-pill"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone</label>
              <input
                type="tel"
                className="form-control rounded-pill"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 rounded-pill mt-2">
              Place Order
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container text-center mt-5">
      {isOrderPlaced ? (
        <div className="alert alert-success shadow-sm p-4 rounded">
          <h3 className="fw-bold text-success">✅ Payment Successful!</h3>
          <p className="mb-0">Thank you for enrolling in our courses.</p>
        </div>
      ) : (
        <div className="alert alert-danger shadow-sm p-4 rounded">
          <h3 className="fw-bold text-danger">❌ Invalid User</h3>
          <p className="mb-0">Please try again with valid details.</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
