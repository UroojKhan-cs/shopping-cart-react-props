// src/ App.jsx
import { useState, useEffect } from 'react'
import axios from "axios"
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import CartPage from './pages/CartPage'

function App() {
  
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const [cart, setCart] = useState([])

  // Add product to cart (if exists -> increase qty)
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>

          // Ternary Operator
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );

    } 

    else {
      return [...prev, { id: product.id, product, qty: 1 }];
    }
  });
};



const removeFromCart = (id) => {
  setCart((prev) => prev.filter(item => item.id !== id))
}  

const emptyCart = () => setCart([]);


const increaseQty = (id) => {
  setCart((prev) => 
    prev.map((item) => item.id === id
      ? {...item, qty: item.qty + 1} : item
    ))
}

const decreaseQty = (id) => {
  setCart( (prev) => prev.map( (item) => item.id === id
      ? {...item, qty: item.qty - 1} : item)
      .filter( (item) => item.qty > 0)
    )
}



const totalPrice = cart.reduce( (sum, item) => {
  return sum + item.product.price * item.qty
}, 0)




  useEffect( () => {
    const fetchProducts = async () => {
      setLoading(true)

      try {
        const res = await axios.get('https://fakestoreapi.com/products')
        setProducts(res.data) //array of product objects
      }
      catch (error) {
        console.log("Failed to fetch products", error)
      }
      finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' 
            element={
              <Home
                products={products}
                addToCart={addToCart}
              />
            }
          />


          <Route path="/cart" 
            element={
              <CartPage
                cart={cart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
                removeFromCart={removeFromCart}
                totalPrice={totalPrice} 
              />}
          />
        </Routes>
      </BrowserRouter>


      
    </>
  )
}

export default App
