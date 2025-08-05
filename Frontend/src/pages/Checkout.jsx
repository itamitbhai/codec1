import { useCart } from "../context/CartContext";
import { useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const stripePromise = loadStripe("pk_test_YourPublicKeyHere");

export default function Checkout() {
  const { cart } = useCart();

  const handleCheckout = async () => {
    try {
      const stripe = await stripePromise;

      const response = await axios.post("http://localhost:5000/api/stripe/create-checkout-session", {
        cartItems: cart
      });

      const result = await stripe.redirectToCheckout({
        sessionId: response.data.id,
      });

      if (result.error) {
        alert(result.error.message);
      }
    } catch (error) {
      alert("Payment session creation failed");
    }
  };

  useEffect(() => {
    if (cart.length === 0) {
      alert("Cart is empty");
    }
  }, [cart]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <button
        onClick={handleCheckout}
        disabled={cart.length === 0}
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Pay Now
      </button>
    </div>
  );
}
