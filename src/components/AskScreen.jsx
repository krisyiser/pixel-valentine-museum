import React, { useState } from 'react';
import PixelButton from './PixelButton';

export default function AskScreen({ onYes }) {
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [attempts, setAttempts] = useState(0);

    const moveNoButton = () => {
        // Move randomly within a small range to avoid going off screen too easily
        // or just swap nicely.
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 200;
        setNoBtnPosition({ x, y });
        setAttempts(p => p + 1);
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'linear-gradient(180deg, #1a1c2c 0%, #2d3047 100%)',
            padding: '20px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <h1 style={{
                fontSize: 'clamp(1.5rem, 6vw, 3rem)',
                color: '#ffcc00',
                marginBottom: '60px',
                textShadow: '4px 4px 0 #000'
            }}>
                ¿QUIERES SER MI SAN VALENTÍN?
            </h1>

            <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
                <PixelButton
                    onClick={onYes}
                    style={{
                        backgroundColor: '#4caf50',
                        fontSize: '1.5rem',
                        transform: 'scale(1.2)'
                    }}
                >
                    ¡SÍ! 😍
                </PixelButton>

                <div style={{
                    position: 'relative',
                    transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px)`,
                    transition: 'transform 0.2s ease-out'
                }}>
                    <PixelButton
                        onMouseEnter={moveNoButton}
                        onTouchStart={moveNoButton}
                        onClick={moveNoButton}
                        style={{ backgroundColor: '#f44336' }}
                    >
                        {attempts > 2 ? 'ÑO 😼' : 'NO'}
                    </PixelButton>
                </div>
            </div>

            {attempts > 5 && (
                <p style={{ marginTop: '40px', color: '#ff99cc' }}>
                    ¡Vamos, di que sí! 😽
                </p>
            )}
        </div>
    );
}
