import React, { useRef, useEffect } from 'react';

const HolographicPricingCore = ({ tier = 'growth' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // Define 3D Vertices and Edges for each tier
    // 1. Octahedron (Seed)
    const octahedronVertices = [
      [0, -1.2, 0],
      [0, 1.2, 0],
      [1.2, 0, 0],
      [-1.2, 0, 0],
      [0, 0, 1.2],
      [0, 0, -1.2],
    ];
    const octahedronEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    // 2. Hypercube / Tesseract (Growth)
    const sizeOuter = 1.0;
    const sizeInner = 0.55;
    const hypercubeVertices = [
      // Outer Cube
      [-sizeOuter, -sizeOuter, -sizeOuter],
      [sizeOuter, -sizeOuter, -sizeOuter],
      [sizeOuter, sizeOuter, -sizeOuter],
      [-sizeOuter, sizeOuter, -sizeOuter],
      [-sizeOuter, -sizeOuter, sizeOuter],
      [sizeOuter, -sizeOuter, sizeOuter],
      [sizeOuter, sizeOuter, sizeOuter],
      [-sizeOuter, sizeOuter, sizeOuter],
      // Inner Cube
      [-sizeInner, -sizeInner, -sizeInner],
      [sizeInner, -sizeInner, -sizeInner],
      [sizeInner, sizeInner, -sizeInner],
      [-sizeInner, sizeInner, -sizeInner],
      [-sizeInner, -sizeInner, sizeInner],
      [sizeInner, -sizeInner, sizeInner],
      [sizeInner, sizeInner, sizeInner],
      [-sizeInner, sizeInner, sizeInner],
    ];
    const hypercubeEdges = [
      // Outer
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      // Inner
      [8, 9], [9, 10], [10, 11], [11, 8],
      [12, 13], [13, 14], [14, 15], [15, 12],
      [8, 12], [9, 13], [10, 14], [11, 15],
      // Cross bridges
      [0, 8], [1, 9], [2, 10], [3, 11],
      [4, 12], [5, 13], [6, 14], [7, 15],
    ];

    // 3. Celestial Gyroscope (Enterprise) - 3 circular orbital rings
    const ringSegments = 24;
    const createRing = (radius, plane) => {
      const pts = [];
      for (let i = 0; i < ringSegments; i++) {
        const theta = (i / ringSegments) * Math.PI * 2;
        if (plane === 'xy') pts.push([Math.cos(theta) * radius, Math.sin(theta) * radius, 0]);
        else if (plane === 'xz') pts.push([Math.cos(theta) * radius, 0, Math.sin(theta) * radius]);
        else pts.push([0, Math.cos(theta) * radius, Math.sin(theta) * radius]);
      }
      return pts;
    };
    const ring1 = createRing(1.2, 'xy');
    const ring2 = createRing(1.0, 'xz');
    const ring3 = createRing(0.8, 'yz');
    const gyroscopeVertices = [...ring1, ...ring2, ...ring3, [0, 0, 0]]; // plus central singularity

    const project3D = (x, y, z, width, height, fov = 3.2) => {
      // Rotate around X
      let y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
      let z1 = y * Math.sin(angleX) + z * Math.cos(angleX);

      // Rotate around Y
      let x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY);
      let z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY);

      // Rotate around Z
      let x3 = x2 * Math.cos(angleZ) - y1 * Math.sin(angleZ);
      let y3 = x2 * Math.sin(angleZ) + y1 * Math.cos(angleZ);

      const distance = fov - z2;
      const factor = (width / 2.6) / Math.max(distance, 0.1);
      return {
        x: x3 * factor + width / 2,
        y: y3 * factor + height / 2,
        z: z2,
      };
    };

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Radial ambient core glow
      let coreColor = 'rgba(0, 212, 255, 0.15)';
      let strokeColor = '#00f0ff';
      let nodeColor = '#38bdf8';

      if (tier === 'growth') {
        coreColor = 'rgba(0, 212, 255, 0.2)';
        strokeColor = '#00f0ff';
        nodeColor = '#34d399';
      } else if (tier === 'enterprise') {
        coreColor = 'rgba(139, 92, 246, 0.25)';
        strokeColor = '#a855f7';
        nodeColor = '#c084fc';
      }

      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 5,
        width / 2, height / 2, width / 2
      );
      gradient.addColorStop(0, coreColor);
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Rotation speed
      angleX += 0.008;
      angleY += 0.012;
      angleZ += 0.005;

      if (tier === 'seed') {
        // Draw Octahedron
        const projected = octahedronVertices.map(v => project3D(v[0], v[1], v[2], width, height));

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = strokeColor;
        ctx.shadowBlur = 10;

        octahedronEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(projected[start].x, projected[start].y);
          ctx.lineTo(projected[end].x, projected[end].y);
          ctx.stroke();
        });

        // Draw Vertices
        projected.forEach(p => {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });

      } else if (tier === 'growth') {
        // Draw Tesseract Hypercube
        const projected = hypercubeVertices.map(v => project3D(v[0], v[1], v[2], width, height));

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.4;
        ctx.shadowColor = strokeColor;
        ctx.shadowBlur = 12;

        hypercubeEdges.forEach(([start, end]) => {
          ctx.beginPath();
          ctx.moveTo(projected[start].x, projected[start].y);
          ctx.lineTo(projected[end].x, projected[end].y);
          ctx.stroke();
        });

        projected.forEach((p, idx) => {
          ctx.fillStyle = idx >= 8 ? '#34d399' : '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, idx >= 8 ? 2.5 : 3.5, 0, Math.PI * 2);
          ctx.fill();
        });

      } else if (tier === 'enterprise') {
        // Draw Celestial Gyroscope Rings
        const projected = gyroscopeVertices.map(v => project3D(v[0], v[1], v[2], width, height));

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.2;
        ctx.shadowColor = strokeColor;
        ctx.shadowBlur = 15;

        // Draw ring segments
        const drawRingLines = (startIndex) => {
          ctx.beginPath();
          for (let i = 0; i < ringSegments; i++) {
            const curr = projected[startIndex + i];
            const next = projected[startIndex + ((i + 1) % ringSegments)];
            ctx.moveTo(curr.x, curr.y);
            ctx.lineTo(next.x, next.y);
          }
          ctx.stroke();
        };

        drawRingLines(0);
        ctx.strokeStyle = '#38bdf8';
        drawRingLines(ringSegments);
        ctx.strokeStyle = '#ec4899';
        drawRingLines(ringSegments * 2);

        // Singularity core
        const core = projected[projected.length - 1];
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(core.x, core.y, 5, 0, Math.PI * 2);
        ctx.fill();

        // Orbiting satellites
        const time = Date.now() * 0.002;
        for (let s = 0; s < 4; s++) {
          const orbitAngle = time + (s * Math.PI / 2);
          const satP = project3D(Math.cos(orbitAngle) * 1.35, Math.sin(orbitAngle) * 1.35, Math.sin(orbitAngle * 2) * 0.5, width, height);
          ctx.fillStyle = '#00f0ff';
          ctx.shadowColor = '#00f0ff';
          ctx.beginPath();
          ctx.arc(satP.x, satP.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [tier]);

  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square mx-auto flex items-center justify-center select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        width={320}
        height={320}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default HolographicPricingCore;
