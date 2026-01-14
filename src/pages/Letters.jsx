import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';

const mainLetter = `Happpppiiesstttt 20 my laddduuuu,

Damnn you're twenty now so technically I met you when u were 18, and honestly you're one of the most most comfortable I felt and feel around. The way you listen, comfort, and talk even when you're angry—honestly idek how you do that so much patience and understanding. You don't even know how lucky I feel to have you.

Ik I repeatedly hurt you and I wanna take this to tell you that I'm really sorry for all those times but I promise I'll keep doing better, better for you, for us.

I wish for you to be 📈📈, 10x more successful than me and I really love to be the best so I wanna see you do that. Honestly pls don't ever feel insecure, I love your brain, your body, your eyes, your heart, I love you.

Happpyyyyestttt birthday my cutest. Wish you all the success and happiness in the world.`;

const Letters = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="full-screen center" style={{ flexDirection: 'column', background: '#ffe4e1', color: '#333' }}>
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="closed"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.2, opacity: 0 }}
                        style={{ textAlign: 'center' }}
                    >
                        <h1 style={{ fontFamily: 'var(--font-serif)', color: '#d6336c', marginBottom: '30px' }}>A Letter For You</h1>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsOpen(true)}
                            style={{
                                background: '#d6336c',
                                color: 'white',
                                padding: '30px',
                                borderRadius: '50%',
                                border: 'none',
                                cursor: 'pointer',
                                boxShadow: '0 10px 30px rgba(214, 51, 108, 0.4)'
                            }}
                        >
                            <Heart size={60} fill="white" />
                        </motion.button>
                        <p style={{ marginTop: '20px', color: '#888', fontSize: '1.2rem' }}>Open me ❤️</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="opened"
                        initial={{ y: 50, opacity: 0, rotateX: 90 }}
                        animate={{ y: 0, opacity: 1, rotateX: 0 }}
                        style={{
                            width: '90%',
                            maxWidth: '600px',
                            height: '70vh',
                            background: '#fffcf5', // Paper color
                            padding: '40px',
                            borderRadius: '5px',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                            display: 'flex',
                            flexDirection: 'column',
                            position: 'relative',
                            overflowY: 'auto',
                            fontFamily: 'var(--font-serif)'
                        }}
                    >
                        <div style={{ flex: 1, fontSize: '1.2rem', lineHeight: '1.8', whiteSpace: 'pre-wrap', color: '#2c3e50' }}>
                            {mainLetter}
                        </div>

                        <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px', textAlign: 'center' }}>
                            <button
                                onClick={() => navigate('/favorites')}
                                style={{
                                    background: 'var(--accent-gold)',
                                    color: 'black',
                                    padding: '12px 30px',
                                    borderRadius: '30px',
                                    border: 'none',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    marginTop: '10px'
                                }}
                            >
                                Continue to Favorites <ArrowRight size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Letters;
