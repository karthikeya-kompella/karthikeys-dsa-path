import { useEffect, useRef, useState } from "react";
import kfpBackground from "@/assets/kfp-background.png";

interface Leaf {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  type: 'leaf' | 'bamboo';
}

export const KungFuBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Floating elements - leaves and bamboo stalks
    const elements: Leaf[] = [];

    // Add bamboo leaves
    for (let i = 0; i < 25; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      elements.push({
        x,
        y,
        baseX: x,
        baseY: y,
        size: Math.random() * 25 + 15,
        speedY: Math.random() * 0.5 + 0.3,
        speedX: Math.random() * 0.4 - 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        type: 'leaf'
      });
    }

    // Add bamboo pieces
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      elements.push({
        x,
        y,
        baseX: x,
        baseY: y,
        size: Math.random() * 40 + 20,
        speedY: Math.random() * 0.3 + 0.2,
        speedX: Math.random() * 0.3 - 0.15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        type: 'bamboo'
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      elements.forEach((element) => {
        // Calculate distance from mouse
        const dx = mousePos.x - element.x;
        const dy = mousePos.y - element.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;

        // Apply cursor repulsion effect
        let repelX = 0;
        let repelY = 0;
        if (distance < maxDistance && distance > 0) {
          const force = (maxDistance - distance) / maxDistance;
          repelX = -(dx / distance) * force * 30;
          repelY = -(dy / distance) * force * 30;
        }

        ctx.save();
        ctx.translate(element.x + repelX, element.y + repelY);
        ctx.rotate(element.rotation);
        
        if (element.type === 'leaf') {
          // Bamboo leaf shape with gradient
          const gradient = ctx.createLinearGradient(-element.size / 2, 0, element.size / 2, 0);
          gradient.addColorStop(0, "rgba(56, 142, 60, 0.4)");
          gradient.addColorStop(0.5, "rgba(139, 195, 74, 0.5)");
          gradient.addColorStop(1, "rgba(56, 142, 60, 0.4)");
          
          ctx.fillStyle = gradient;
          ctx.strokeStyle = "rgba(46, 125, 50, 0.6)";
          ctx.lineWidth = 1;
          
          ctx.beginPath();
          ctx.ellipse(0, 0, element.size, element.size / 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          
          // Leaf vein
          ctx.strokeStyle = "rgba(46, 125, 50, 0.5)";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(-element.size * 0.8, 0);
          ctx.lineTo(element.size * 0.8, 0);
          ctx.stroke();
        } else {
          // Bamboo stalk segment
          const gradient = ctx.createLinearGradient(0, -element.size / 2, 0, element.size / 2);
          gradient.addColorStop(0, "rgba(139, 195, 74, 0.3)");
          gradient.addColorStop(0.3, "rgba(205, 220, 57, 0.4)");
          gradient.addColorStop(0.7, "rgba(139, 195, 74, 0.4)");
          gradient.addColorStop(1, "rgba(104, 159, 56, 0.3)");
          
          ctx.fillStyle = gradient;
          ctx.strokeStyle = "rgba(85, 139, 47, 0.5)";
          ctx.lineWidth = 2;
          
          ctx.beginPath();
          ctx.roundRect(-element.size / 6, -element.size / 2, element.size / 3, element.size, element.size / 12);
          ctx.fill();
          ctx.stroke();
          
          // Bamboo rings
          ctx.strokeStyle = "rgba(56, 142, 60, 0.6)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(-element.size / 6, -element.size / 4);
          ctx.lineTo(element.size / 6, -element.size / 4);
          ctx.stroke();
          
          ctx.beginPath();
          ctx.moveTo(-element.size / 6, element.size / 4);
          ctx.lineTo(element.size / 6, element.size / 4);
          ctx.stroke();
        }
        
        ctx.restore();

        // Update position
        element.y += element.speedY;
        element.x += element.speedX;
        element.rotation += element.rotationSpeed;

        // Reset if out of bounds
        if (element.y > canvas.height + element.size * 2) {
          element.y = -element.size * 2;
          element.x = Math.random() * canvas.width;
          element.baseX = element.x;
          element.baseY = element.y;
        }
        if (element.x < -element.size * 2) {
          element.x = canvas.width + element.size * 2;
          element.baseX = element.x;
        }
        if (element.x > canvas.width + element.size * 2) {
          element.x = -element.size * 2;
          element.baseX = element.x;
        }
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
  }, [mousePos]);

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
      
      {/* Animated canvas for floating elements */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background/90" />
    </div>
  );
};
