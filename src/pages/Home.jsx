import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "Fruits", image: "/images/fruits.jpeg" },
  { id: 2, name: "Vegetables", image: "/images/vege.jpeg" },
  { id: 3, name: "Dairy", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/5734b087-3ad9-485f-bbe2-52079cd9e35d.png" },
  { id: 4, name: "Snacks", image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/10dc2590-fa55-4cba-9138-227af9ab7e26.png" },
  { id: 5, name: "Beverages", image: "/images/beverages.jpeg" },
];

const Home = ({ addToCart, cart }) => {
  const products = [
    { id: 1, name: "Fresh Apples", price: 120, image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce" },
    { id: 2, name: "Organic Carrots", price: 80, image: "/images/carrot.jpeg" },
    { id: 3, name: "Milk Bottle", price: 60, image: "/images/milkbottle.jpeg" },
    { id: 4, name: "Snack Chips", price: 50, image: "/images/snackchips.jpg" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="pt-6 md:pt-10 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-black">
              Order Groceries Online <span className="text-orange-600">Grainsit</span>
            </h1>
            <p className="mt-4 text-gray-700">
              Fresh fruits, vegetables, dairy, and daily essentials delivered to
              your doorstep.
            </p>
            {/* ✅ Shop Now button links to login page */}
            <Link
              to="/login"
              className="inline-block mt-6 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700"
            >
              Shop Now
            </Link>
          </div>
          <img
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2022-05/Group-33704.jpg"
            alt="Groceries"
            className="rounded-lg shadow-lg w-full"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mt-12 px-4">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-lg shadow p-4 text-center">
              <img src={cat.image} alt={cat.name} className="h-24 w-24 rounded-full mx-auto mb-3" />
              <h3 className="font-medium">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mt-12 px-4">
        <h2 className="text-2xl font-bold mb-6">Popular Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow p-4">
              <img src={product.image} alt={product.name} className="h-32 w-full object-contain mb-3" />
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-orange-600 font-semibold">₹{product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className={`mt-2 w-full py-2 rounded-lg transition ${
                  cart.find((item) => item.id === product.id)
                    ? "bg-gray-300 text-black cursor-not-allowed"
                    : "bg-orange-600 text-white hover:bg-orange-700"
                }`}
                disabled={!!cart.find((item) => item.id === product.id)}
              >
                {cart.find((item) => item.id === product.id) ? "Added ✅" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
