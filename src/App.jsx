import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import AskScreen from './components/AskScreen';
import MuseumScene from './components/MuseumScene';
import FinalScreen from './components/FinalScreen';
import MuteButton from './components/MuteButton';
import { useAudio } from './hooks/useAudio';

export default function App() {
    const [scene, setScene] = useState('LOADING'); // LOADING, ASK, MUSEUM, FINAL
    const { playing, muted, toggleMute, play } = useAudio('/assets/audio/cancion.mp3');

    const handleStart = () => {
        setScene('ASK');
    };

    const handleYes = () => {
        play(); // User interaction allows audio logic to hopefully trigger or be ready
        setScene('MUSEUM');
    };

    const handleMuseumFinish = () => {
        setScene('FINAL');
    };

    // Skip loading simulation for now, just auto transition or click
    // We'll use a simple timeout or click on loading
    React.useEffect(() => {
        if (scene === 'LOADING') {
            // Simulate asset loading
            setTimeout(() => handleStart(), 2000);
        }
    }, [scene]);

    return (
        <>
            <MuteButton muted={muted} toggleMute={toggleMute} />

            <div key={scene} style={{
                animation: 'fadeIn 1s ease-in-out',
                width: '100%',
                height: '100%'
            }}>
                {scene === 'LOADING' && <LoadingScreen onStart={handleStart} />}
                {scene === 'ASK' && <AskScreen onYes={handleYes} />}
                {scene === 'MUSEUM' && <MuseumScene onFinish={handleMuseumFinish} />}
                {scene === 'FINAL' && <FinalScreen />}
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </>
    );
}
