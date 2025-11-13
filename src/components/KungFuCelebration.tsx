import { useEffect, useState } from "react";
import poCelebration from "@/assets/po-celebration.png";
import { Sparkles } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";

interface KungFuCelebrationProps {
  show: boolean;
  onComplete?: () => void;
}

export const KungFuCelebration = ({ show, onComplete }: KungFuCelebrationProps) => {
  const [visible, setVisible] = useState(false);
  const { playCelebrationSound } = useAudio();

  useEffect(() => {
    if (show) {
      setVisible(true);
      playCelebrationSound();
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete, playCelebrationSound]);

  if (!visible) return null;

  const motivationalMessages = [
    "Skadoosh! Problem Solved! 🥋",
    "Inner Peace Achieved! ☯️",
    "The Dragon Warrior Approves! 🐉",
    "Awesome Moves! Keep Going! 💪",
    "You Are The Master! 🏆",
  ];

  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="absolute inset-0 bg-black/50 animate-fade-in pointer-events-auto" onClick={() => setVisible(false)} />
      
      <div className="relative z-10 animate-scale-in">
          {/* Celebration Card */}
          <div className="bg-gradient-to-br from-primary via-accent to-secondary rounded-3xl p-8 shadow-2xl border-4 border-secondary max-w-md mx-4">
            {/* Sparkles */}
            <div className="absolute -top-4 -left-4 animate-pulse">
              <Sparkles className="h-12 w-12 text-secondary fill-secondary" />
            </div>
            <div className="absolute -top-4 -right-4 animate-pulse delay-300">
              <Sparkles className="h-12 w-12 text-secondary fill-secondary" />
            </div>
            <div className="absolute -bottom-4 -left-4 animate-pulse delay-700">
              <Sparkles className="h-12 w-12 text-secondary fill-secondary" />
            </div>
            <div className="absolute -bottom-4 -right-4 animate-pulse delay-500">
              <Sparkles className="h-12 w-12 text-secondary fill-secondary" />
            </div>

          {/* Po Image */}
          <div className="flex justify-center mb-6 animate-bounce">
            <img 
              src={poCelebration} 
              alt="Po celebrating" 
              className="w-48 h-48 object-contain drop-shadow-2xl"
            />
          </div>

            {/* Message */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-primary-foreground mb-3 drop-shadow-lg animate-fade-in">
                {randomMessage}
              </h2>
              <p className="text-primary-foreground/90 text-lg font-medium">
                Keep crushing those problems! 🚀
              </p>
            </div>

          {/* Animated Confetti Effect */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-secondary rounded-full animate-ping"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random()}s`,
                  }}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
