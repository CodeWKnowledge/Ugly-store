
import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'black', color: 'white', padding: '20px', marginTop: '50px', textAlign: 'center' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <div style={{ width: '40%', textAlign: 'left' }}>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#" style={{ color: 'yellow' }}>Home</a></li>
                        <li><a href="#" style={{ color: 'yellow' }}>Shop</a></li>
                        <li><a href="#" style={{ color: 'yellow' }}>About</a></li>
                        <li><a href="#" style={{ color: 'yellow' }}>Terms & Conds</a></li>
                        <li><a href="#" style={{ color: 'yellow' }}>Refund Policy (Strict)</a></li>
                    </ul>
                </div>
                <div style={{ width: '50%', textAlign: 'right' }}>
                    <h4>Contact Us</h4>
                    <p>Email: admin@quickdealmarket.com</p>
                    <p>Phone: +1 555 123 4567</p>
                    <p>Fax: ???</p>
                    <p>Address: 123 Fake St, Nowhere</p>
                </div>
            </div>
            <div style={{ marginTop: '20px', borderTop: '1px solid gray', paddingTop: '10px' }}>
                &copy; 2024 QuickDeal Market. All rights reserved. Design by Intern.
            </div>
        </footer>
    );
};

export default Footer;
