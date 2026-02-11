import React, { useState, useRef, useEffect } from 'react';
import { useRafLoop } from '../hooks/useRafLoop';
import Frame from './Frame';
import PhotoModal from './PhotoModal';
import { exhibits } from '../data/exhibits';
import PixelButton from './PixelButton';

const SPACING = 800;
const START_OFFSET = 400;
const CAT_SPEED = 0.3; // Slightly faster for bigger world
const STOP_THRESHOLD = 5;
const BOB_SPEED = 0.015;

export default function MuseumScene({ onFinish }) {
    // State
    const [targetIndex, setTargetIndex] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [visitedCount, setVisitedCount] = useState(0);
    const [promptVisible, setPromptVisible] = useState(false);

    // Ending state
    const [isEnding, setIsEnding] = useState(false);
    const [catOpacity, setCatOpacity] = useState(1);
    const [catScale, setCatScale] = useState(1);
    const [catYOffset, setCatYOffset] = useState(0);

    // Refs
    const worldRef = useRef(null);
    const catRef = useRef(null);

    // Mutable state for loop
    const state = useRef({
        catX: 0,
        walking: true,
        bobTime: 0,
        facingRight: true,
        finishedMuseum: false
    });

    const worldWidth = START_OFFSET + (exhibits.length * SPACING) + 600;
    const doorX = START_OFFSET + (exhibits.length * SPACING) + 300;

    useRafLoop((deltaTime) => {
        if (modalOpen) return;

        const s = state.current;

        // Determine Target X
        let targetX = 0;

        if (targetIndex < exhibits.length) {
            // Warning: exhibits might need slightly different spacing logic if cat is huge
            targetX = START_OFFSET + (targetIndex * SPACING);
        } else {
            // Go into the door center
            targetX = doorX + 50; // Center of 100px door
        }

        const dist = targetX - s.catX;

        if (Math.abs(dist) > STOP_THRESHOLD) {
            // Move
            const dir = Math.sign(dist);
            s.catX += dir * CAT_SPEED * deltaTime;
            s.walking = true;
            s.facingRight = dir > 0;
            s.bobTime += deltaTime;

            if (promptVisible) setPromptVisible(false);
        } else {
            // Stop
            s.walking = false;
            s.bobTime = 0;

            // Logic when stopped
            if (targetIndex < exhibits.length) {
                if (!promptVisible) setPromptVisible(true);
            } else {
                // Reached Door
                if (!s.finishedMuseum) {
                    s.finishedMuseum = true;
                    setIsEnding(true);
                    // Trigger jump animation sequence

                    // Simple jump logic handled via React state for opacity/transform
                    // effectively taking over from RAF for the specific animation
                    handleEndSequence();
                }
            }
        }

        // Camera Logic
        if (worldRef.current && catRef.current) {
            const viewportWidth = window.innerWidth;
            let camX = s.catX - viewportWidth / 2;
            camX = Math.max(0, Math.min(camX, worldWidth - viewportWidth));

            worldRef.current.style.transform = `translate3d(${-camX}px, 0, 0)`;

            // Cat Transform
            // If ending, we modify with state values, else standard walking
            if (!s.finishedMuseum) {
                const bob = s.walking ? Math.sin(s.bobTime * BOB_SPEED) * 5 : 0;
                const scaleX = s.facingRight ? 1 : -1;
                catRef.current.style.transform = `translate3d(${s.catX}px, ${-bob}px, 0) scaleX(${scaleX})`;
            } else {
                // During ending, Render takes over transform via style prop on div, 
                // BUT we need to keep x position synced. 
                // Actually easier to keep updating REF here if we want smoothness, 
                // but mixing React state animation for "jump" is cleaner for "one-off" effects.
                // We will let the useEffect below handle the visual jump.
            }

            // Sprite Swap
            const catImg = catRef.current.querySelector('img');
            if (catImg && !s.finishedMuseum) {
                const src = s.walking ? '/assets/cat/catwalk.png' : '/assets/cat/cat.png';
                if (!catImg.src.endsWith(src)) catImg.src = src;
            }
        }
    });

    const handleEndSequence = () => {
        // 1. Jump Up
        setCatYOffset(-50);
        setCatScale(0.8);

        setTimeout(() => {
            // 2. Fade out and shrink into door
            setCatOpacity(0);
            setCatScale(0.1);
        }, 300);

        setTimeout(() => {
            onFinish();
        }, 1500);
    };

    const handleInteract = () => {
        if (promptVisible && targetIndex < exhibits.length) {
            setModalOpen(true);
        }
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setVisitedCount(prev => prev + 1);
        setTargetIndex(prev => prev + 1);
        setPromptVisible(false);
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#2d3047'
        }}>
            {/* HUD */}
            <div style={{
                position: 'fixed',
                top: 20,
                left: 20,
                color: '#fff',
                zIndex: 100,
                textShadow: '2px 2px 0 #000',
                fontFamily: "'PixelFont', monospace"
            }}>
                MUSEO DE RECUERDOS<br />
                <span style={{ fontSize: '0.8em', color: '#ffcc00' }}>
                    {visitedCount} / {exhibits.length}
                </span>
            </div>

            <div ref={worldRef} style={{
                willChange: 'transform',
                height: '100%',
                width: worldWidth,
                position: 'absolute',
                left: 0,
                top: 0
            }}>
                {/* Background Walls */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to bottom, #1a1c2c 0%, #2d3047 80%)',
                    zIndex: -1
                }} />

                {/* Wall Texture */}
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    left: 0,
                    width: '100%',
                    height: '60%',
                    backgroundImage: 'repeating-linear-gradient(90deg, transparent 0, transparent 100px, rgba(255,255,255,0.03) 100px, rgba(255,255,255,0.03) 102px)',
                    zIndex: 0
                }} />

                {/* Floor */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    width: '100%',
                    height: '120px',
                    backgroundColor: '#3e2731',
                    borderTop: '6px solid #111',
                    backgroundImage: 'repeating-linear-gradient(45deg, #4a2e38 0, #4a2e38 20px, #3e2731 20px, #3e2731 40px)'
                }}></div>

                {/* Exhibits */}
                {exhibits.map((ex, index) => {
                    const xPos = START_OFFSET + index * SPACING;
                    const isTarget = index === targetIndex;
                    const isVisited = index < targetIndex;

                    return (
                        <div key={ex.id} style={{
                            position: 'absolute',
                            left: xPos,
                            bottom: '150px',
                            transform: 'translateX(-50%)',
                            zIndex: 5
                        }}>
                            {/* Spotlight */}
                            <div style={{
                                position: 'absolute',
                                top: '-300px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                width: '300px',
                                height: '400px',
                                background: 'radial-gradient(ellipse at top, rgba(255,215,0,0.15) 0%, transparent 70%)',
                                pointerEvents: 'none',
                                zIndex: 0
                            }} />

                            {/* Lamp Fixture */}
                            <div style={{
                                position: 'absolute',
                                top: '-300px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                zIndex: 1
                            }}>
                                {/* Wire */}
                                <div style={{
                                    width: '4px',
                                    height: '2000px', // Very long to ensure it reaches top
                                    background: '#1a1a1a',
                                    position: 'absolute',
                                    bottom: '20px'
                                }}></div>

                                {/* Body */}
                                <div style={{
                                    width: '50px',
                                    height: '20px',
                                    background: '#111',
                                    border: '2px solid #000',
                                    borderBottom: '4px solid #ffcc00',
                                    borderRadius: '8px 8px 4px 4px',
                                    boxShadow: '0 4px 15px rgba(255, 204, 0, 0.2)'
                                }}></div>

                                {/* Bulb */}
                                <div style={{
                                    width: '10px',
                                    height: '6px',
                                    background: '#fff',
                                    borderRadius: '0 0 4px 4px',
                                    boxShadow: '0 2px 10px #fff'
                                }}></div>
                            </div>

                            {/* Frame */}
                            <div onClick={() => isTarget && handleInteract()}
                                style={{
                                    cursor: isTarget ? 'pointer' : 'default',
                                    transform: isTarget && promptVisible && !modalOpen ? 'scale(1.05)' : 'scale(1)',
                                    transition: 'transform 0.3s ease'
                                }}>
                                <Frame visited={isVisited} label={ex.title} isActive={isTarget && promptVisible}>
                                    <div style={{
                                        width: '180px',
                                        height: '180px',
                                        backgroundColor: '#000',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        overflow: 'hidden'
                                    }}>
                                        <img src={ex.photoSrc} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="memoria" />
                                    </div>
                                </Frame>
                            </div>

                            {/* Interaction Prompt */}
                            {isTarget && promptVisible && !modalOpen && (
                                <div style={{
                                    position: 'absolute',
                                    top: '-80px',
                                    left: '50%',
                                    transform: 'translateX(-50%)',
                                    animation: 'bounce 1s infinite',
                                    width: 'max-content'
                                }}>
                                    <PixelButton onClick={handleInteract}>👇 TOCA 👇</PixelButton>
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* EXIT DOOR */}
                <div style={{
                    position: 'absolute',
                    left: doorX,
                    bottom: '120px',
                    width: '100px', // width must match target logic
                    height: '180px',
                    backgroundColor: '#000',
                    border: '6px solid #444',
                    boxShadow: '0 0 20px rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1
                }}>
                    <div style={{ color: '#555', fontSize: '0.8rem' }}>SALIDA</div>
                </div>

                {/* CAT */}
                <div ref={catRef} style={{
                    position: 'absolute',
                    left: 0,
                    bottom: '80px', // Adjusted for floor
                    width: '128px',
                    height: '128px',
                    zIndex: 20,
                    willChange: 'transform',
                    // Override transform when ending is active to apply jump effect
                    ...(isEnding ? {
                        transform: `translate3d(${state.current.catX}px, ${catYOffset}px, 0) scale(${catScale})`,
                        opacity: catOpacity,
                        transition: 'transform 0.5s ease-in, opacity 0.5s ease'
                    } : {})
                }}>
                    <img src="/assets/cat/cat.png" style={{
                        width: '100%',
                        height: '100%',
                        imageRendering: 'pixelated'
                    }} alt="cat" />
                </div>

            </div>

            {modalOpen && exhibits[targetIndex] && (
                <PhotoModal
                    exhibit={exhibits[targetIndex]}
                    onClose={handleCloseModal}
                />
            )}

            <style>{`
        @keyframes bounce {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, -10px); }
        }
      `}</style>
        </div>
    );
}
