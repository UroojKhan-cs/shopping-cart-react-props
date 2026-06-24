import { Link } from "react-router-dom"

function CartPage({ cart, increaseQty, decreaseQty, removeFromCart, totalPrice }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-sky-50 to-purple-100 px-4 md:px-8 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-indigo-100 shadow-lg text-indigo-600 font-bold hover:bg-indigo-50 hover:shadow-xl transition"
          >
            ← Back to Shop
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="flex justify-center items-center min-h-[60vh]">
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center w-full max-w-xl">
              <p className="text-6xl mb-4">🛍️</p>
              <h1 className="text-4xl font-black text-gray-800 mb-3">
                Your Cart is Empty
              </h1>
              <p className="text-gray-500">
                Add some products first
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* LEFT SIDE - CART ITEMS */}
            <div className="w-full lg:w-[70%] bg-white rounded-3xl p-8 shadow-xl">
              <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
                Your Cart 🛒
              </h1>

              <div className="space-y-5">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-200"
                  >
                    <div className="flex flex-col items-center text-center gap-5">

                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {item.product.title}
                        </h3>

                        <p className="text-2xl font-black text-blue-600 mt-2">
                          ${item.product.price}
                        </p>

                        <p className="mt-2 text-gray-500">
                          Subtotal:
                          <span className="font-bold text-gray-700 ml-1">
                            ${(item.product.price * item.qty).toFixed(2)}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow border">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="w-10 h-10 rounded-full bg-red-100 text-red-600 text-xl font-bold hover:bg-red-200"
                        >
                          −
                        </button>

                        <span className="w-10 text-center text-xl font-bold">
                          {item.qty}
                        </span>

                        <button
                          onClick={() => increaseQty(item.id)}
                          className="w-10 h-10 rounded-full bg-green-100 text-green-600 text-xl font-bold hover:bg-green-200"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE - SUMMARY */}
            <div className="w-full lg:w-[32%] ml-auto">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 shadow-2xl text-white sticky top-24">
                <div className="text-3xl font-black text-center mb-8 text-white">
                  Cart Summary
                </div>

                <div className="text-center mb-6">
                  <div className="text-lg text-white">Grand Total</div>

                  <div className="text-4xl font-black mt-2">
                    ${totalPrice.toFixed(2)}
                  </div>
                </div>

                <div className="text-center mb-8">
                  <div className="text-sm text-white/90">Total Items</div>
                  <div className="text-3xl font-black">
                    {cart.length}
                  </div>
                </div>

                

                <button className="w-full bg-white text-purple-600 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
                  Proceed to Checkout 💳
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default CartPage