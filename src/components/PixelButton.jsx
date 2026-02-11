import React from 'react';

export default function PixelButton({ children, onClick, style, className = '', disabled, ...props }) {
    const baseStyle = {
        fontFamily: 'inherit',
        fontSize: 'clamp(16px, 4vw, 24px)',
        padding: '10px 20px',
        border: '4px solid #fff',
        backgroundColor: '#333',
        color: '#fff',
        boxShadow: '4px 4px 0px 0px #000',
        position: 'relative',
        imageRendering: 'pixelated',
        ...style
    };

    return (
        <button
            onClick={onClick}
            style={baseStyle}
            disabled={disabled}
            className={className}
            {...props}
        >
            {children}
        </button>
    );
}
