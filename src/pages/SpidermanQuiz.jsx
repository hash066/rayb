import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock, HelpCircle } from 'lucide-react';

const questions = [
    {
        id: 1,
        question: "In Spider-Man 2 (2004), what is the exact 'Pizza Time' delivery guarantee?",
        answer: "29 minutes",
        hint: "It's not 30..."
    },
    {
        id: 2,
        question: "In the comics, which issue number did Gwen Stacy die in?",
        answer: "121",
        hint: "Amazing Spider-Man #..."
    }
];

const SpidermanQuiz = () => {
    const navigate = useNavigate();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const [completed, setCompleted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const correctAnswer = questions[currentQuestion].answer.toLowerCase();
        const userAnswer = input.toLowerCase().trim();

        if (userAnswer === correctAnswer || (questions[currentQuestion].id === 1 && userAnswer.includes("29"))) {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion(curr => curr + 1);
                setInput('');
                setError('');
            } else {
                setCompleted(true);
            }
        } else {
            setError("Incorrect! Are you really a true fan? 🕷️");
            // Shake effect could be added here
        }
    };

    return (
        <div className="full-screen center" style={{
            background: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url('https://w0.peakpx.com/wallpaper/224/924/HD-wallpaper-spider-man-red-black-logo-spiderman-superhero.jpg') center/cover`,
            flexDirection: 'column',
            color: 'white'
        }}>
            <AnimatePresence mode='wait'>
                {!completed ? (
                    <motion.div
                        key="quiz"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{ maxWidth: '600px', width: '90%', textAlign: 'center' }}
                    >
                        <Lock size={50} color="#ff3333" style={{ marginBottom: '20px' }} />
                        <h1 className="magic-text" style={{ marginBottom: '30px' }}>The Ultimate Fan Challenge</h1>

                        <div style={{ background: 'rgba(25, 25, 25, 0.9)', padding: '30px', borderRadius: '20px', border: '1px solid #333' }}>
                            <p style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#888' }}>Question {currentQuestion + 1} of {questions.length}</p>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '30px' }}>{questions[currentQuestion].question}</h2>

                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type your answer..."
                                    style={{
                                        width: '100%',
                                        padding: '15px',
                                        fontSize: '1.2rem',
                                        background: '#111',
                                        border: '1px solid #444',
                                        color: 'white',
                                        borderRadius: '10px',
                                        marginBottom: '20px'
                                    }}
                                    autoFocus
                                />
                                {error && <p style={{ color: '#ff4444', marginBottom: '15px' }}>{error}</p>}

                                <button type="submit" className="magic-button" style={{ width: '100%' }}>
                                    Submit Answer
                                </button>
                            </form>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ textAlign: 'center' }}
                    >
                        <Unlock size={80} color="#44ff44" style={{ marginBottom: '30px' }} />
                        <h1 className="magic-text" style={{ fontSize: '3rem', marginBottom: '20px' }}>ACCESS GRANTED</h1>
                        <p style={{ fontSize: '1.5rem', marginBottom: '40px' }}>You truly are a Spider-Man expert.</p>

                        <button
                            className="magic-button"
                            onClick={() => navigate('/letters')}
                            style={{ fontSize: '1.5rem', padding: '20px 50px' }}
                        >
                            Open Love Letters
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SpidermanQuiz;
