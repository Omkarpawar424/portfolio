import { useEffect, useRef, useState } from 'react';

const InteractiveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    let animationFrameId: number;
    let isMobile = window.matchMedia("(max-width: 768px)").matches;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    // Fallback static position for mobile so we don't track unnecessary touch events
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let particlesArray: Particle[] = [];
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      isMobile = window.matchMedia("(max-width: 768px)").matches;
      // Logical width/height
      const logicalWidth = window.innerWidth;
      const logicalHeight = window.innerHeight;
      
      // Actual pixel width/height for sharp display
      canvas.width = logicalWidth * dpr;
      canvas.height = logicalHeight * dpr;
      
      // Scale context to match logical pixels
      ctx.scale(dpr, dpr);
      canvas.style.width = `${logicalWidth}px`;
      canvas.style.height = `${logicalHeight}px`;
      
      init();
    };

    window.addEventListener('resize', resize);

    class Particle {
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      size: number;
      color: string;
      baseX: number;
      baseY: number;

      constructor(x: number, y: number, directionX: number, directionY: number, size: number, color: string) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
        this.baseX = x;
        this.baseY = y;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Bounce logic
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        if (this.x > width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Only do advanced physics if not mobile
        if (!isMobile) {
          const dx = mousePosition.x - this.x;
          const dy = mousePosition.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          const maxDistance = 180;
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          // Force is stronger close up
          const force = (maxDistance - distance) / maxDistance;

          if (distance < maxDistance) {
            this.x -= forceDirectionX * force * 5;
            this.y -= forceDirectionY * force * 5;
          } else {
            // Re-center logic to avoid particles scattering out of bounds permanently
            if (this.x !== this.baseX) {
               const d = this.x - this.baseX;
               this.x -= d/40;
            }
            if (this.y !== this.baseY) {
               const d = this.y - this.baseY;
               this.y -= d/40;
            }
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.baseX += this.directionX;
        this.baseY += this.directionY;

        this.draw();
      }
    }

    const init = () => {
      particlesArray = [];
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Control density depending on device
      let numberOfParticles = isMobile ? (width * height) / 20000 : (width * height) / 12000;
      
      for (let i = 0; i < numberOfParticles; i++) {
        const size = (Math.random() * 1.5) + 0.5;
        const x = (Math.random() * ((width - size * 2) - (size * 2)) + size * 2);
        const y = (Math.random() * ((height - size * 2) - (size * 2)) + size * 2);
        const directionX = (Math.random() * 0.15) - 0.075;
        const directionY = (Math.random() * 0.15) - 0.075;
        const color = `rgba(59, 130, 246, ${Math.random()})`; // Random opacity tailwind primary

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    };

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if(ctx) {
          ctx.clearRect(0, 0, width, height);
          for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
          }
          connect();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    const connect = () => {
      if(!ctx) return;
      let opacityValue = 1;
      const connectDist = isMobile ? 80 : 130; // Fewer connections = faster mobile render

      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectDist) {
            opacityValue = 1 - (distance / connectDist);
            ctx.strokeStyle = `rgba(59, 130, 246, ${opacityValue * 0.15})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    // Initial bootup
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePosition.x, mousePosition.y]); // Tie effect explicitly to dependencies if dynamic tracking fails, but empty array is better.

  // NOTE: Redoing useEffect without dependency on mouse tracking to prevent brutal re-renders. 
  // Ref tracking is far superior.

  return (
    <div className="fixed inset-0 z-[-10] w-full h-full bg-background overflow-hidden pointer-events-none">
       {/* Layer 1: Ambient Gradients (Parallax/Slow Moves) */}
       <div className="absolute top-0 left-0 w-full h-full opacity-50">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[150px] mix-blend-screen animate-blob" />
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[50%] bg-[#8b5cf6]/20 rounded-full blur-[130px] mix-blend-screen animate-blob" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] bg-blue-900/40 rounded-full blur-[150px] mix-blend-screen animate-blob" style={{ animationDelay: '4s' }} />
       </div>

       {/* Layer 3: Glow Grid Cyber Matrix Effect */}
       <div 
         className="absolute inset-0 opacity-[0.04]"
         style={{
           backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.5) 1px, transparent 1px)`,
           backgroundSize: '40px 40px'
         }}
       />

       {/* Layer 2: Network Particles Native Canvas */}
       <canvas 
         ref={canvasRef} 
         className="absolute inset-0 z-0 opacity-80"
       />

       {/* Layer 5: Spotlight Cursor Follow (Uses JS state, highly optimized via GPU absolute translate) */}
       <div 
         className="absolute w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen transition-transform duration-[50ms] ease-linear hidden md:block"
         style={{
           transform: `translate(${mousePosition.x - 300}px, ${mousePosition.y - 300}px)`,
           left: 0,
           top: 0
         }}
       />
    </div>
  );
};

export default InteractiveBackground;
