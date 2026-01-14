import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const memories = [
    { id: 1, src: '/assets/phase1.jpg', caption: "thiss cutee childdd" },
    { id: 2, src: '/assets/phase2.jpg', caption: "Growing up fast..." },
    { id: 3, src: '/assets/phase3.jpg', caption: "So stylish!" },
    { id: 4, src: '/assets/phase4.jpg', caption: "Look at that pose" },
    { id: 5, src: '/assets/phase5.jpg', caption: "My Laddu" },
    { id: 6, src: '/assets/phase6.jpg', caption: "Puberty hit hard..." },
    { id: 7, src: '/assets/phase7.jpg', caption: "...but in a good way! 😉" },
    { id: 8, src: '/assets/phase8.jpg', caption: "Heart Phase ❤️" },
    { id: 9, src: '/assets/phase9.jpg', caption: "Stole my heart" },
    { id: 10, src: '/assets/phase10.jpg', caption: "Forever & Always" },
];

const Memories = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} style={{ height: `${(memories.length + 1) * 200}vh`, background: '#050505' }}>
            <div className="sticky-container" style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', perspective: '1000px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', top: 40, left: 40, zIndex: 100 }}>
                    <h1 className="magic-text" style={{ fontSize: '3rem' }}>my laddu ka phases</h1>
                    <p style={{ color: 'gray', fontSize: '1.2rem' }}>Scroll to travel through time</p>
                </div>

                {memories.map((memory, i) => {
                    return (
                        <Card
                            key={memory.id}
                            data={memory}
                            progress={scrollYProgress}
                            index={i}
                            total={memories.length}
                        />
                    )
                })}

                <motion.div
                    style={{ position: 'absolute', bottom: 50, right: 50, zIndex: 100 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                >
                    <button
                        onClick={() => navigate('/graph')}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            color: 'white'
                        }}
                    >
                        <span style={{ fontSize: '1.2rem' }}>Continue to Things That Kill Me</span>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '50%',
                            padding: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <ArrowRight size={30} />
                        </div>
                    </button>
                </motion.div>
            </div>
        </div>
    );
};

const Card = ({ data, progress, index, total }) => {
    // Adjusted multiplier for pacing
    const distance = 1500;

    // We want mapped Z value for this specific card
    const z = useTransform(progress, [0, 1], [index * -distance, (total - index) * distance]);

    // Opacity logic:
    // Fade in when coming from deep (Z < -500), visible around Z=0, fade out when passed (>500)
    const opacity = useTransform(z, [-distance, -distance / 2, 0, distance / 4, distance / 2], [0, 1, 1, 1, 0]);

    return (
        <motion.div
            style={{
                position: 'absolute',
                width: '350px',
                height: '500px',
                z: z, // Drives translateZ in framer-motion
                opacity: opacity,
                transformStyle: 'preserve-3d',
                borderRadius: '20px',
                background: '#1a1a1a',
                overflow: 'hidden',
                boxShadow: '0 0 50px rgba(0,0,0,0.5)'
            }}
        >
            <img src={data.src} alt="memory" style={{ width: '100%', height: '80%', objectFit: 'cover' }} />
            <div style={{ height: '20%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
                <p style={{ color: '#ffd700', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>{data.caption}</p>
            </div>
        </motion.div>
    )
}

export default Memories;
