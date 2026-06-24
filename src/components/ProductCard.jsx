// src/ components/ ProductCard.jsx

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition p-4 border border-gray-100 hover:-translate-y-2">

      <div className="h-40 bg-gray-50 rounded-2xl flex justify-center items-center">
        <img
          src={product.image}
          className="h-28 object-contain hover:scale-110 transition"
          alt={product.title}
        />
      </div>

      <h3 className="mt-4 font-bold text-gray-800 line-clamp-2 min-h-[50px]">
        {product.title}
      </h3>

      <p className="text-2xl font-black text-blue-600 mt-2">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold hover:scale-105 transition"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard