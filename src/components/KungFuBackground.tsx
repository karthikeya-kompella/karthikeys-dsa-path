import { useEffect, useRef } from "react";
import kfpBackground from "@/assets/kfp-background.png";

export const KungFuBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Floating bamboo leaves
    const leaves: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    for (let i = 0; i < 30; i++) {
      leaves.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 10,
        speedY: Math.random() * 0.5 + 0.2,
        speedX: Math.random() * 0.3 - 0.15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw bamboo leaves
      leaves.forEach((leaf) => {
        ctx.save();
        ctx.translate(leaf.x, leaf.y);
        ctx.rotate(leaf.rotation);
        
        // Bamboo leaf shape (green with gradient)
        const gradient = ctx.createLinearGradient(-leaf.size / 2, 0, leaf.size / 2, 0);
        gradient.addColorStop(0, "rgba(76, 175, 80, 0.3)");
        gradient.addColorStop(0.5, "rgba(139, 195, 74, 0.4)");
        gradient.addColorStop(1, "rgba(76, 175, 80, 0.3)");
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, leaf.size, leaf.size / 3, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();

        // Update position
        leaf.y += leaf.speedY;
        leaf.x += leaf.speedX;
        leaf.rotation += leaf.rotationSpeed;

        // Reset if out of bounds
        if (leaf.y > canvas.height + leaf.size) {
          leaf.y = -leaf.size;
          leaf.x = Math.random() * canvas.width;
        }
        if (leaf.x < -leaf.size) leaf.x = canvas.width + leaf.size;
        if (leaf.x > canvas.width + leaf.size) leaf.x = -leaf.size;
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: `url(${kfpBackground})` }}
      />
      
      {/* Bamboo pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 60px,
            rgba(139, 195, 74, 0.3) 60px,
            rgba(139, 195, 74, 0.3) 62px
          )`
        }}
      />
      
      {/* Animated canvas for floating leaves */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background/90" />
    </div>
  );
};
