import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  const handleAddToCart = (item) => {
    if (!cart.some((cartItem) => cartItem.id === item.id)) {
      setCart([...cart, item]);
    } else {
      alert("Already in cart!");
    }
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search Products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-[70%] focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        <button
          onClick={() => setShowCart(true)}
          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold"
        >
          View Cart 🛒 ({cart.length})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-items-center mt-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              img={item.image}
              name={item.title}
              details={item.description}
              category={item.category}
              price={item.price}
              onAddToCart={() => handleAddToCart(item)}
            />
          ))
        ) : (
          <p className="text-gray-500 italic mt-10">No products found.</p>
        )}
      </div>

      {showCart && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] sm:w-[500px] p-5 relative">
            <button
              onClick={() => setShowCart(false)}
              className="absolute top-2 right-3 text-gray-500 text-lg font-bold hover:text-black"
            >
              ✕
            </button>

            <h1 className="text-xl font-semibold mb-4">🛒 Your Cart</h1>

            {cart.length === 0 ? (
              <p className="text-gray-600 italic">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center border-b pb-2"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 object-contain"
                        />
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-xs text-amber-700 font-semibold">
                            ₹{item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-red-500 text-xs font-semibold hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <div className="text-right font-semibold text-lg text-amber-700">
                  Total: ₹{getTotalPrice()}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
