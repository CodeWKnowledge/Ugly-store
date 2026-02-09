
import React from 'react';

const TrustSection = () => {
    return (
        <section className="container" style={{ backgroundColor: 'var(--bg-sec-2)', padding: '50px 10px' }}>
            <h2 style={{ textAlign: 'right', borderBottom: '3px solid black' }}>WHY BUY FROM US ???</h2>

            <ul style={{ listStyleType: 'square', fontSize: '1.2rem', marginLeft: '20px' }}>
                <li>We deliver <span className="text-red-random">FAST</span> eventually.</li>
                <li style={{ listStyleType: 'circle' }}>Real products not fake.</li>
                <li><b>TRUSTED</b> by people.</li>
                <li style={{ listStyleType: 'disc' }}>Secure payment (internet).</li>
                <li>Cheaper than <a href="#">Amazon</a>?? Maybe.</li>
            </ul>

            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
                <img src="https://placehold.co/100x100?text=TRUST" alt="trust" style={{ borderRadius: '50%' }} />
                <img src="https://placehold.co/120x80?text=SECURE" alt="secure" style={{ border: '3px solid red' }} />
                <img src="https://placehold.co/90x90?text=ABC" alt="abc" />
            </div>

            <p style={{ fontFamily: 'Verdana', fontSize: '0.8rem' }}>
                Our company is registered as a business that does business. We take pride in selling items that are items.
            </p>
        </section>
    );
};

export default TrustSection;
