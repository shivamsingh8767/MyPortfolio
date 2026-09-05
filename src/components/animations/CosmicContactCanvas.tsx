import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface CosmicContactCanvasProps {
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
}

export const CosmicContactCanvas: React.FC<CosmicContactCanvasProps> = ({ className = '' }) => {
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
      targetParallaxX = nx * 20;
      targetParallaxY = ny * 15;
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

    // Intersection Observer
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // -------------------------------------------------------------
    // 1. STARFIELD
    // -------------------------------------------------------------
    const STAR_COUNT = 160;
    const stars: Star[] = [];
    const starColors = [
      'rgba(255, 255, 255, ',
      'rgba(186, 230, 253, ', // Cyan
      'rgba(147, 197, 253, ', // Blue
      'rgba(254, 240, 138, ', // Gold
    ];

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() < 0.88 ? Math.random() * 1.2 + 0.5 : Math.random() * 2.2 + 1.2,
        baseAlpha: Math.random() * 0.55 + 0.25,
        speed: Math.random() * 1.8 + 0.5,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.8 + 0.2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }

    // -------------------------------------------------------------
    // 2. METEORS / SHOOTING STARS
    // -------------------------------------------------------------
    const meteors: Meteor[] = [
      { x: 0.2, y: 0.08, length: 110, speed: 520, angle: Math.PI * 0.28, alpha: 0, active: false },
      { x: 0.45, y: 0.05, length: 130, speed: 640, angle: Math.PI * 0.32, alpha: 0, active: false },
    ];
    let nextMeteorTime = 2.0;

    // -------------------------------------------------------------
    // 3. EARTH CITY LIGHTS (Coordinate points along curvature)
    // -------------------------------------------------------------
    const cityLights: { u: number; v: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 90; i++) {
      cityLights.push({
        u: Math.random() * 0.7 + 0.05, // Fraction along horizon arc
        v: Math.random() * 0.22 + 0.03, // Depth below horizon
        size: Math.random() * 1.6 + 0.8,
        alpha: Math.random() * 0.65 + 0.35,
      });
    }

    // -------------------------------------------------------------
    // ANIMATION LOOP
    // -------------------------------------------------------------
    let startTime = performance.now();
    let lastTime = startTime;

    const render = (now: number) => {
      if (isVisible && width > 0 && height > 0) {
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const time = (now - startTime) * 0.001;

        // Parallax easing
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.04;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.04;

        const minDim = Math.min(width, height);
        const isNarrow = width / minDim < 1.2;

        // -------------------------------------------------------------
        // A. DEEP SPACE VOID WITH NEBULA DUST
        // -------------------------------------------------------------
        const bgGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.4,
          10,
          width * 0.5,
          height * 0.5,
          width * 0.85
        );
        bgGrad.addColorStop(0, '#03081a');
        bgGrad.addColorStop(0.45, '#020512');
        bgGrad.addColorStop(0.8, '#010208');
        bgGrad.addColorStop(1, '#000104');

        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Cosmic Blue Nebula Glow in Center & Upper Right
        const nebGrad = ctx.createRadialGradient(
          width * 0.8,
          height * 0.25,
          10,
          width * 0.8,
          height * 0.25,
          minDim * 0.6
        );
        nebGrad.addColorStop(0, 'rgba(30, 58, 138, 0.22)');
        nebGrad.addColorStop(0.5, 'rgba(14, 165, 233, 0.08)');
        nebGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebGrad;
        ctx.fillRect(0, 0, width, height);

        // -------------------------------------------------------------
        // B. STARFIELD
        // -------------------------------------------------------------
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const px = s.x * width + currentParallaxX * s.depth * 0.3;
          const py = s.y * height + currentParallaxY * s.depth * 0.3;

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
        // C. METEOR STREAKS
        // -------------------------------------------------------------
        if (!shouldReduceMotion) {
          if (time > nextMeteorTime) {
            const m = meteors[Math.floor(Math.random() * meteors.length)];
            if (!m.active) {
              m.active = true;
              m.alpha = 1;
              m.x = 0.1 + Math.random() * 0.4;
              m.y = 0.02 + Math.random() * 0.12;
              m.speed = 480 + Math.random() * 220;
              m.length = 90 + Math.random() * 70;
            }
            nextMeteorTime = time + 3.2 + Math.random() * 4.0;
          }

          meteors.forEach((m) => {
            if (m.active) {
              const dx = Math.cos(m.angle) * m.speed * dt;
              const dy = Math.sin(m.angle) * m.speed * dt;
              m.x += dx / width;
              m.y += dy / height;
              m.alpha -= dt * 1.5;

              if (m.alpha <= 0 || m.x > 1 || m.y > 1) {
                m.active = false;
              } else {
                const sx = m.x * width;
                const sy = m.y * height;
                const ex = sx - Math.cos(m.angle) * m.length;
                const ey = sy - Math.sin(m.angle) * m.length;

                const grad = ctx.createLinearGradient(sx, sy, ex, ey);
                grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha * 0.95})`);
                grad.addColorStop(0.25, `rgba(56, 189, 248, ${m.alpha * 0.7})`);
                grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(ex, ey);
                ctx.stroke();
              }
            }
          });
        }

        // -------------------------------------------------------------
        // D. PLANET EARTH SUNRISE HORIZON (Left & Center Curve)
        // Matching img 5.jpeg: Curving planetary horizon with intense sunrise
        // -------------------------------------------------------------
        const earthCenterX = width * (isNarrow ? 0.25 : 0.22) + currentParallaxX * 0.18;
        const earthCenterY = height * 1.62 + currentParallaxY * 0.18;
        const earthRadius = minDim * (isNarrow ? 1.45 : 1.35);

        // Calculate horizon intersection
        // 1. Atmosphere Rayleigh scattering outer rim (Cyan-Blue)
        ctx.save();
        const atmGlow = ctx.createRadialGradient(
          earthCenterX,
          earthCenterY,
          earthRadius * 0.96,
          earthCenterX,
          earthCenterY,
          earthRadius * 1.14
        );
        atmGlow.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
        atmGlow.addColorStop(0.3, 'rgba(37, 99, 235, 0.28)');
        atmGlow.addColorStop(0.65, 'rgba(14, 165, 233, 0.12)');
        atmGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius * 1.14, 0, Math.PI * 2);
        ctx.fillStyle = atmGlow;
        ctx.fill();

        // 2. Brilliant Golden Sunrise Flare on Horizon (Matching img 5.jpeg left/center)
        const sunriseX = earthCenterX + earthRadius * Math.cos(-Math.PI * 0.42);
        const sunriseY = earthCenterY + earthRadius * Math.sin(-Math.PI * 0.42);

        const sunriseFlare = ctx.createRadialGradient(
          sunriseX,
          sunriseY,
          10,
          sunriseX,
          sunriseY,
          minDim * 0.55
        );
        sunriseFlare.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        sunriseFlare.addColorStop(0.12, 'rgba(254, 240, 138, 0.85)'); // Warm yellow
        sunriseFlare.addColorStop(0.3, 'rgba(249, 115, 22, 0.55)'); // Amber orange
        sunriseFlare.addColorStop(0.6, 'rgba(56, 189, 248, 0.2)'); // Cyan blend
        sunriseFlare.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(sunriseX, sunriseY, minDim * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = sunriseFlare;
        ctx.fill();

        // 3. Earth Body
        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#010511';
        ctx.fill();

        // Clip to Earth interior for continents, ocean gradient & city lights
        ctx.save();
        ctx.clip();

        // Dark oceanic curvature gradient
        const earthGrad = ctx.createRadialGradient(
          sunriseX,
          sunriseY,
          10,
          earthCenterX,
          earthCenterY,
          earthRadius
        );
        earthGrad.addColorStop(0, 'rgba(254, 240, 138, 0.45)');
        earthGrad.addColorStop(0.15, 'rgba(249, 115, 22, 0.35)');
        earthGrad.addColorStop(0.4, 'rgba(14, 116, 144, 0.25)');
        earthGrad.addColorStop(0.7, '#02091c');
        earthGrad.addColorStop(1, '#01030b');
        ctx.fillStyle = earthGrad;
        ctx.fillRect(earthCenterX - earthRadius, earthCenterY - earthRadius, earthRadius * 2, earthRadius * 2);

        // Thin radiant edge rim along curvature
        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius * 0.998, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Glowing golden/amber twilight arc on limb
        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius * 0.995, -Math.PI * 0.55, -Math.PI * 0.32);
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.lineWidth = 4.0;
        ctx.stroke();

        // City Lights on night side
        cityLights.forEach((city) => {
          const angle = -Math.PI * 0.5 + (city.u - 0.25) * 0.6;
          const r = earthRadius * (0.97 - city.v * 0.12);
          const cx = earthCenterX + Math.cos(angle) * r;
          const cy = earthCenterY + Math.sin(angle) * r;

          ctx.beginPath();
          ctx.arc(cx, cy, city.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(253, 230, 138, ${city.alpha * 0.75})`;
          ctx.fill();
        });

        ctx.restore(); // unclip Earth
        ctx.restore();

        // -------------------------------------------------------------
        // E. LUMINOUS MOON / CELESTIAL ORB (Upper-Right in img 5.jpeg)
        // -------------------------------------------------------------
        const moonX = width * (isNarrow ? 0.88 : 0.86) + currentParallaxX * 0.24;
        const moonY = height * (isNarrow ? 0.22 : 0.25) + currentParallaxY * 0.24;
        const moonRadius = minDim * (isNarrow ? 0.13 : 0.155);

        ctx.save();
        // Moon atmospheric outer halo
        const moonHalo = ctx.createRadialGradient(
          moonX,
          moonY,
          moonRadius * 0.95,
          moonX,
          moonY,
          moonRadius * 1.35
        );
        moonHalo.addColorStop(0, 'rgba(56, 189, 248, 0.55)');
        moonHalo.addColorStop(0.4, 'rgba(37, 99, 235, 0.28)');
        moonHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(moonX, moonY, moonRadius * 1.35, 0, Math.PI * 2);
        ctx.fillStyle = moonHalo;
        ctx.fill();

        // Moon body
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#020612';
        ctx.fill();

        // Moon crescent light limb (light coming from Earth/sunrise left side)
        ctx.save();
        ctx.clip();

        const moonLimbGrad = ctx.createRadialGradient(
          moonX - moonRadius * 0.65,
          moonY,
          moonRadius * 0.15,
          moonX,
          moonY,
          moonRadius
        );
        moonLimbGrad.addColorStop(0, 'rgba(240, 249, 255, 0.95)');
        moonLimbGrad.addColorStop(0.3, 'rgba(56, 189, 248, 0.7)');
        moonLimbGrad.addColorStop(0.7, '#040b1e');
        moonLimbGrad.addColorStop(1, '#01040d');

        ctx.fillStyle = moonLimbGrad;
        ctx.fillRect(moonX - moonRadius, moonY - moonRadius, moonRadius * 2, moonRadius * 2);

        // Crater texture details
        const craters = [
          { dx: -0.2, dy: -0.15, r: 0.18, a: 0.25 },
          { dx: -0.35, dy: 0.2, r: 0.14, a: 0.3 },
          { dx: 0.05, dy: 0.3, r: 0.16, a: 0.2 },
          { dx: -0.1, dy: -0.35, r: 0.12, a: 0.28 },
        ];

        craters.forEach((c) => {
          ctx.beginPath();
          ctx.arc(
            moonX + c.dx * moonRadius,
            moonY + c.dy * moonRadius,
            c.r * moonRadius,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(15, 23, 42, ${c.a})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(56, 189, 248, ${c.a * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        ctx.restore(); // unclip moon
        ctx.restore();

        // -------------------------------------------------------------
        // F. FOREGROUND LUNAR / ASTEROID RIDGELINE (Bottom of img 5.jpeg)
        // -------------------------------------------------------------
        const terrainY = height * 0.88 + currentParallaxY * 0.4;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, terrainY + 25);
        ctx.lineTo(width * 0.15, terrainY + 18);
        ctx.lineTo(width * 0.28, terrainY + 32);
        ctx.lineTo(width * 0.45, terrainY + 24);
        ctx.lineTo(width * 0.62, terrainY + 28);
        ctx.lineTo(width * 0.78, terrainY + 14);
        ctx.lineTo(width * 0.9, terrainY + 22);
        ctx.lineTo(width, terrainY + 12);
        ctx.lineTo(width, height);
        ctx.closePath();

        const terrainGrad = ctx.createLinearGradient(0, terrainY, 0, height);
        terrainGrad.addColorStop(0, '#0a0f1d');
        terrainGrad.addColorStop(0.3, '#060914');
        terrainGrad.addColorStop(1, '#020409');
        ctx.fillStyle = terrainGrad;
        ctx.fill();

        // Rocky ridges specular edges
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Chiseled rocks in foreground corners
        const drawRock = (rx: number, ry: number, rw: number, rh: number) => {
          ctx.beginPath();
          ctx.moveTo(rx - rw * 0.5, ry);
          ctx.lineTo(rx - rw * 0.2, ry - rh);
          ctx.lineTo(rx + rw * 0.3, ry - rh * 0.85);
          ctx.lineTo(rx + rw * 0.5, ry);
          ctx.closePath();
          ctx.fillStyle = '#080d1a';
          ctx.fill();
          ctx.strokeStyle = 'rgba(147, 197, 253, 0.4)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        };

        drawRock(width * 0.08, height, minDim * 0.12, minDim * 0.06);
        drawRock(width * 0.22, height, minDim * 0.09, minDim * 0.045);
        drawRock(width * 0.72, height, minDim * 0.14, minDim * 0.065);
        drawRock(width * 0.94, height, minDim * 0.16, minDim * 0.08);

        ctx.restore();

        // -------------------------------------------------------------
        // G. ASTRONAUT FIGURE (Lower Right observing Earth as in img 5.jpeg)
        // High-tech space suit with glowing cyan telemetry ring on backpack
        // -------------------------------------------------------------
        const astroBaseX = width * (isNarrow ? 0.92 : 0.91) + currentParallaxX * 0.45;
        const astroBaseY = height * (isNarrow ? 0.85 : 0.84) + currentParallaxY * 0.45;
        const astroScale = minDim * (isNarrow ? 0.0024 : 0.0028);

        ctx.save();
        ctx.translate(astroBaseX, astroBaseY);
        ctx.scale(astroScale, astroScale);

        // Shadow / base on rock
        ctx.beginPath();
        ctx.ellipse(0, 28, 45, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(2, 6, 18, 0.8)';
        ctx.fill();

        // Astronaut Back / Torso (Facing towards left-center looking at Earth)
        ctx.fillStyle = '#0f172a'; // Deep space suit fabric
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 2.2;

        // Legs / Kneeling or seated posture on moon rocks
        ctx.beginPath();
        ctx.moveTo(-18, 12);
        ctx.quadraticCurveTo(-26, 26, -30, 36);
        ctx.lineTo(-12, 38);
        ctx.lineTo(-4, 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(12, 14);
        ctx.quadraticCurveTo(18, 28, 22, 38);
        ctx.lineTo(34, 36);
        ctx.lineTo(24, 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Torso / Life Support Pack Body
        ctx.beginPath();
        ctx.roundRect(-24, -40, 48, 54, [8, 8, 4, 4]);
        ctx.fillStyle = '#090e1a';
        ctx.fill();
        ctx.stroke();

        // Shoulders and Arms
        ctx.beginPath();
        ctx.ellipse(-26, -26, 12, 16, -0.2, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(26, -26, 12, 16, 0.2, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.stroke();

        // Helmet & Visor
        ctx.beginPath();
        ctx.arc(0, -56, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#0b1120';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Golden Earth Sunrise Reflection on Visor rim (subtle curvature)
        ctx.beginPath();
        ctx.arc(-5, -57, 18, -Math.PI * 0.7, Math.PI * 0.4);
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.65)';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Life-Support Backpack Unit with GLOWING CYAN TELEMETRY RING (Exact match to img 5.jpeg)
        const packX = 0;
        const packY = -18;
        const ringRadius = 14;

        // Outer cyan halo
        const ringGlow = ctx.createRadialGradient(packX, packY, ringRadius * 0.5, packX, packY, ringRadius * 2.5);
        ringGlow.addColorStop(0, 'rgba(56, 189, 248, 0.6)');
        ringGlow.addColorStop(0.5, 'rgba(14, 165, 233, 0.2)');
        ringGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.beginPath();
        ctx.arc(packX, packY, ringRadius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = ringGlow;
        ctx.fill();

        // Electric Cyan Ring (Glowing `O` icon on backpack)
        ctx.beginPath();
        ctx.arc(packX, packY, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3.2;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.shadowBlur = 0; // reset shadow

        ctx.restore();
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
