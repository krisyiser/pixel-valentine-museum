import { useEffect, useRef, useState } from 'react';

export function useAudio(url) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio(url);
            audioRef.current.loop = true;
            audioRef.current.volume = 0.35;
        }

        // Unlock audio on interaction usually handled outside, 
        // but here we just setup listeners if needed.

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [url]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        if (playing) {
            audio.play().catch((e) => {
                console.warn("Audio play blocked:", e);
            });
        } else {
            audio.pause();
        }
    }, [playing]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = muted;
        }
    }, [muted]);

    const toggleMute = () => setMuted((prev) => !prev);
    const play = () => setPlaying(true);
    const pause = () => setPlaying(false);

    return { playing, muted, toggleMute, play, pause };
}
