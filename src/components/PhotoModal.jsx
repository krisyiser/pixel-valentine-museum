import React from 'react';
import PixelButton from './PixelButton';

export default function PhotoModal({ exhibit, onClose }) {
    if (!exhibit) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
            padding: '20px'
        }} onClick={onClose}>
            <div style={{
                backgroundColor: '#2d3047',
                border: '4px solid #fff',
                padding: '20px',
                maxWidth: '90%',
                maxHeight: '90%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 0 0 4px #000, 10px 10px 0 #000',
                overflowY: 'auto' // Handle varying screen heights
            }} onClick={e => e.stopPropagation()}>

                <div style={{ marginBottom: '15px' }}>
                    <img
                        src={exhibit.photoSrc}
                        alt={exhibit.title}
                        style={{
                            maxWidth: '100%',
                            maxHeight: '50vh',
                            border: '4px solid #fff',
                            boxShadow: '4px 4px 0 #000'
                        }}
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentNode.innerText = '[FOTO PENDIENTE]';
                        }}
                    />
                </div>

                <h2 style={{
                    color: '#ffcc00',
                    marginBottom: '10px',
                    textAlign: 'center',
                    textTransform: 'uppercase'
                }}>{exhibit.title}</h2>

                <p style={{
                    fontSize: '1.2rem',
                    lineHeight: '1.5',
                    textAlign: 'center',
                    marginBottom: '20px',
                    whiteSpace: 'pre-wrap'
                }}>
                    {exhibit.message}
                </p>

                <PixelButton onClick={onClose}>CERRAR</PixelButton>
            </div>
        </div>
    );
}
