import { useEffect, useState } from "react";

export const PandaEyes = () => {
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const maxMove = 15;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const deltaX = (e.clientX - centerX) / centerX;
      const deltaY = (e.clientY - centerY) / centerY;
      
      setEyePosition({
        x: deltaX * maxMove,
        y: deltaY * maxMove,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div className="relative w-[200px] h-[200px]">
        {/* Panda Face */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-slate-100 rounded-full shadow-2xl border-8 border-slate-800">
          {/* Black ear patches */}
          <div className="absolute -top-6 left-8 w-16 h-20 bg-slate-900 rounded-full transform -rotate-12" />
          <div className="absolute -top-6 right-8 w-16 h-20 bg-slate-900 rounded-full transform rotate-12" />
          
          {/* Eye patches */}
          <div className="absolute top-16 left-8 w-16 h-20 bg-slate-900 rounded-full transform -rotate-6" />
          <div className="absolute top-16 right-8 w-16 h-20 bg-slate-900 rounded-full transform rotate-6" />
          
          {/* Eyes - these move with cursor */}
          <div className="absolute top-20 left-12 w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div 
              className="w-4 h-4 bg-slate-900 rounded-full transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
              }}
            />
          </div>
          <div className="absolute top-20 right-12 w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div 
              className="w-4 h-4 bg-slate-900 rounded-full transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
              }}
            />
          </div>
          
          {/* Nose */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-6 h-4 bg-slate-900 rounded-full" />
          
          {/* Mouth smile */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-6 border-b-4 border-slate-900 rounded-b-full" />
        </div>
      </div>
    </div>
  );
};
