import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';

const favorites = [
    { id: 1, text: "Your smile" },
    { id: 2, text: "How you make me laugh" },
    { id: 3, text: "Your kindness" },
    { id: 4, text: "The way you listen" },
    { id: 5, text: "Your ambitious spirit" },
    { id: 6, text: "Our late night talks" },
    { id: 7, text: "Your hugs" },
    { id: 8, text: "Your eyes" },
    { id: 9, text: "How you comfort me" },
    { id: 10, text: "Everything about you" }
];

const Favorites = () => {
    const navigate = useNavigate();

    return (
        <div className="full-screen center" style={{ flexDirection: 'column', background: '#000', color: 'white', padding: '20px' }}>
            <motion.h1
                className="magic-text"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '40px', textAlign: 'center' }}
            >
                10 Things I Love About You
            </motion.h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '15px',
                maxWidth: '600px',
                width: '100%',
                maxHeight: '60vh',
                overflowY: 'auto',
                padding: '10px'
            }}>
                {favorites.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        style={{
                            background: '#1a1a1a',
                            padding: '20px',
                            borderRadius: '15px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '20px',
                            border: '1px solid #333'
                        }}
                    >
                        <div style={{
                            background: 'var(--accent-gold)',
                            color: 'black',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '1.2rem'
                        }}>
                            {item.id}
                        </div>
                        <span style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)' }}>{item.text}</span>
                    </motion.div>
                ))}
            </div>

            <motion.button
                onClick={() => navigate('/finale')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                style={{
                    marginTop: '30px',
                    padding: '15px 40px',
                    fontSize: '1.5rem',
                    background: 'var(--accent-gold)',
                    color: 'black',
                    border: 'none',
                    borderRadius: '50px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)'
                }}
            >
                The Grand Finale <ArrowRight size={24} />
            </motion.button>
        </div>
    );
};

export default Favorites;
