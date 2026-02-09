
import React from 'react';

const reviews = [
    { id: 1, name: 'John Doe', text: 'Item came in box. Good.', rating: '5/5' },
    { id: 2, name: 'MARY SMITH', text: 'I ordered red but got blue. I like blue.', rating: '10/10' },
    { id: 3, name: 'anon_user_123', text: 'Where is my refund?? Oh wait found it.', rating: '???' },
    { id: 4, name: 'Grandma', text: 'How do I use this website dear?', rating: '4 stars' },
    { id: 5, name: 'CoolGuy', text: 'Cheap acts cheap. Works ok.', rating: '3.5' },
];

const Reviews = () => {
    return (
        <section className="container" style={{ backgroundColor: '#f0f0f0', padding: '20px', marginTop: '20px' }}>
            <h3 style={{ textDecoration: 'line-through' }}>Customer Complaints</h3>
            <h3>REAL CUSTOMER REVIEWS</h3>

            <div style={{
                display: 'flex',
                overflowX: 'scroll',
                gap: '20px',
                padding: '10px',
                border: '1px solid inset'
            }}>
                {reviews.map((r) => (
                    <div key={r.id} style={{
                        minWidth: '200px',
                        backgroundColor: 'white',
                        border: '1px solid black',
                        padding: '10px',
                        fontFamily: 'serif'
                    }}>
                        <h4 style={{ margin: '0', color: 'purple' }}>{r.name}</h4>
                        <p>"{r.text}"</p>
                        <div style={{ fontWeight: 'bold', color: 'orange' }}>Rating: {r.rating}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
