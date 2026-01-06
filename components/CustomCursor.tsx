import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  // Use Refs instead of State to prevent Re-renders (Fix Lag)
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  
  // Track mouse position
  const mouse = useRef({ x: 0, y: 0 });
  // Track delayed position for the ring
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      
      // Update dot immediately
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
    };

    const animate = () => {
      // Linear interpolation for smooth trailing effect
      ring.current.x += (mouse.current.x - ring.current.x) * 0.15;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x - 16}px, ${ring.current.y - 16}px, 0)`;
      }
      
      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestRef.current = requestAnimationFrame(animate);

    // Interactive hover effects
    const handleLinkHover = () => {
      if (ringRef.current) {
        ringRef.current.style.borderColor = '#ff9999';
        ringRef.current.style.width = '48px';
        ringRef.current.style.height = '48px';
        ringRef.current.style.transform = `translate3d(${ring.current.x - 24}px, ${ring.current.y - 24}px, 0)`;
        ringRef.current.classList.add('mix-blend-difference');
      }
    };

    const handleLinkLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.borderColor = '#a73737';
        ringRef.current.style.width = '32px';
        ringRef.current.style.height = '32px';
        ringRef.current.classList.remove('mix-blend-difference');
      }
    };

    const links = document.querySelectorAll('a, button, .cursor-pointer, input, textarea');
    links.forEach(link => {
      link.addEventListener('mouseenter', handleLinkHover);
      link.addEventListener('mouseleave', handleLinkLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(requestRef.current);
      links.forEach(link => {
        link.removeEventListener('mouseenter', handleLinkHover);
        link.removeEventListener('mouseleave', handleLinkLeave);
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#ff4d4d] rounded-full pointer-events-none z-[9999] will-change-transform"
      />
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#a73737] rounded-full pointer-events-none z-[9998] transition-[width,height,border-color] duration-300 ease-out will-change-transform"
      />
    </>
  );
};

export default CustomCursor;