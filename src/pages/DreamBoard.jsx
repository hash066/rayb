import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const dreams = [
    { id: 1, text: "Visit Japan", color: "#ff9a9e", rotate: -5 },
    { id: 2, text: "Build a House", color: "#fad0c4", rotate: 3 },
    { id: 3, text: "Skydiving", color: "#a18cd1", rotate: -2 },
    { id: 4, text: "Adopt a Corgi", color: "#fbc2eb", rotate: 5 },
    { id: 5, text: "Grow old together", color: "#84fab0", rotate: 0 },
];

const DreamBoard = () => {
    const navigate = useNavigate();

    return (
        <div className="full-screen center" style={{ flexDirection: 'column', background: '#fff0f5' }}>
            <h1 className="magic-text" style={{ fontSize: '3rem', marginBottom: '50px' }}>Our Future</h1>

            <div style={{ position: 'relative', width: '80%', height: '60%', display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>
                {dreams.map((dream) => (
                    <motion.div
                        key={dream.id}
                        drag
                        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
                        whileHover={{ scale: 1.1, zIndex: 10 }}
                        initial={{ rotate: dream.rotate }}
                        style={{
                            width: '200px',
                            height: '150px',
                            background: dream.color,
                            padding: '20px',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.2rem',
                            color: 'white',
                            cursor: 'grab',
                            transform: `rotate(${dream.rotate}deg)` // Static rotation
                        }}
                    >
                        {dream.text}
                    </motion.div>
                ))}
            </div>

            <button
                onClick={() => navigate('/finale')}
                style={{
                    marginTop: '40px',
                    padding: '15px 40px',
                    background: 'black',
                    color: 'white',
                    borderRadius: '30px',
                    fontSize: '1.2rem',
                    cursor: 'pointer'
                }}
            >
                Continue to Finale
            </button>
        </div>
    );
};

export default DreamBoard;
