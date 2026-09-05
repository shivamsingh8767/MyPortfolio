import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface CosmicProjectsCanvasProps {
  className?: string;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  depth: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
  tailWidth?: number;
}

interface Asteroid {
  x: number;
  y: number;
  baseRadius: number;
  vx: number;
  vy: number;
  rotation: number;
  rotSpeed: number;
  vertices: { angle: number; r: number }[];
  layer: number; // 1 = background, 2 = foreground
  lightAngle: number;
}

interface OrbitParticle {
  orbitIndex: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
}

export const CosmicProjectsCanvas: React.FC<CosmicProjectsCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse Parallax
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (shouldReduceMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetParallaxX = nx * 22;
      targetParallaxY = ny * 16;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);
    resize();

    // Intersection Observer to throttle offscreen
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // -----------------------------------------------------------------
    // 1. STARFIELD INITIALIZATION
    // -----------------------------------------------------------------
    const STAR_COUNT = 150;
    const stars: Star[] = [];
    const colors = [
      'rgba(255, 255, 255, ',
      'rgba(186, 230, 253, ', // Light cyan
      'rgba(147, 197, 253, ', // Sky blue
      'rgba(254, 240, 138, ', // Soft solar yellow
    ];

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() < 0.85 ? Math.random() * 1.2 + 0.5 : Math.random() * 2 + 1.2,
        baseAlpha: Math.random() * 0.55 + 0.25,
        speed: Math.random() * 1.8 + 0.6,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // -----------------------------------------------------------------
    // 2. METEORS / SHOOTING STARS (Matching img 4.jpeg upper right)
    // -----------------------------------------------------------------
    const meteors: Meteor[] = [
      { x: 0.82, y: 0.12, length: 110, speed: 620, angle: Math.PI * 0.72, alpha: 0, active: false },
      { x: 0.72, y: 0.08, length: 90, speed: 540, angle: Math.PI * 0.74, alpha: 0, active: false },
      { x: 0.88, y: 0.22, length: 130, speed: 700, angle: Math.PI * 0.71, alpha: 0, active: false },
    ];
    let nextMeteorTime = 1.5;

    // -----------------------------------------------------------------
    // 3. ORBIT PARTICLES (Gleaming nodes travelling on orbits)
    // -----------------------------------------------------------------
    const orbitParticles: OrbitParticle[] = [
      { orbitIndex: 0, angle: 0.4, speed: 0.12, size: 2.5, color: '#38bdf8' },
      { orbitIndex: 0, angle: 3.2, speed: 0.12, size: 2.0, color: '#93c5fd' },
      { orbitIndex: 1, angle: 1.1, speed: 0.08, size: 3.2, color: '#60a5fa' },
      { orbitIndex: 1, angle: 4.5, speed: 0.08, size: 2.2, color: '#38bdf8' },
      { orbitIndex: 2, angle: 2.3, speed: 0.05, size: 3.5, color: '#38bdf8' },
      { orbitIndex: 2, angle: 5.6, speed: 0.05, size: 2.8, color: '#bae6fd' },
      { orbitIndex: 3, angle: 0.8, speed: 0.035, size: 4.0, color: '#38bdf8' },
      { orbitIndex: 3, angle: 3.9, speed: 0.035, size: 3.0, color: '#93c5fd' },
    ];

    // -----------------------------------------------------------------
    // 4. ASTEROIDS (Foreground & Orbit Belt)
    // -----------------------------------------------------------------
    const createAsteroid = (
      x: number,
      y: number,
      baseRadius: number,
      layer: number,
      rotSpeed: number
    ): Asteroid => {
      const vertCount = 9 + Math.floor(Math.random() * 4);
      const vertices: { angle: number; r: number }[] = [];
      for (let v = 0; v < vertCount; v++) {
        const angle = (v / vertCount) * Math.PI * 2;
        const rVariation = baseRadius * (0.75 + Math.random() * 0.45);
        vertices.push({ angle, r: rVariation });
      }

      return {
        x,
        y,
        baseRadius,
        vx: (Math.random() - 0.5) * 0.0003,
        vy: (Math.random() - 0.5) * 0.0003,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed,
        vertices,
        layer,
        lightAngle: -0.85,
      };
    };

    const asteroids: Asteroid[] = [
      // Bottom-left foreground rocky cluster
      createAsteroid(0.04, 0.88, 38, 2, 0.003),
      createAsteroid(0.12, 0.94, 46, 2, -0.0025),
      createAsteroid(0.08, 0.82, 24, 2, 0.004),
      createAsteroid(0.18, 0.85, 20, 1, -0.003),
      // Bottom-right foreground rocky cluster
      createAsteroid(0.92, 0.91, 48, 2, 0.0028),
      createAsteroid(0.86, 0.87, 32, 2, -0.0035),
      createAsteroid(0.95, 0.81, 26, 2, 0.0045),
      createAsteroid(0.79, 0.93, 22, 1, -0.002),
      // Midground belt asteroids (orbit plane)
      createAsteroid(0.24, 0.42, 16, 1, 0.005),
      createAsteroid(0.38, 0.35, 12, 1, -0.004),
      createAsteroid(0.64, 0.36, 14, 1, 0.006),
      createAsteroid(0.73, 0.43, 19, 1, -0.0045),
    ];

    // -----------------------------------------------------------------
    // ANIMATION LOOP
    // -----------------------------------------------------------------
    let startTime = performance.now();
    let lastTime = startTime;

    const render = (now: number) => {
      if (isVisible && width > 0 && height > 0) {
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const time = (now - startTime) * 0.001;

        // Smooth Parallax
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.04;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.04;

        const minDim = Math.min(width, height);
        const isNarrow = width / minDim < 1.2;

        // -------------------------------------------------------------
        // A. DEEP SPACE FOUNDATION (Matching img 4.jpeg)
        // Deep obsidian navy to dark void
        // -------------------------------------------------------------
        const bgGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.38,
          width * 0.1,
          width * 0.5,
          height * 0.55,
          width * 0.9
        );
        bgGrad.addColorStop(0, '#040d22');
        bgGrad.addColorStop(0.4, '#030818');
        bgGrad.addColorStop(0.75, '#02040d');
        bgGrad.addColorStop(1, '#010207');

        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Volumetric Blue Nebula Gas Glows
        const nebSun = ctx.createRadialGradient(
          width * 0.5,
          height * 0.38,
          10,
          width * 0.5,
          height * 0.38,
          minDim * 0.55
        );
        nebSun.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
        nebSun.addColorStop(0.5, 'rgba(30, 58, 138, 0.12)');
        nebSun.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebSun;
        ctx.fillRect(0, 0, width, height);

        const nebUpperLeft = ctx.createRadialGradient(
          width * 0.18,
          height * 0.22,
          10,
          width * 0.18,
          height * 0.22,
          minDim * 0.45
        );
        nebUpperLeft.addColorStop(0, 'rgba(14, 165, 233, 0.2)');
        nebUpperLeft.addColorStop(0.6, 'rgba(30, 64, 175, 0.08)');
        nebUpperLeft.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebUpperLeft;
        ctx.fillRect(0, 0, width, height);

        // -------------------------------------------------------------
        // B. STARFIELD
        // -------------------------------------------------------------
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const px = s.x * width + currentParallaxX * s.depth * 0.25;
          const py = s.y * height + currentParallaxY * s.depth * 0.25;

          const twinkle = shouldReduceMotion
            ? 0.85
            : 0.6 + 0.4 * Math.sin(time * s.speed + s.phase);
          const alpha = s.baseAlpha * twinkle;

          ctx.beginPath();
          ctx.arc(px, py, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `${s.color}${alpha})`;
          ctx.fill();
        }

        // -------------------------------------------------------------
        // C. METEOR / SHOOTING STARS (Upper right streaking)
        // -------------------------------------------------------------
        if (!shouldReduceMotion) {
          if (time > nextMeteorTime) {
            const m = meteors[Math.floor(Math.random() * meteors.length)];
            if (!m.active) {
              m.active = true;
              m.alpha = 1;
              m.x = 0.65 + Math.random() * 0.25;
              m.y = 0.05 + Math.random() * 0.15;
              m.speed = 550 + Math.random() * 250;
              m.length = 80 + Math.random() * 80;
            }
            nextMeteorTime = time + 2.8 + Math.random() * 3.5;
          }

          meteors.forEach((m) => {
            if (m.active) {
              const dx = Math.cos(m.angle) * m.speed * dt;
              const dy = Math.sin(m.angle) * m.speed * dt;
              m.x += dx / width;
              m.y += dy / height;
              m.alpha -= dt * 1.8;

              if (m.alpha <= 0 || m.x < 0 || m.y > 1) {
                m.active = false;
              } else {
                const startX = m.x * width;
                const startY = m.y * height;
                const endX = startX - Math.cos(m.angle) * m.length;
                const endY = startY - Math.sin(m.angle) * m.length;

                const meteorGrad = ctx.createLinearGradient(startX, startY, endX, endY);
                meteorGrad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha * 0.9})`);
                meteorGrad.addColorStop(0.2, `rgba(56, 189, 248, ${m.alpha * 0.7})`);
                meteorGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

                ctx.strokeStyle = meteorGrad;
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(endX, endY);
                ctx.stroke();

                // Meteor head glow
                ctx.beginPath();
                ctx.arc(startX, startY, 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
                ctx.fill();
              }
            }
          });
        }

        // -------------------------------------------------------------
        // D. ELLIPTICAL ORBITAL TRACKS & PLANETARY RAILS (img 4.jpeg)
        // -------------------------------------------------------------
        const sunCenterX = width * 0.5 + currentParallaxX * 0.2;
        const sunCenterY = height * (isNarrow ? 0.36 : 0.37) + currentParallaxY * 0.2;

        const orbitRadiiX = [
          minDim * 0.38, // Orbit 0
          minDim * 0.62, // Orbit 1
          minDim * 0.95, // Orbit 2
          minDim * 1.35, // Orbit 3 (wide sweeping orbit)
        ];
        const orbitRatioY = 0.34; // 3D squashed perspective
        const orbitTilt = -0.04; // Gentle astronomical tilt

        ctx.save();
        ctx.translate(sunCenterX, sunCenterY);
        ctx.rotate(orbitTilt);

        // Draw each glowing orbital ellipse track
        orbitRadiiX.forEach((rx, idx) => {
          const ry = rx * orbitRatioY;

          // Outer diffused orbital glow
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 - idx * 0.02})`;
          ctx.lineWidth = 3.5;
          ctx.stroke();

          // Core sharp bright cyan orbit rail
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 - idx * 0.08})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Segmented dashed telemetry accent on orbits 1 & 2
          if (idx === 1 || idx === 2) {
            ctx.save();
            ctx.setLineDash([4, 18]);
            ctx.beginPath();
            ctx.ellipse(0, 0, rx * 1.015, ry * 1.015, 0, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(147, 197, 253, 0.25)';
            ctx.lineWidth = 1.0;
            ctx.stroke();
            ctx.restore();
          }
        });

        // Orbit Light Nodes / Traveling Satellites
        if (!shouldReduceMotion) {
          orbitParticles.forEach((p) => {
            p.angle += p.speed * dt;
            const rx = orbitRadiiX[p.orbitIndex];
            const ry = rx * orbitRatioY;
            const px = Math.cos(p.angle) * rx;
            const py = Math.sin(p.angle) * ry;

            // Halo
            ctx.beginPath();
            ctx.arc(px, py, p.size * 2.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
            ctx.fill();

            // Core
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
          });
        }

        ctx.restore();

        // -------------------------------------------------------------
        // E. CELESTIAL BODIES ON ORBITS (Planets & Moons in img 4.jpeg)
        // -------------------------------------------------------------
        // 1. Large Crescent Planet on Upper-Left
        const p1X = width * (isNarrow ? 0.16 : 0.15) + currentParallaxX * 0.32;
        const p1Y = height * 0.22 + currentParallaxY * 0.32;
        const p1Radius = minDim * (isNarrow ? 0.18 : 0.21);

        ctx.save();
        // Atmosphere outer rim
        const p1AtmGrad = ctx.createRadialGradient(
          p1X,
          p1Y,
          p1Radius * 0.92,
          p1X,
          p1Y,
          p1Radius * 1.15
        );
        p1AtmGrad.addColorStop(0, 'rgba(56, 189, 248, 0.65)');
        p1AtmGrad.addColorStop(0.3, 'rgba(37, 99, 235, 0.35)');
        p1AtmGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.beginPath();
        ctx.arc(p1X, p1Y, p1Radius * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = p1AtmGrad;
        ctx.fill();

        // Dark planet body
        ctx.beginPath();
        ctx.arc(p1X, p1Y, p1Radius, 0, Math.PI * 2);
        ctx.fillStyle = '#020612';
        ctx.fill();

        // Crescent limb facing sun (sun is at center)
        ctx.save();
        ctx.clip();
        const p1LimbGrad = ctx.createRadialGradient(
          p1X + p1Radius * 0.6,
          p1Y + p1Radius * 0.35,
          p1Radius * 0.2,
          p1X,
          p1Y,
          p1Radius
        );
        p1LimbGrad.addColorStop(0, '#030818');
        p1LimbGrad.addColorStop(0.7, '#082f49');
        p1LimbGrad.addColorStop(0.92, 'rgba(56, 189, 248, 0.7)');
        p1LimbGrad.addColorStop(1, 'rgba(224, 242, 254, 0.9)');
        ctx.fillStyle = p1LimbGrad;
        ctx.fillRect(p1X - p1Radius, p1Y - p1Radius, p1Radius * 2, p1Radius * 2);

        // Planet dark clouds/atmosphere arc
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.12)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(p1X, p1Y, p1Radius * 0.92, 0.2, 1.4);
        ctx.stroke();

        ctx.restore(); // unclip p1

        // Orbiting tiny moon next to planet 1
        const moon1X = p1X + p1Radius * 1.18;
        const moon1Y = p1Y + p1Radius * 0.28;
        const moon1R = p1Radius * 0.14;

        ctx.beginPath();
        ctx.arc(moon1X, moon1Y, moon1R, 0, Math.PI * 2);
        ctx.fillStyle = '#030712';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const moonLimb = ctx.createLinearGradient(moon1X - moon1R, moon1Y, moon1X + moon1R, moon1Y);
        moonLimb.addColorStop(0.2, 'rgba(0,0,0,0)');
        moonLimb.addColorStop(0.85, 'rgba(56, 189, 248, 0.6)');
        moonLimb.addColorStop(1, 'rgba(255, 255, 255, 0.85)');
        ctx.beginPath();
        ctx.arc(moon1X, moon1Y, moon1R, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fillStyle = moonLimb;
        ctx.fill();

        ctx.restore();

        // 2. Right Orbit Rocky Exoplanet Sphere (as in img 4.jpeg upper right near orbit)
        const p2X = width * (isNarrow ? 0.78 : 0.74) + currentParallaxX * 0.24;
        const p2Y = height * 0.38 + currentParallaxY * 0.24;
        const p2Radius = minDim * 0.048;

        ctx.save();
        // Atmospheric glow
        ctx.beginPath();
        ctx.arc(p2X, p2Y, p2Radius * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
        ctx.fill();

        // Rocky dark body
        ctx.beginPath();
        ctx.arc(p2X, p2Y, p2Radius, 0, Math.PI * 2);
        ctx.fillStyle = '#060b18';
        ctx.fill();

        // Sunlit rim (facing center-left towards sun)
        const p2Rim = ctx.createRadialGradient(
          p2X - p2Radius * 0.5,
          p2Y,
          p2Radius * 0.1,
          p2X,
          p2Y,
          p2Radius
        );
        p2Rim.addColorStop(0, 'rgba(224, 242, 254, 0.65)');
        p2Rim.addColorStop(0.3, 'rgba(56, 189, 248, 0.45)');
        p2Rim.addColorStop(0.85, '#040816');
        p2Rim.addColorStop(1, '#02040c');
        ctx.fillStyle = p2Rim;
        ctx.beginPath();
        ctx.arc(p2X, p2Y, p2Radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // -------------------------------------------------------------
        // F. CENTRAL GLOWING SUN / CORE STAR (Exact match to img 4.jpeg)
        // Brilliant radiant golden stellar core with corona and solar rays
        // -------------------------------------------------------------
        const sunRadius = minDim * (isNarrow ? 0.052 : 0.046);
        const sunPulse = shouldReduceMotion ? 1 : 0.96 + 0.04 * Math.sin(time * 2.2);

        ctx.save();
        // 1. Ambient Warm Golden Solar Halo (Extends far outwards)
        const sunOuterHalo = ctx.createRadialGradient(
          sunCenterX,
          sunCenterY,
          sunRadius * 0.4,
          sunCenterX,
          sunCenterY,
          sunRadius * 6.5 * sunPulse
        );
        sunOuterHalo.addColorStop(0, 'rgba(251, 191, 36, 0.55)'); // Amber gold
        sunOuterHalo.addColorStop(0.2, 'rgba(245, 158, 11, 0.35)');
        sunOuterHalo.addColorStop(0.55, 'rgba(217, 119, 6, 0.14)');
        sunOuterHalo.addColorStop(0.85, 'rgba(180, 83, 9, 0.04)');
        sunOuterHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(sunCenterX, sunCenterY, sunRadius * 6.5 * sunPulse, 0, Math.PI * 2);
        ctx.fillStyle = sunOuterHalo;
        ctx.fill();

        // 2. Solar Flare Rays (Dynamic radiating rays)
        const rayCount = 14;
        const rayRot = shouldReduceMotion ? 0 : time * 0.06;
        for (let r = 0; r < rayCount; r++) {
          const angle = (r / rayCount) * Math.PI * 2 + rayRot;
          const rayLen = sunRadius * (2.8 + 0.8 * Math.sin(time * 3 + r * 1.5));
          const rayWidth = (Math.PI * 2) / (rayCount * 3.5);

          ctx.beginPath();
          ctx.moveTo(sunCenterX, sunCenterY);
          ctx.arc(sunCenterX, sunCenterY, rayLen, angle - rayWidth, angle + rayWidth);
          ctx.closePath();

          const rayGrad = ctx.createRadialGradient(
            sunCenterX,
            sunCenterY,
            sunRadius * 0.8,
            sunCenterX,
            sunCenterY,
            rayLen
          );
          rayGrad.addColorStop(0, 'rgba(254, 240, 138, 0.35)');
          rayGrad.addColorStop(0.4, 'rgba(245, 158, 11, 0.18)');
          rayGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
          ctx.fillStyle = rayGrad;
          ctx.fill();
        }

        // 3. Middle Coronal Flare (Fiery plasma ring)
        const sunCorona = ctx.createRadialGradient(
          sunCenterX,
          sunCenterY,
          sunRadius * 0.6,
          sunCenterX,
          sunCenterY,
          sunRadius * 2.4 * sunPulse
        );
        sunCorona.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        sunCorona.addColorStop(0.2, 'rgba(254, 240, 138, 0.9)');
        sunCorona.addColorStop(0.5, 'rgba(245, 158, 11, 0.75)');
        sunCorona.addColorStop(0.8, 'rgba(217, 119, 6, 0.4)');
        sunCorona.addColorStop(1, 'rgba(180, 83, 9, 0)');

        ctx.beginPath();
        ctx.arc(sunCenterX, sunCenterY, sunRadius * 2.4 * sunPulse, 0, Math.PI * 2);
        ctx.fillStyle = sunCorona;
        ctx.fill();

        // 4. White-Hot Stellar Core with Plasma Granulation
        ctx.beginPath();
        ctx.arc(sunCenterX, sunCenterY, sunRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Inner solar photosphere texture
        const sunCore = ctx.createRadialGradient(
          sunCenterX - sunRadius * 0.2,
          sunCenterY - sunRadius * 0.2,
          0,
          sunCenterX,
          sunCenterY,
          sunRadius
        );
        sunCore.addColorStop(0, '#ffffff');
        sunCore.addColorStop(0.3, '#fef08a');
        sunCore.addColorStop(0.7, '#fbbf24');
        sunCore.addColorStop(1, '#f59e0b');
        ctx.fillStyle = sunCore;
        ctx.beginPath();
        ctx.arc(sunCenterX, sunCenterY, sunRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // -------------------------------------------------------------
        // G. SCI-FI HUD & TELEMETRY LABELS (Exact match to img 4.jpeg)
        // -------------------------------------------------------------
        ctx.save();
        ctx.font = `600 ${Math.max(10, minDim * 0.012)}px 'SF Mono', 'Courier New', monospace`;
        ctx.letterSpacing = '3px';

        // 1. Left Telemetry: IDEAS / ORBIT / REALITY
        const hudLeftX = width * (isNarrow ? 0.05 : 0.065) + currentParallaxX * 0.3;
        const hudLeftY = height * 0.28 + currentParallaxY * 0.3;

        ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
        ctx.textAlign = 'left';
        ctx.fillText('IDEAS', hudLeftX, hudLeftY);
        ctx.fillText('ORBIT', hudLeftX, hudLeftY + 16);
        ctx.fillText('REALITY', hudLeftX, hudLeftY + 32);

        // Subtle left bracket
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(hudLeftX - 8, hudLeftY - 10);
        ctx.lineTo(hudLeftX - 14, hudLeftY - 10);
        ctx.lineTo(hudLeftX - 14, hudLeftY + 36);
        ctx.lineTo(hudLeftX - 8, hudLeftY + 36);
        ctx.stroke();

        // 2. Waypoint: EXPLORE (Near left orbit)
        const expX = width * (isNarrow ? 0.24 : 0.25) + currentParallaxX * 0.28;
        const expY = height * 0.38 + currentParallaxY * 0.28;
        ctx.fillStyle = 'rgba(147, 197, 253, 0.85)';
        ctx.textAlign = 'center';
        ctx.fillText('EXPLORE', expX, expY);

        // Marker dot
        ctx.beginPath();
        ctx.arc(expX - 44, expY - 3, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        // 3. Waypoint: DEVELOP (Near right orbit)
        const devX = width * (isNarrow ? 0.86 : 0.88) + currentParallaxX * 0.28;
        const devY = height * 0.35 + currentParallaxY * 0.28;
        ctx.fillStyle = 'rgba(147, 197, 253, 0.85)';
        ctx.textAlign = 'right';
        ctx.fillText('DEVELOP', devX, devY);

        ctx.beginPath();
        ctx.arc(devX - 68, devY - 3, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();

        // 4. Waypoint: IMPACT (Lower right orbit)
        const impX = width * (isNarrow ? 0.9 : 0.92) + currentParallaxX * 0.26;
        const impY = height * 0.78 + currentParallaxY * 0.26;
        ctx.fillStyle = 'rgba(147, 197, 253, 0.75)';
        ctx.textAlign = 'right';
        ctx.fillText('IMPACT', impX, impY);

        // 5. Upper-Right Stack: PLAN / BUILD / LAUNCH / REPEAT
        const hudRightX = width * (isNarrow ? 0.94 : 0.93) + currentParallaxX * 0.32;
        const hudRightY = height * 0.18 + currentParallaxY * 0.32;

        ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
        ctx.textAlign = 'right';
        ctx.fillText('PLAN', hudRightX, hudRightY);
        ctx.fillText('BUILD', hudRightX, hudRightY + 16);
        ctx.fillText('LAUNCH', hudRightX, hudRightY + 32);
        ctx.fillText('REPEAT', hudRightX, hudRightY + 48);

        ctx.restore();

        // -------------------------------------------------------------
        // H. 3D ASTEROIDS (Foreground clusters & belt)
        // -------------------------------------------------------------
        asteroids.forEach((ast) => {
          if (!shouldReduceMotion) {
            ast.x += ast.vx * dt * 60;
            ast.y += ast.vy * dt * 60;
            ast.rotation += ast.rotSpeed * dt * 60;
          }

          const parallaxMult = ast.layer === 2 ? 0.75 : 0.4;
          const ax = ast.x * width + currentParallaxX * parallaxMult;
          const ay = ast.y * height + currentParallaxY * parallaxMult;

          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(ast.rotation);

          // Draw Asteroid Silhouette
          ctx.beginPath();
          const v0 = ast.vertices[0];
          ctx.moveTo(Math.cos(v0.angle) * v0.r, Math.sin(v0.angle) * v0.r);

          for (let v = 1; v < ast.vertices.length; v++) {
            const vert = ast.vertices[v];
            ctx.lineTo(Math.cos(vert.angle) * vert.r, Math.sin(vert.angle) * vert.r);
          }
          ctx.closePath();

          // Dark rocky base
          ctx.fillStyle = ast.layer === 2 ? '#070b16' : '#040710';
          ctx.fill();

          // Chiseled lighting facets across asteroid (directional light from Sun at center)
          const rockGrad = ctx.createLinearGradient(
            Math.cos(ast.lightAngle) * ast.baseRadius,
            Math.sin(ast.lightAngle) * ast.baseRadius,
            -Math.cos(ast.lightAngle) * ast.baseRadius,
            -Math.sin(ast.lightAngle) * ast.baseRadius
          );
          rockGrad.addColorStop(0, 'rgba(186, 230, 253, 0.45)');
          rockGrad.addColorStop(0.35, 'rgba(30, 41, 59, 0.6)');
          rockGrad.addColorStop(1, 'rgba(2, 4, 10, 0.95)');

          ctx.fillStyle = rockGrad;
          ctx.fill();

          // Specular cyan-blue edge rim on illuminated facets
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = ast.layer === 2 ? 1.6 : 1.0;
          ctx.stroke();

          ctx.restore();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      io.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ willChange: 'transform' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
};
