
import React from 'react';

const Hero = () => {
    return (
        <section className="container bg-clash" style={{ padding: '40px', marginTop: '10px' }}>
            <div className="marquee-container">
                <div className="marquee-content">
                    *** WELCOME TO QUICKDEAL MARKET *** CHEAPEST PRICES *** BAD DESIGN *** BUY NOW ***
                </div>
            </div>
            <h1 style={{ fontSize: '4rem', color: 'blue', textAlign: 'center', textDecoration: 'underline overline', transform: 'rotate(-2deg)' }}>
                <span className="blink-fast" style={{ color: 'red' }}>NEW!!!</span> OFFICIAL SITE!!!!!!
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <p style={{ fontSize: '1.8rem', textAlign: 'center', lineHeight: '1', maxWidth: '90%', fontFamily: 'Comic Sans MS', color: 'purple' }}>
                    WE SELL THE BEST ITEMS FOR YOUR PHONE AND GADGETS. CHEAP PRICES EVERY DAY. DO NOT MISS OUT ON THIS OPPORTUNITY TO BUY THINGS THAT YOU NEED OR MAYBE DONT NEED BUT ARE CHEAP. QUALITY IS GUARANTEED MOSTLY.
                </p>

                <img
                    src="https://loremflickr.com/600/400/technology,mess"
                    alt="Product Bundle"
                    className="pinterest-img"
                    style={{ width: '90%', height: 'auto', border: '10px solid lime', transform: 'rotate(1deg)' }}
                />

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <button className="btn-ugly" onClick={() => alert('BUYING NOW!')} style={{ fontSize: '2rem' }}>BUY NOW !!!</button>
                    <button className="btn-ugly" style={{ transform: 'rotate(2deg)', backgroundColor: 'orange' }} onClick={() => alert('ORDERING!')}>ORDER TODAY</button>
                    <button className="btn-ugly" style={{ fontSize: '0.8rem', width: '200px', alignSelf: 'flex-end' }}>LIMITED OFFER CLICK HERE</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
