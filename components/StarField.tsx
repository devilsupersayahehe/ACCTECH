import React, { useEffect, useRef } from 'react';

const StarField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Create particles with a 'z' coordinate for depth
    const particles: { x: number; y: number; z: number; size: number; baseOpacity: number }[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5, // Depth factor
        size: Math.random() * 2,
        baseOpacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Dynamic Background Gradients that shift slightly with scroll
      const scrollY = scrollRef.current;
      
      // Nebula 1
      const gradient1 = ctx.createRadialGradient(
        width * 0.2, 
        height * 0.3 - scrollY * 0.2, // Move up slowly
        0, 
        width * 0.2, 
        height * 0.3 - scrollY * 0.2, 
        400
      );
      gradient1.addColorStop(0, 'rgba(122, 40, 40, 0.1)');
      gradient1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      // Nebula 2
      const gradient2 = ctx.createRadialGradient(
        width * 0.8, 
        height * 0.7 - scrollY * 0.1, 
        0, 
        width * 0.8, 
        height * 0.7 - scrollY * 0.1, 
        500
      );
      gradient2.addColorStop(0, 'rgba(167, 55, 55, 0.08)');
      gradient2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Draw particles with Parallax
      particles.forEach((p) => {
        // Calculate Y position based on scroll and depth (z)
        // Stars closer (higher z) move faster
        let parallaxY = (p.y - scrollY * p.z * 0.2) % height;
        if (parallaxY < 0) parallaxY += height;

        ctx.beginPath();
        ctx.arc(p.x, parallaxY, p.size, 0, Math.PI * 2);
        
        // Twinkle effect
        const opacity = p.baseOpacity + Math.sin(Date.now() * 0.005 * p.z) * 0.1;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, opacity)})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

export default StarField;