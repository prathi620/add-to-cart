import React, { useState } from "react";

function ProductCard({ img, name, details = "", category, price, onAddToCart }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const toggleReadMore = () => setIsExpanded(!isExpanded);
  const toggleModal = () => setShowModal(!showModal);

  return (
    <>
      <div
        className="inline ml-[10px] cursor-pointer mt-2 mb-2"
        onClick={toggleModal}
      >
        <div className="card rounded-2xl w-full max-w-[320px] h-[300px] flex flex-col border-amber-200 border-[0.5px] bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
          <div className="w-full h-44 flex items-center justify-center bg-gray-100 overflow-hidden rounded-t-2xl">
            <img src={img} alt={name} className="object-contain w-full h-full p-2" />
          </div>

          <div className="flex-1 px-3 py-1 flex flex-col justify-start">
            <h1 className="font-bold text-[13px] text-black mb-[2px]">{name}</h1>
            <p
              className={`text-sm italic text-gray-600 ${
                isExpanded ? "" : "line-clamp-2"
              }`}
            >
              {details || "No description available"}
            </p>

            {details && details.length > 50 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleReadMore();
                }}
                className="text-blue-600 text-xs font-semibold hover:underline self-start mt-[1px]"
              >
                {isExpanded ? "Read Less" : "Read More"}
              </button>
            )}
          </div>

          <div className="px-3 text-xl font-semibold text-gray-600 -mt-[4px]">
            ₹{price.toFixed(2)}
          </div>

          <div className="px-3 pb-[6px] text-xs text-gray-500 font-medium -mt-[2px]">
            {category}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] sm:w-[400px] p-5 relative">
            <button
              onClick={toggleModal}
              className="absolute top-2 right-3 text-gray-500 text-lg font-bold hover:text-black"
            >
              ✕
            </button>

            <div className="w-full h-56 flex items-center justify-center bg-gray-100 overflow-hidden rounded-lg">
              <img src={img} alt={name} className="object-contain w-full h-full" />
            </div>

            <div className="mt-4">
              <h1 className="text-lg font-semibold text-black">{name}</h1>
              <p className="text-gray-600 italic mt-2">
                {details || "No details available"}
              </p>
              <p className="text-sm text-gray-500 mt-2 font-medium">
                Category: <span className="capitalize">{category}</span>
              </p>
              <p className="text-base font-semibold text-amber-700 mt-2">
                Price: ₹{price.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => {
                onAddToCart();
                toggleModal();
              }}
              className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition-colors"
            >
              Add to Cart 
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;
