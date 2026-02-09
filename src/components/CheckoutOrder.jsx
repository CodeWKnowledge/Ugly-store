
import React, { useState } from 'react';

const CheckoutOrder = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        alert('ORDER RECEIVED! WE WILL EMAIL YOU MAYBE.');
    };

    if (submitted) {
        return (
            <section className="container" style={{ padding: '50px', textAlign: 'center', backgroundColor: 'lime' }}>
                <h1>THANK YOU FOR PURCHASE</h1>
                <button onClick={() => setSubmitted(false)}>Buy Again?</button>
            </section>
        );
    }

    return (
        <section className="container" style={{ backgroundColor: 'var(--bg-sec-1)', marginTop: '30px', borderTop: '10px solid black' }}>
            <h2 style={{ textAlign: 'center' }}>QUICK CHECKOUT FORM</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px', margin: '0 auto' }}>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <label>Name:</label>
                    <input type="text" required style={{ border: '1px solid blue', padding: '5px', width: '60%' }} />
                </div>

                <div style={{ textAlign: 'right' }}>
                    <label style={{ marginRight: '10px' }}>Email Address (Required)</label>
                    <input type="email" required style={{ border: '2px solid red', padding: '10px' }} />
                </div>

                <div>
                    <label>Credit Card Number:</label><br />
                    <input type="text" placeholder="xxxx-xxxx-xxxx-xxxx" style={{ width: '100%', backgroundColor: '#eee' }} />
                </div>

                <div style={{ display: 'flex', gap: '5px' }}>
                    <label>Address:</label>
                    <textarea rows="4" style={{ flex: 1, fontFamily: 'Comic Sans MS' }}></textarea>
                </div>

                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <input type="checkbox" required />
                    <label>I agree to give you money</label>
                </div>

                <button type="submit" style={{
                    fontSize: '2rem',
                    backgroundColor: 'green',
                    color: 'white',
                    border: '5px ridge gold',
                    padding: '20px',
                    cursor: 'pointer'
                }}>
                    SUBMIT ORDER NOW
                </button>

            </form>
        </section>
    );
};

export default CheckoutOrder;
