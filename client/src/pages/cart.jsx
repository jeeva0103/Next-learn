import { useAtom } from "jotai";
import React from "react";
import { cartAtom } from "../jotai/cartAtoms";
import OrderCart from "../components/orderCart";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart] = useAtom(cartAtom);
  const navigate = useNavigate();

  const calculateTotalPrice = () => {
    if (cart.length === 0) return 0;
    return cart.reduce((total, item) => total + parseFloat(item.price), 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is Empty");
    } else {
      navigate("/orders");
    }
  };

  return (
    <div className="cart-page container py-5">
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {/* Cart Items */}
      {cart.length === 0 ? (
        <div className="text-center p-5 border rounded shadow-sm bg-light">
          <h5>Your cart is empty 😢</h5>
          <p>Add some courses to get started!</p>
        </div>
      ) : (
        <div className="cart-items mb-4">
          {cart.map((item, index) => (
            <div
              className="order-card d-flex justify-content-between align-items-center p-3 mb-3 shadow-sm rounded"
              key={index}
            >
              <OrderCart title={item.title} price={item.price} />
            </div>
          ))}
        </div>
      )}

      {/* Total + Checkout */}
      <div className="cart-summary text-center p-4 shadow rounded">
        <h4 className="mb-3">
          Total Price: <span className="text-success">₹ {calculateTotalPrice()}</span>
        </h4>
        <button
          className="btn btn-primary btn-lg rounded-pill px-5"
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
