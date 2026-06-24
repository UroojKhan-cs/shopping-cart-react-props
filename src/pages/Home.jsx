// src/ pages/ Home.jsx

import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import ProductList from "../components/ProductList";
import Footer from "../components/Footer";

function Home({products, addToCart}) {
    return (
        <>
            <Header />
            <Hero />

            <ProductList 
                products={products}
                addToCart={addToCart}
            />
            
            <Footer />
        </>
    )
}

export default Home