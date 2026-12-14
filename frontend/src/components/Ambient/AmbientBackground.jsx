import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

/**
 * Drifting blobs + slow "vector node" canvas, ported 1:1 from the
 * provided 404 HTML/CSS/JS template. Reused as the background for the
 * error pages and the login page so the whole auth/error surface shares
 * one visual language.
 */
const AmbientBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let animationFrame;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const NODE_COUNT = Math.max(18, Math.floor((width * height) / 45000));
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.6 + 1,
    }));

    const MAX_DIST = 150;

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(12, 13, 14, ${0.05 * (1 - dist / MAX_DIST)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(12, 13, 14, 0.18)';
        ctx.fill();
      }

      animationFrame = requestAnimationFrame(step);
    };
    step();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const blobKeyframes = {
    '@keyframes drift1': {
      '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
      '50%': { transform: 'translate(60px, 40px) scale(1.1)' },
    },
    '@keyframes drift2': {
      '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
      '50%': { transform: 'translate(-50px, -30px) scale(1.08)' },
    },
    '@keyframes drift3': {
      '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
      '50%': { transform: 'translate(-30px, 50px) scale(0.9)' },
    },
  };

  return (
    <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, ...blobKeyframes }}>
      <Box
        sx={{
          position: 'absolute',
          width: 480,
          height: 480,
          top: -140,
          left: -140,
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.55,
          background: 'radial-gradient(circle, rgba(204,255,0,0.45) 0%, transparent 70%)',
          animation: 'drift1 14s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 420,
          height: 420,
          bottom: -160,
          right: -120,
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.55,
          background: 'radial-gradient(circle, rgba(63,224,240,0.28) 0%, transparent 70%)',
          animation: 'drift2 16s ease-in-out infinite',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: 300,
          height: 300,
          top: '40%',
          right: '8%',
          borderRadius: '50%',
          filter: 'blur(60px)',
          opacity: 0.55,
          background: 'radial-gradient(circle, rgba(204,255,0,0.25) 0%, transparent 70%)',
          animation: 'drift3 12s ease-in-out infinite',
        }}
      />
      <Box
        component="canvas"
        ref={canvasRef}
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </Box>
  );
};

export default AmbientBackground;
