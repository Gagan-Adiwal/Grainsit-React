import React from "react";

const CartPage = ({ cart, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // 🔗 Handle Razorpay checkout
  const handleCheckout = () => {
    window.open("https://rzp.io/rzp/is7WjTZ", "_blank"); // opens in new tab
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-orange-600 mb-6">Your Cart</h1>

        {cart.length === 0 ? (
          <p className="text-gray-700 text-center">Your cart is empty 🛒</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between border-b pb-3">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-orange-600 font-semibold">₹{item.price}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}

            {/* Total */}
            <div className="flex justify-between mt-6 pt-4 border-t">
              <h2 className="text-xl font-bold">Total</h2>
              <p className="text-xl font-bold text-orange-600">₹{total}</p>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="w-full mt-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
