import React, { useEffect, useRef } from 'react';

const Hero3DBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Grid configuration
    const cols = 24;
    const rows = 24;
    const spacing = 52;

    // 3D camera settings
    let rotateX = 0.6; // initial tilt
    let rotateY = 0.3; // initial angle
    let targetRotateX = 0.6;
    let targetRotateY = 0.3;
    const zOffset = 300;
    const focalLength = 500;

    // Track mouse positions relative to screen center
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX - window.innerWidth / 2;
      mouseY = e.clientY - window.innerHeight / 2;
      
      // Calculate target camera angles based on mouse offset
      targetRotateX = 0.6 + (mouseY / (window.innerHeight / 2)) * 0.15;
      targetRotateY = 0.3 + (mouseX / (window.innerWidth / 2)) * 0.15;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    let time = 0;

    // Render loop
    const render = () => {
      time += 0.008;

      // Smooth camera rotation interpolation (lerp)
      rotateX += (targetRotateX - rotateX) * 0.05;
      rotateY += (targetRotateY - rotateY) * 0.05;

      // Clear screen
      const bgColor = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#F8F6F0';
      const gridLine = getComputedStyle(document.documentElement).getPropertyValue('--grid-line').trim() || '15, 14, 14';
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      // We'll precompute all projected 2D coordinates for the grid to make drawing connections easy
      const points = [];

      const centerX = width / 2;
      const centerY = height / 2.3; // position grid slightly higher than center

      for (let ix = 0; ix < cols; ix++) {
        points[ix] = [];
        for (let iz = 0; iz < rows; iz++) {
          // 1. Calculate base 3D coordinates centered at origin
          const rawX = (ix - cols / 2) * spacing;
          const rawZ = (iz - rows / 2) * spacing;
          
          // 2. Generate a 3D wave height using sine and cosine functions
          const d = Math.sqrt(rawX * rawX + rawZ * rawZ);
          const rawY = Math.sin(d * 0.006 - time * 2) * 45 + Math.cos(rawX * 0.01 + time) * 15;

          // 3. Apply rotation around Y axis (horizontal sweep)
          let cosY = Math.cos(rotateY);
          let sinY = Math.sin(rotateY);
          let x1 = rawX * cosY - rawZ * sinY;
          let z1 = rawX * sinY + rawZ * cosY;

          // 4. Apply rotation around X axis (vertical tilt)
          let cosX = Math.cos(rotateX);
          let sinX = Math.sin(rotateX);
          let y2 = rawY * cosX - z1 * sinX;
          let z2 = rawY * sinX + z1 * cosX;

          // 5. Apply perspective projection
          const scale = focalLength / (focalLength + z2 + zOffset);
          const screenX = centerX + x1 * scale;
          const screenY = centerY + y2 * scale;

          points[ix][iz] = {
            x: screenX,
            y: screenY,
            scale: scale,
            visible: scale > 0.15 // only render if it's not behind camera
          };
        }
      }

      // Draw Grid Lines (connecting neighboring points)
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const curr = points[ix][iz];
          if (!curr.visible) continue;

          // Set drawing styles based on scale (distance)
          ctx.lineWidth = 0.55 * curr.scale;

          // Connect to neighbor in next column (ix + 1)
          if (ix < cols - 1) {
            const nextCol = points[ix + 1][iz];
            if (nextCol.visible) {
              const alpha = 0.22 * ((curr.scale + nextCol.scale) / 2);
              ctx.strokeStyle = `rgba(${gridLine}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(curr.x, curr.y);
              ctx.lineTo(nextCol.x, nextCol.y);
              ctx.stroke();
            }
          }

          // Connect to neighbor in next row (iz + 1)
          if (iz < rows - 1) {
            const nextRow = points[ix][iz + 1];
            if (nextRow.visible) {
              const alpha = 0.22 * ((curr.scale + nextRow.scale) / 2);
              ctx.strokeStyle = `rgba(${gridLine}, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(curr.x, curr.y);
              ctx.lineTo(nextRow.x, nextRow.y);
              ctx.stroke();
            }
          }
        }
      }

      // Draw Nodes (particles)
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const curr = points[ix][iz];
          if (!curr.visible) continue;

          const size = 1.6 * curr.scale;
          const alpha = 0.35 * curr.scale;

          ctx.fillStyle = `rgba(184, 90, 56, ${alpha})`;
          ctx.beginPath();
          ctx.arc(curr.x, curr.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
};

export default Hero3DBackground;
