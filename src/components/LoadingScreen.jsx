import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onStart }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    if (onStart) onStart();
                    return 100;
                }
                return prev + 5;
            });
        }, 100);
        return () => clearInterval(interval);
    }, [onStart]);

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#1a1c2c',
            fontFamily: "'PixelFont', monospace"
        }}>
            <h1 style={{ marginBottom: '20px', color: '#ffcc00', textShadow: '4px 4px 0 #000' }}>
                CARGANDO RECUERDOS...
            </h1>
            <div style={{ fontSize: '40px', marginBottom: '20px', animation: 'bounce 0.5s infinite alternate' }}>
                🐱
            </div>

            {/* Progress Bar Container */}
            <div style={{
                width: '300px',
                height: '30px',
                border: '4px solid #fff',
                padding: '2px',
                boxShadow: '4px 4px 0 #000',
                position: 'relative'
            }}>
                {/* Fill */}
                <div style={{
                    width: `${progress}%`,
                    height: '100%',
                    backgroundColor: '#ff99cc',
                    transition: 'width 0.1s linear'
                }} />
            </div>

            <p style={{ marginTop: '10px', color: '#666' }}>{progress}%</p>

            <style>{`
        @keyframes bounce {
          from { transform: translateY(0); }
          to { transform: translateY(-10px); }
        }
      `}</style>
        </div>
    );
}
