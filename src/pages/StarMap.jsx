import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const wishes = [
    "1. Be the best version of yourself",
    "2. Never feel insecure",
    "3. Be THAT kid in academics",
    "4. Grow with projects & DSA",
    "5. Workout & play a nice sport (Daddy body check ✅)",
    "6. Get a paid internship",
    "7. Manage your mental health",
    "8. Ignore negativity (I'm your cheerleader)",
    "9. International competitions & travel abroad",
    "10. Pursue hobbies",
    "11. Learn a new skill regularly",
    "12. Organize events in RVCE",
    "13. Network with seniors & pros",
    "14. Direct access to principal",
    "15. Figure out your superpower",
    "16. Maintain popularity (humbly)",
    "17. Ace coding competitions",
    "18. Be confident, even narcissistic!",
    "19. Don't be gay for Suchit 😔",
    "20. Love me ❤️"
];

function FloatingText({ text, position }) {
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <Text
                position={position}
                fontSize={0.4} // Smaller font to fit many
                color="#ffd700"
                anchorX="center"
                anchorY="middle"
                maxWidth={3}
                textAlign="center"
            >
                {text}
            </Text>
        </Float>
    )
}

const StarMap = () => {
    const navigate = useNavigate();

    return (
        <div className="full-screen" style={{ background: '#000' }}>
            <Canvas camera={{ position: [0, 0, 15] }}>
                <ambientLight intensity={0.5} />
                <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
                <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />

                {/* Distribute wishes in a sphere or cylinder */}
                {wishes.map((wish, i) => {
                    const phi = Math.acos(-1 + (2 * i) / wishes.length);
                    const theta = Math.sqrt(wishes.length * Math.PI) * phi;
                    const radius = 6;
                    const x = radius * Math.cos(theta) * Math.sin(phi);
                    const y = radius * Math.sin(theta) * Math.sin(phi);
                    const z = radius * Math.cos(phi);

                    return <FloatingText key={i} text={wish} position={[x, y, z]} />;
                })}
            </Canvas>

            <motion.div
                className="center-overlay"
                style={{ pointerEvents: 'none', top: '10%', flexDirection: 'column' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <h1 className="magic-text" style={{ fontSize: '3rem', textShadow: '0 0 20px blue' }}>Written in the Stars</h1>
                <p style={{ color: '#aaa' }}>Your Future Awaits</p>
            </motion.div>

            <div style={{ position: 'absolute', bottom: '30px', width: '100%', textAlign: 'center' }}>
                <button
                    onClick={() => navigate('/dream')}
                    style={{
                        padding: '12px 30px',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid gold',
                        color: 'gold',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        backdropFilter: 'blur(5px)'
                    }}
                >
                    Next: Dream Board
                </button>
            </div>
        </div>
    );
};

export default StarMap;
