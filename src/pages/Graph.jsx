import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line, Stars, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const attributes = [
    "Smile", "Eyes", "Brain", "Hands", "Veins", "Body", "Voice", "Hair", "Style",
    "Laugh", "Heart", "Soul", "Patience", "Intelligence", "Kindness", "Smell",
    "Walk", "Lips", "Shoulders", "Energy", "Humor", "Warmth", "Touch",
    "Passion", "Gaze", "Strength", "Vibe", "Charm", "Spirit"
];

const generateNodes = (count) => {
    const nodes = [];
    for (let i = 0; i < count; i++) {
        const phi = Math.acos(-1 + (2 * i) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        const radius = 5;

        nodes.push({
            id: i,
            basePos: new THREE.Vector3(
                radius * Math.cos(theta) * Math.sin(phi),
                radius * Math.sin(theta) * Math.sin(phi),
                radius * Math.cos(phi)
            ),
            label: attributes[i % attributes.length]
        });
    }
    return nodes;
};

const graphNodes = generateNodes(attributes.length);

function AnimatedGraph({ onFinish }) {
    const group = useRef();
    const [visibleCount, setVisibleCount] = useState(0);

    // Animation Timeline
    // 0s - 10s: Sequentially reveal nodes (30 nodes / 10s = 3 nodes/sec)
    // 10s - 13s: Spin Faster and Faster
    // 13s+: Explosion/Finish

    useFrame((state) => {
        const t = state.clock.getElapsedTime();

        if (group.current) {
            // Rotation Logic
            if (t <= 10) {
                // Normal rotation while building
                group.current.rotation.y += 0.005;
            } else if (t > 10 && t <= 13) {
                // Fast Spin Phase
                // Speed increases exponentially or linearly
                const spinSpeed = 0.05 + (t - 10) * 0.5; // Starts slowish, gets very fast
                group.current.rotation.y += spinSpeed;
                group.current.rotation.x += spinSpeed * 0.5;
            }

            // Reveal Logic
            if (t <= 10) {
                const count = Math.floor(t * 3); // 3 nodes per second
                setVisibleCount(Math.min(count, graphNodes.length));
            } else {
                setVisibleCount(graphNodes.length);
            }

            // Explosion Effect
            if (t > 13 && t < 14) {
                const expansion = 1 + (t - 13) * 20;
                group.current.scale.set(expansion, expansion, expansion);
                group.current.visible = Math.random() > 0.5; // Flicker
            } else if (t >= 14) {
                if (onFinish) onFinish();
                group.current.visible = false;
            }
        }
    });

    return (
        <group ref={group}>
            {graphNodes.map((node, i) => (
                i < visibleCount && (
                    <group
                        key={i}
                        position={node.basePos}
                    >
                        <mesh>
                            <sphereGeometry args={[0.2, 16, 16]} />
                            <meshStandardMaterial color={i % 2 === 0 ? "#ff6b6b" : "#ffd700"} emissive="#330000" />
                        </mesh>
                        <Billboard>
                            <Text
                                fontSize={0.5}
                                color="white"
                                anchorX="center"
                                anchorY="middle"
                                outlineWidth={0.02}
                                outlineColor="black"
                            >
                                {node.label}
                            </Text>
                        </Billboard>
                    </group>
                )
            ))}

            <Connections nodes={graphNodes} visibleCount={visibleCount} />
        </group>
    );
}

function Connections({ nodes, visibleCount }) {
    const lines = useMemo(() => {
        const pts = [];
        // Only generate lines for visible nodes connecting to previous visible nodes
        // Let's connect node i to node i-1 to form a chain
        if (visibleCount > 1) {
            for (let i = 1; i < visibleCount; i++) {
                pts.push(nodes[i - 1].basePos);
                pts.push(nodes[i].basePos);
            }
        }
        return pts;
    }, [nodes, visibleCount]);

    return (
        lines.length > 0 ? (
            <Line
                points={lines}
                color="#ff6b6b"
                opacity={0.8}
                transparent
                lineWidth={2}
            />
        ) : null
    )
}

const Graph = () => {
    const navigate = useNavigate();
    const [finished, setFinished] = useState(false);

    // Reset timeline on mount if needed, but Frame loop handles elapsed time naturally from mount.

    return (
        <div className="full-screen" style={{ background: '#000' }}>
            {!finished ? (
                <>
                    <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={2} />
                        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <AnimatedGraph onFinish={() => setFinished(true)} />
                    </Canvas>
                    <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
                        <h2 className="magic-text" style={{ fontSize: '2rem' }}>Things That Kill Me...</h2>
                    </div>
                </>
            ) : (
                <motion.div
                    className="full-screen center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{
                        flexDirection: 'column',
                        background: 'radial-gradient(circle, #800000, #000)',
                        zIndex: 100
                    }}
                >
                    <motion.h1
                        className="magic-text"
                        animate={{
                            scale: [1, 1.2, 1],
                            textShadow: ["0 0 20px red", "0 0 50px red", "0 0 20px red"]
                        }}
                        transition={{ duration: 1, repeat: Infinity }}
                        style={{ fontSize: '5rem', textAlign: 'center', lineHeight: '1.2' }}
                    >
                        I LOVE YOU<br />YOU KILL ME
                    </motion.h1>

                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2 }}
                        onClick={() => navigate('/quiz')}
                        style={{
                            marginTop: '50px',
                            background: 'white',
                            color: 'red',
                            padding: '15px 40px',
                            fontSize: '1.5rem',
                            border: 'none',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            cursor: 'pointer'
                        }}
                    >
                        Continue to The Fan Challenge
                    </motion.button>
                </motion.div>
            )}
        </div>
    );
};

export default Graph;
