import React from 'react';
import { useNavigate } from 'react-router-dom';

const Placeholder = ({ title, nextPath }) => {
    const navigate = useNavigate();
    return (
        <div className="full-screen center" style={{ flexDirection: 'column' }}>
            <h1 className="magic-text" style={{ fontSize: '4rem', marginBottom: '20px' }}>{title}</h1>
            <p style={{ color: 'gray' }}>Under Construction</p>
            {nextPath && (
                <button
                    onClick={() => navigate(nextPath)}
                    style={{
                        marginTop: '40px',
                        padding: '10px 30px',
                        background: 'white',
                        color: 'black',
                        borderRadius: '20px'
                    }}
                >
                    Skip to Next
                </button>
            )}
        </div>
    );
};

export default Placeholder;
