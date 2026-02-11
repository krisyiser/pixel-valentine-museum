import React from 'react';

export default function Frame({ children, visited, label, isActive }) {
    const frameStyle = {
        position: 'relative',
        border: '8px solid #b8860b', // Dark Goldenrod
        borderTopColor: '#ffd700', // Gold highlight
        borderLeftColor: '#ffd700',
        borderBottomColor: '#8b6508', // Darker shadow
        borderRightColor: '#8b6508',
        backgroundColor: '#1a1c2c',
        padding: '10px',
        boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
        width: 'fit-content',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'transform 0.3s ease',
        transform: isActive ? 'scale(1.05)' : 'scale(1)'
    };

    const plateStyle = {
        marginTop: '10px',
        backgroundColor: '#ffd700',
        color: '#3e2731',
        padding: '4px 8px',
        fontSize: '0.8rem',
        border: '2px solid #8b6508',
        boxShadow: '2px 2px 0 rgba(0,0,0,0.3)',
        textAlign: 'center',
        minWidth: '80px'
    };

    const badgeStyle = {
        position: 'absolute',
        top: '-15px',
        right: '-15px',
        fontSize: '24px',
        filter: 'drop-shadow(2px 2px 0px rgba(0,0,0,0.5))'
    };

    return (
        <div style={frameStyle}>
            {children}
            <div style={plateStyle}>{label}</div>
            {visited && <div style={badgeStyle}>❤️</div>}
        </div>
    );
}
