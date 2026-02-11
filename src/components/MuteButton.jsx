import React from 'react';

export default function MuteButton({ muted, toggleMute }) {
    const style = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        fontSize: '24px',
        background: 'rgba(0,0,0,0.5)',
        padding: '10px',
        border: '2px solid #fff',
        borderRadius: '4px',
        color: '#fff',
        cursor: 'pointer'
    };

    return (
        <button onClick={toggleMute} style={style} aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? '🔇' : '🔊'}
        </button>
    );
}
