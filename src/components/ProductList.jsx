// src/ components/ ProductList.jsx

import ProductCard from "./ProductCard"

function ProductList({ products, addToCart }) {
  return (
    <section className="bg-gradient-to-b from-blue-50 via-white to-purple-50 py-16 px-6">
      <div className="max-w-[1600px] mx-auto">

        <h2 className="text-center text-4xl font-black text-gray-800 mb-12">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductList