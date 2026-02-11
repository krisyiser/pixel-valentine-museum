import React, { useEffect, useState } from 'react';

export default function FinalScreen() {
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        // Fade in effect
        const timer = setTimeout(() => setOpacity(1), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f4f4f4',
            color: '#1a1c2c',
            padding: '40px',
            textAlign: 'center',
            transition: 'opacity 2s ease-in',
            opacity: opacity
        }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px', color: '#ff99cc' }}>
                ❤️❤️❤️
            </div>
            <h1 style={{
                fontSize: 'clamp(1.5rem, 5vw, 3rem)',
                lineHeight: '1.4',
                marginBottom: '40px',
                maxWidth: '800px'
            }}>
                TENEMOS UNA CITA ESTE 14 DE FEBRERO<br />NO LO OLVIDES
            </h1>
            <div style={{ fontSize: '3rem' }}>
                🥰
            </div>
        </div>
    );
}
