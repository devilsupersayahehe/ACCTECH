import React, { useEffect, useRef } from 'react';

const CyberBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    // Horizon Grid Config
    const horizonY = height * 0.4;
    const gridSpeed = 2;
    let offset = 0;

    // Particles
    const particles: { x: number; y: number; z: number; size: number }[] = [];
    for(let i=0; i<100; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height * 0.5, // Only top half
            z: Math.random() * 2 + 0.1,
            size: Math.random() * 2
        });
    }

    const drawGrid = () => {
        ctx.clearRect(0, 0, width, height);

        // Background Gradient
        const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
        bgGrad.addColorStop(0, '#020617');
        bgGrad.addColorStop(0.4, '#0f0505'); // Slight red tint near horizon
        bgGrad.addColorStop(0.4, '#1a0505'); // Horizon line
        bgGrad.addColorStop(1, '#050202'); // Bottom
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Perspective Grid parameters
        const cx = width / 2;
        const cy = height * 0.4; // Horizon line
        const maxDist = height - cy;

        ctx.beginPath();
        ctx.strokeStyle = 'rgba(167, 55, 55, 0.3)';
        ctx.lineWidth = 1;

        // Vertical lines (converging)
        for (let i = -width; i < width * 2; i += 80) {
            ctx.moveTo(i, height);
            ctx.lineTo(cx + (i - cx) * 0.1, cy);
        }

        // Horizontal lines (moving)
        offset = (offset + gridSpeed) % 80;
        for (let y = height; y > cy; y -= (height - y) * 0.05 + 2) {
             const yPos = y + offset * ((y-cy)/maxDist);
             if(yPos > height) continue;
             
             ctx.moveTo(0, yPos);
             ctx.lineTo(width, yPos);
        }
        ctx.stroke();

        // Glow at horizon
        const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, width * 0.8);
        glow.addColorStop(0, 'rgba(167, 55, 55, 0.4)');
        glow.addColorStop(0.5, 'rgba(167, 55, 55, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        // Draw Stars/Particles in top half
        ctx.fillStyle = '#ffffff';
        particles.forEach(p => {
            p.y -= 0.1;
            if(p.y < 0) p.y = cy;
            
            const alpha = Math.random() * 0.5 + 0.3;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        requestAnimationFrame(drawGrid);
    };

    const animId = requestAnimationFrame(drawGrid);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default CyberBackground;