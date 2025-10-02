import { useAtom } from "jotai";
import React from "react";
import { cartAtom } from "../jotai/cartAtoms";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [cart] = useAtom(cartAtom);

  return (
    <nav className="navbar-container d-flex justify-content-between align-items-center px-4 py-3 shadow-sm">
      {/* Brand */}
      <h2 className="navbar-brand mb-0">
        EduZone
      </h2>

      {/* Cart Section */}
      <div className="cart-section position-relative">
        <button className="cart-btn" onClick={() => navigate("/cart")}>
          Cart
        </button>
        {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
      </div>
    </nav>
  );
};

export default Navbar;
