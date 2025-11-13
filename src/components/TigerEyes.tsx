import { useEffect, useState } from "react";

export const TigerEyes = () => {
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
    <div className="fixed top-8 left-8 z-50 pointer-events-none">
      <div className="relative w-[200px] h-[200px]">
        {/* Tiger Face */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-400 to-orange-500 rounded-full shadow-2xl border-8 border-slate-800">
          {/* Tiger ear triangles */}
          <div className="absolute -top-8 left-8 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[40px] border-b-orange-500" />
          <div className="absolute -top-8 right-8 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[40px] border-b-orange-500" />
          
          {/* Black stripes on forehead */}
          <div className="absolute top-8 left-12 w-16 h-3 bg-slate-900 rounded-full transform -rotate-12" />
          <div className="absolute top-12 left-10 w-20 h-3 bg-slate-900 rounded-full transform -rotate-6" />
          <div className="absolute top-8 right-12 w-16 h-3 bg-slate-900 rounded-full transform rotate-12" />
          <div className="absolute top-12 right-10 w-20 h-3 bg-slate-900 rounded-full transform rotate-6" />
          
          {/* Eyes - these move with cursor */}
          <div className="absolute top-20 left-12 w-10 h-12 bg-white rounded-full flex items-center justify-center transform -rotate-12">
            <div 
              className="w-5 h-6 bg-amber-600 rounded-full transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
              }}
            >
              <div className="w-3 h-4 bg-slate-900 rounded-full mx-auto mt-1" />
            </div>
          </div>
          <div className="absolute top-20 right-12 w-10 h-12 bg-white rounded-full flex items-center justify-center transform rotate-12">
            <div 
              className="w-5 h-6 bg-amber-600 rounded-full transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${eyePosition.x}px, ${eyePosition.y}px)`
              }}
            >
              <div className="w-3 h-4 bg-slate-900 rounded-full mx-auto mt-1" />
            </div>
          </div>
          
          {/* Muzzle area */}
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-16 h-12 bg-white rounded-full" />
          
          {/* Nose */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-5 h-4 bg-slate-900 rounded-b-lg" />
          
          {/* Whisker spots */}
          <div className="absolute bottom-14 left-8 w-2 h-2 bg-slate-900 rounded-full" />
          <div className="absolute bottom-14 right-8 w-2 h-2 bg-slate-900 rounded-full" />
          <div className="absolute bottom-18 left-6 w-2 h-2 bg-slate-900 rounded-full" />
          <div className="absolute bottom-18 right-6 w-2 h-2 bg-slate-900 rounded-full" />
        </div>
      </div>
    </div>
  );
};
