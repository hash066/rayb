import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Finale = () => {
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        const duration = 5000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ffd700', '#ff6b6b', '#4ecdc4']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ffd700', '#ff6b6b', '#4ecdc4']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    }, []);

    return (
        <div className="full-screen center" style={{ flexDirection: 'column', background: 'radial-gradient(circle, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)' }}>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 1 }}
                style={{ textAlign: 'center' }}
            >
                <h1 className="magic-text" style={{ fontSize: '5rem' }}>Happy 20th Birthday! ❤️</h1>
                <p style={{ fontSize: '1.5rem', color: '#555', marginTop: '20px' }}>To the moon and back.</p>
            </motion.div>

            <div style={{ marginTop: '100px' }}>
                <button
                    onClick={() => setShowForm(!showForm)}
                    style={{ background: 'rgba(255,255,255,0.5)', border: 'none', padding: '10px', borderRadius: '10px', color: '#555', cursor: 'pointer' }}
                >
                    {showForm ? "Close Settings" : "Customize Experience"}
                </button>
            </div>

            {showForm && (
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    style={{
                        marginTop: '20px',
                        background: 'white',
                        padding: '20px',
                        borderRadius: '20px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        width: '90%',
                        maxWidth: '500px',
                        textAlign: 'left'
                    }}
                >
                    <h3>Final Touches (Creator Mode)</h3>
                    <p style={{ fontSize: '0.9rem', color: '#888', marginBottom: '15px' }}>
                        I need a bit more info to make this perfect for him:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <label>1. What are his favorite colors?</label>
                        <input type="text" placeholder="e.g. Navy Blue & Silver" style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }} />

                        <label>2. Any specific inside joke for the Treasure Hunt?</label>
                        <input type="text" placeholder="e.g. The hidden rubber duck" style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }} />

                        <label>3. Should we add background music?</label>
                        <select style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}>
                            <option>Yes, something romantic</option>
                            <option>Yes, upbeat</option>
                            <option>No, silent</option>
                        </select>
                    </div>

                    <button style={{ marginTop: '20px', width: '100%', padding: '10px', background: 'var(--accent-blue)', color: 'white', borderRadius: '5px' }}>
                        Save Changes
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default Finale;
