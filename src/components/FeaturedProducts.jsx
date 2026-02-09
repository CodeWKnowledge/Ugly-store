
import React from 'react';

const products = [
    { id: 1, name: 'Phone Case Plain', price: '$5.99', img: 'https://loremflickr.com/300/300/phone,case' },
    { id: 2, name: 'USB CABLE LONG', price: '₦3000', img: 'https://loremflickr.com/300/300/cable,tech' },
    { id: 3, name: 'Headphones wired', price: '10.00', img: 'https://loremflickr.com/300/300/headphones' },
    { id: 4, name: 'Screen Protector', price: 'DISCOUNT', img: 'https://loremflickr.com/300/300/glass' },
    { id: 5, name: 'Mystery Box (Small)', price: '$$$', img: 'https://loremflickr.com/300/300/box' },
    { id: 6, name: 'PDF GUIDE: How To Rich', price: 'FREE', img: 'https://loremflickr.com/300/300/money' },
];

const FeaturedProducts = ({ addToCart }) => {
    return (
        <section className="container" style={{ background: 'linear-gradient(to bottom, #ffffcc 0%, #ccffff 100%)', padding: '10px' }}>
            <h2 style={{ fontFamily: 'Comic Sans MS', color: 'blue', textAlign: 'left', textShadow: '1px 1px black' }}>HOT ITEMS FOR SALE (PINTEREST STYLE)</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '15px' }}>
                {products.map((p, index) => (
                    <div key={p.id} style={{
                        border: '5px outset purple',
                        padding: '10px',
                        backgroundColor: index % 2 === 0 ? 'white' : 'pink',
                        height: index === 3 ? '300px' : 'auto', // Random height irregularity
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transform: `rotate(${index % 2 === 0 ? '1deg' : '-1deg'})`
                    }}>
                        <h3 style={{ fontSize: '1.2rem', margin: '0', color: 'darkgreen' }}>{p.name}</h3>
                        <img
                            src={p.img}
                            alt={p.name}
                            className="pinterest-img"
                            style={{ alignSelf: 'center', marginBottom: '5px', width: '100%', maxHeight: '150px', objectFit: 'cover' }}
                        />
                        <div style={{ fontWeight: 'bold', fontSize: '1.5rem', color: 'red' }}>Price: {p.price}</div>
                        <button
                            onClick={addToCart}
                            style={{ backgroundColor: 'green', color: 'white', padding: '5px', borderRadius: '0', border: 'none' }}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '20px', animation: 'blink 1s infinite' }}>
                SCROLL DOWN FOR MORE
            </div>
        </section>
    );
};

export default FeaturedProducts;
