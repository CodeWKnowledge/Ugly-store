
import React, { useState, useEffect } from 'react';

const Promotions = () => {
    const [timeLeft, setTimeLeft] = useState(3600); // 1 hour

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 3600));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <section className="container" style={{ border: '5px dotted orange', backgroundColor: 'yellow', padding: '5px', marginTop: '20px' }}>
            <h2 style={{ color: 'red', textAlign: 'center', fontSize: '2.5rem', margin: '10px 0', textTransform: 'uppercase' }}>
                !!! FLASH SALE !!!
            </h2>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', color: 'black', fontFamily: 'Courier New' }}>
                TIME LEFT: {formatTime(timeLeft)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ backgroundColor: 'red', color: 'white', padding: '20px', transform: 'rotate(-5deg)' }}>
                    50% OFF EVERYTHING
                </div>
                <div style={{ backgroundColor: 'blue', color: 'yellow', padding: '10px', fontSize: '1.5rem' }}>
                    BUY 1 GET 0 FREE
                </div>
            </div>
            <button className="btn-ugly" style={{ width: '100%', marginTop: '10px', animation: 'blink 0.5s infinite' }}>
                CLICK HERE TO CLAIM DISCOUNT
            </button>
            <style>
                {`
           @keyframes blink {
             0% { opacity: 1; }
             50% { opacity: 0.5; }
             100% { opacity: 1; }
           }
         `}
            </style>
        </section>
    );
};

export default Promotions;
