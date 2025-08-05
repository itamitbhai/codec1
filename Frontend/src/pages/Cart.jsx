import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item._id} className="flex items-center justify-between border p-4 rounded">
              <div>
                <h4 className="font-semibold">{item.name}</h4>
                <p>₹ {item.price} × {item.quantity}</p>
                <input
                  type="number"
                  value={item.quantity}
                  min={1}
                  onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
                  className="border p-1 w-16 mt-1"
                />
              </div>
              <button
                className="text-red-600"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}
          <div className="text-right font-bold text-lg">
            Total: ₹ {total}
          </div>
        <Link to="/checkout" className="inline-block bg-green-600 text-white px-4 py-2 rounded">
         Proceed to Checkout
        </Link>

        </div>
      )}
    </div>
  );
}
