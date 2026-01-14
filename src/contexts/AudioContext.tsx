import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

interface AudioContextType {
    isBgMusicPlaying: boolean;
    isSuppressed: boolean;
    toggleBgMusic: () => void;
    setSuppressed: (suppressed: boolean) => void;
    bgVolume: number; // 0 to 1, for fading
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isBgMusicPlaying, setIsBgMusicPlaying] = useState(false);
    const [isSuppressed, setIsSuppressed] = useState(false);
    const [bgVolume, setBgVolume] = useState(0.5); // Target volume

    // We'll manage volume state here to help consumers know if they should be fading in/out
    // actual Audio element logic for fading will logically reside in AudioController, 
    // but the *state* of volume intent is here.

    const toggleBgMusic = () => {
        setIsBgMusicPlaying(prev => !prev);
    };

    const setSuppressed = (suppressed: boolean) => {
        setIsSuppressed(suppressed);
    };

    return (
        <AudioContext.Provider value={{
            isBgMusicPlaying,
            isSuppressed,
            toggleBgMusic,
            setSuppressed,
            bgVolume
        }}>
            {children}
        </AudioContext.Provider>
    );
};

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (context === undefined) {
        throw new Error('useAudio must be used within an AudioProvider');
    }
    return context;
};
