import { useEffect, useRef } from "react";
import { useAudio } from "@/contexts/AudioContext";

export const ChineseMusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { settings } = useAudio();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Generate a simple traditional Chinese-style melody using Web Audio API
    const generateTraditionalMusic = () => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const destination = audioContext.createMediaStreamDestination();
      
      // Pentatonic scale (traditional Chinese music scale)
      // Using C pentatonic: C, D, E, G, A
      const pentatonicScale = [261.63, 293.66, 329.63, 392.00, 440.00]; // C4, D4, E4, G4, A4
      
      const playNote = (frequency: number, startTime: number, duration: number) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(destination);
        
        oscillator.frequency.setValueAtTime(frequency, startTime);
        oscillator.type = "sine"; // Flute-like sound
        
        // Envelope
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(settings.volume * 0.15, startTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(settings.volume * 0.1, startTime + duration - 0.1);
        gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
      };

      // Create a simple melody pattern
      const melody = [
        { note: 0, duration: 0.5 },  // C
        { note: 2, duration: 0.5 },  // E
        { note: 4, duration: 0.5 },  // A
        { note: 3, duration: 0.5 },  // G
        { note: 2, duration: 1.0 },  // E
        { note: 1, duration: 0.5 },  // D
        { note: 0, duration: 0.5 },  // C
        { note: 1, duration: 0.5 },  // D
        { note: 2, duration: 1.5 },  // E
      ];

      let currentTime = audioContext.currentTime;
      
      // Play melody in a loop
      const playLoop = () => {
        melody.forEach(({ note, duration }) => {
          playNote(pentatonicScale[note], currentTime, duration);
          currentTime += duration;
        });
        
        // Schedule next loop
        const loopDuration = melody.reduce((sum, n) => sum + n.duration, 0);
        setTimeout(playLoop, loopDuration * 1000);
      };

      playLoop();

      // Connect to audio element
      audio.srcObject = destination.stream;
    };

    if (settings.backgroundMusicEnabled) {
      generateTraditionalMusic();
      audio.play().catch(console.error);
    } else {
      audio.pause();
      audio.srcObject = null;
    }

    return () => {
      if (audio.srcObject) {
        audio.pause();
        audio.srcObject = null;
      }
    };
  }, [settings.backgroundMusicEnabled, settings.volume]);

  return <audio ref={audioRef} loop style={{ display: "none" }} />;
};
