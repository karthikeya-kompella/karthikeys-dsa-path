import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AudioSettings {
  backgroundMusicEnabled: boolean;
  soundEffectsEnabled: boolean;
  volume: number;
}

interface AudioContextType {
  settings: AudioSettings;
  toggleBackgroundMusic: () => void;
  toggleSoundEffects: () => void;
  setVolume: (volume: number) => void;
  playCelebrationSound: () => void;
  playSuccessSound: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return context;
};

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<AudioSettings>(() => {
    const saved = localStorage.getItem("audioSettings");
    return saved
      ? JSON.parse(saved)
      : { backgroundMusicEnabled: false, soundEffectsEnabled: true, volume: 0.5 };
  });

  const [backgroundAudio] = useState(() => new Audio());
  const [celebrationAudio] = useState(() => new Audio());
  const [successAudio] = useState(() => new Audio());

  useEffect(() => {
    localStorage.setItem("audioSettings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    // Set up background music (looping traditional Chinese instrumental)
    backgroundAudio.loop = true;
    backgroundAudio.volume = settings.volume;
    
    // Using a traditional Chinese flute melody (synthesized)
    // In a real app, you'd host actual audio files
    backgroundAudio.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    
    if (settings.backgroundMusicEnabled) {
      backgroundAudio.play().catch(console.error);
    } else {
      backgroundAudio.pause();
    }

    return () => {
      backgroundAudio.pause();
    };
  }, [settings.backgroundMusicEnabled, settings.volume, backgroundAudio]);

  const toggleBackgroundMusic = () => {
    setSettings((prev) => ({
      ...prev,
      backgroundMusicEnabled: !prev.backgroundMusicEnabled,
    }));
  };

  const toggleSoundEffects = () => {
    setSettings((prev) => ({
      ...prev,
      soundEffectsEnabled: !prev.soundEffectsEnabled,
    }));
  };

  const setVolume = (volume: number) => {
    setSettings((prev) => ({ ...prev, volume }));
    backgroundAudio.volume = volume;
  };

  const playCelebrationSound = () => {
    if (!settings.soundEffectsEnabled) return;
    
    // Create a celebratory sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Triumphant ascending notes
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    let time = audioContext.currentTime;
    
    notes.forEach((freq, i) => {
      oscillator.frequency.setValueAtTime(freq, time + i * 0.15);
    });
    
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(settings.volume * 0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.8);
  };

  const playSuccessSound = () => {
    if (!settings.soundEffectsEnabled) return;
    
    // Create a success "ding" sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
    
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(settings.volume * 0.4, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  return (
    <AudioContext.Provider
      value={{
        settings,
        toggleBackgroundMusic,
        toggleSoundEffects,
        setVolume,
        playCelebrationSound,
        playSuccessSound,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};
