import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';

const Landing = () => {
    const navigate = useNavigate();
    const [candlesBlown, setCandlesBlown] = useState(false);
    const [timeLeft, setTimeLeft] = useState(30); // 30s countdown
    const [countingDown, setCountingDown] = useState(false);
    const [blowCountdown, setBlowCountdown] = useState(null); // 3, 2, 1

    // 30s Countdown timer (starts immediately or after some trigger? User said "let the timer start from 30s on top reverse counting")
    // Assuming it starts on load.
    useEffect(() => {
        if (timeLeft > 0 && !candlesBlown) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [timeLeft, candlesBlown]);

    // 'R' Key Listener
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key.toLowerCase() === 'r' && !candlesBlown && !blowCountdown) {
                startBlowSequence();
            }
        };
        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [candlesBlown, blowCountdown]);

    const startBlowSequence = () => {
        let count = 3;
        setBlowCountdown(count);
        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                setBlowCountdown(count);
            } else {
                clearInterval(interval);
                setBlowCountdown(null);
                blowCandles();
            }
        }, 1000);
    };

    const blowCandles = () => {
        setCandlesBlown(true);
        triggerCelebration();
    };

    const triggerCelebration = () => {
        const duration = 3000;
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
    };

    return (
        <motion.div
            className="full-screen center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ flexDirection: 'column', background: 'radial-gradient(circle, #2a2a2a 0%, #000000 100%)' }}
        >
            <div style={{ position: 'absolute', top: '20px', fontFamily: 'monospace', fontSize: '2rem', color: '#ff6b6b' }}>
                {!candlesBlown ? `00:${timeLeft < 10 ? `0${timeLeft}` : timeLeft}` : "00:00"}
            </div>

            <div style={{ width: '100%', height: '60vh' }}>
                <Canvas camera={{ position: [0, 2, 5] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <OrbitControls enableZoom={false} />

                    {/* Placeholder Cake Mesh */}
                    <mesh position={[0, -0.5, 0]}>
                        <cylinderGeometry args={[1.5, 1.5, 1, 32]} />
                        <meshStandardMaterial color={candlesBlown ? "#f4c2c2" : "#ff9999"} />
                    </mesh>

                    {/* Candles */}
                    {!candlesBlown && (
                        <group position={[0, 0.5, 0]}>
                            {[...Array(5)].map((_, i) => (
                                <mesh key={i} position={[(i - 2) * 0.5, 0, 0]}>
                                    <cylinderGeometry args={[0.05, 0.05, 0.5]} />
                                    <meshStandardMaterial color="white" />
                                    <mesh position={[0, 0.3, 0]}>
                                        <sphereGeometry args={[0.08]} />
                                        <meshBasicMaterial color="orange" />
                                    </mesh>
                                </mesh>
                            ))}
                        </group>
                    )}

                    <Sparkles count={100} scale={5} size={2} speed={0.4} opacity={0.5} color="#ffd700" />
                </Canvas>
            </div>

            <div style={{ textAlign: 'center', zIndex: 10, position: 'relative' }}>
                {blowCountdown ? (
                    <motion.h1
                        key={blowCountdown}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 1 }}
                        className="magic-text"
                        style={{ fontSize: '5rem' }}
                    >
                        {blowCountdown}
                    </motion.h1>
                ) : !candlesBlown ? (
                    <div>
                        <h2 className="magic-text float" style={{ maxWidth: '800px', margin: '0 auto 20px' }}>
                            i wanna be the not only the first but the last person to wish you
                        </h2>
                        <p style={{ color: 'gray' }}>Press 'R' to make a wish...</p>
                    </div>
                ) : (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
                    >
                        <h1 className="magic-text" style={{ marginBottom: '20px' }}>Happy Birthday my Ladduuu</h1>
                        <button
                            onClick={() => navigate('/memories')}
                            style={{
                                padding: '15px 40px',
                                fontSize: '1.5rem',
                                background: 'var(--accent-gold)',
                                color: 'black',
                                border: 'none',
                                borderRadius: '50px',
                                fontWeight: 'bold',
                                boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)',
                                cursor: 'pointer'
                            }}
                        >
                            Continue
                        </button>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Landing;
