
import React, { useState } from 'react';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import TrustSection from './components/TrustSection';
import Promotions from './components/Promotions';
import Reviews from './components/Reviews';
import CheckoutOrder from './components/CheckoutOrder';
import Footer from './components/Footer';
import './index.css';

function App() {
    const [cartCount, setCartCount] = useState(0);

    const addToCart = () => {
        setCartCount(prev => prev + 1);
        alert("ITEM ADDED TO CART. DO NOT FORGET TO BUY.");
    };

    return (
        <div className="App">
            {/* Ugly Sticky Header */}
            <header style={{
                position: 'sticky',
                top: 0,
                backgroundColor: 'blue',
                color: 'white',
                padding: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1000,
                borderBottom: '3px solid yellow'
            }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>QuickDeal Market</div>
                <div style={{ backgroundColor: 'white', color: 'black', padding: '5px 10px', border: '2px solid red' }}>
                    CART: {cartCount} ITEMS
                </div>
            </header>

            <Hero />
            <Promotions />
            <hr style={{ border: '5px solid black', margin: '20px 0' }} />
            <FeaturedProducts addToCart={addToCart} />
            <TrustSection />
            <Reviews />
            <CheckoutOrder />
            <Footer />
        </div>
    );
}

export default App;
