import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface CosmicSkillsCanvasProps {
  className?: string;
}

// Constellation Star Node
interface ConstellationNode {
  id: string;
  x: number; // normalized 0 to 1
  y: number; // normalized 0 to 1
  size: number;
  brightness: number;
  pulsePhase: number;
  pulseSpeed: number;
  hasSpike?: boolean;
}

// Connection between constellation nodes
interface ConstellationEdge {
  from: string;
  to: string;
  alpha: number;
}

// Light pulse travelling along a constellation line
interface LinePulse {
  edgeIndex: number;
  progress: number; // 0 to 1
  speed: number;
  size: number;
  color: string;
}

// Waypoint text markers matching img 3.jpeg
interface SciFiMarker {
  text: string;
  x: number;
  y: number;
  align: 'left' | 'right' | 'center';
}

// Foreground Floating Asteroid
interface Asteroid {
  x: number; // normalized 0 to 1
  y: number; // normalized 0 to 1
  vx: number;
  vy: number;
  baseRadius: number; // in pixels at standard scale
  vertices: Array<{ angle: number; r: number; normalX: number; normalY: number }>;
  craters: Array<{ x: number; y: number; r: number; depth: number }>;
  rotation: number;
  rotSpeed: number;
  lightAngle: number;
  layer: number; // 1 = background, 2 = foreground
}

export const CosmicSkillsCanvas: React.FC<CosmicSkillsCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // -------------------------------------------------------------
    // 1. STARFIELD INITIALIZATION (Hundreds of stars, multi-tier)
    // -------------------------------------------------------------
    const starCount = shouldReduceMotion ? 120 : 320;
    const stars: Array<{
      x: number;
      y: number;
      size: number;
      baseAlpha: number;
      speed: number;
      phase: number;
      color: string;
      depth: number;
    }> = [];

    const starColorPalette = [
      'rgba(224, 242, 254, ', // 60% Electric Ice Blue
      'rgba(248, 250, 252, ', // 25% Pure White
      'rgba(186, 230, 253, ', // 15% Deep Cyan
    ];

    for (let i = 0; i < starCount; i++) {
      const isDistant = Math.random() > 0.2;
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: isDistant ? 0.45 + Math.random() * 0.55 : 1.1 + Math.random() * 0.9,
        baseAlpha: isDistant ? 0.2 + Math.random() * 0.45 : 0.6 + Math.random() * 0.4,
        speed: 0.6 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        color: starColorPalette[Math.floor(Math.random() * starColorPalette.length)],
        depth: isDistant ? 1 : 2,
      });
    }

    // -------------------------------------------------------------
    // 2. CONSTELLATION NETWORK & CELESTIAL COORDINATE GRID
    // Faithfully matching the geometric star web in img 3.jpeg
    // -------------------------------------------------------------
    const nodes: ConstellationNode[] = [
      // Top Left Cluster
      { id: 'tl1', x: 0.08, y: 0.12, size: 2.4, brightness: 0.9, pulsePhase: 0.2, pulseSpeed: 1.2, hasSpike: true },
      { id: 'tl2', x: 0.14, y: 0.16, size: 3.2, brightness: 1.0, pulsePhase: 1.1, pulseSpeed: 0.9, hasSpike: true },
      { id: 'tl3', x: 0.22, y: 0.11, size: 2.2, brightness: 0.8, pulsePhase: 2.3, pulseSpeed: 1.4 },
      { id: 'tl4', x: 0.28, y: 0.18, size: 2.8, brightness: 0.85, pulsePhase: 0.8, pulseSpeed: 1.1 },
      { id: 'tl5', x: 0.18, y: 0.25, size: 2.5, brightness: 0.8, pulsePhase: 3.1, pulseSpeed: 1.3 },
      { id: 'tl6', x: 0.12, y: 0.35, size: 2.1, brightness: 0.75, pulsePhase: 1.7, pulseSpeed: 1.0 },

      // Mid-Top / Center Arch
      { id: 'tc1', x: 0.35, y: 0.22, size: 2.0, brightness: 0.7, pulsePhase: 0.4, pulseSpeed: 1.5 },
      { id: 'tc2', x: 0.42, y: 0.15, size: 2.6, brightness: 0.9, pulsePhase: 2.0, pulseSpeed: 1.2 },
      { id: 'tc3', x: 0.58, y: 0.14, size: 2.4, brightness: 0.85, pulsePhase: 1.4, pulseSpeed: 1.1 },
      { id: 'tc4', x: 0.65, y: 0.20, size: 2.2, brightness: 0.75, pulsePhase: 2.8, pulseSpeed: 1.3 },

      // Top Right Cluster (Build / Upper galaxy area)
      { id: 'tr1', x: 0.76, y: 0.12, size: 2.8, brightness: 0.95, pulsePhase: 0.9, pulseSpeed: 1.0, hasSpike: true },
      { id: 'tr2', x: 0.84, y: 0.18, size: 3.0, brightness: 1.0, pulsePhase: 2.5, pulseSpeed: 1.2, hasSpike: true },
      { id: 'tr3', x: 0.92, y: 0.14, size: 2.4, brightness: 0.8, pulsePhase: 1.8, pulseSpeed: 1.4 },
      { id: 'tr4', x: 0.88, y: 0.26, size: 2.5, brightness: 0.85, pulsePhase: 0.3, pulseSpeed: 1.1 },
      { id: 'tr5', x: 0.80, y: 0.32, size: 2.2, brightness: 0.75, pulsePhase: 3.4, pulseSpeed: 1.2 },

      // Mid-Right Galaxy Bridge
      { id: 'mr1', x: 0.85, y: 0.42, size: 2.0, brightness: 0.7, pulsePhase: 1.2, pulseSpeed: 1.3 },
      { id: 'mr2', x: 0.94, y: 0.48, size: 2.4, brightness: 0.85, pulsePhase: 2.1, pulseSpeed: 1.1 },
      { id: 'mr3', x: 0.88, y: 0.65, size: 2.6, brightness: 0.9, pulsePhase: 0.7, pulseSpeed: 1.0 },

      // Mid-Left Planet Bridge
      { id: 'ml1', x: 0.09, y: 0.50, size: 2.2, brightness: 0.8, pulsePhase: 1.9, pulseSpeed: 1.2 },
      { id: 'ml2', x: 0.15, y: 0.58, size: 2.0, brightness: 0.75, pulsePhase: 2.7, pulseSpeed: 1.4 },
    ];

    const nodeMap = new Map<string, ConstellationNode>();
    nodes.forEach((n) => nodeMap.set(n.id, n));

    const edges: ConstellationEdge[] = [
      // Left cluster connections
      { from: 'tl1', to: 'tl2', alpha: 0.55 },
      { from: 'tl2', to: 'tl3', alpha: 0.5 },
      { from: 'tl2', to: 'tl4', alpha: 0.6 },
      { from: 'tl3', to: 'tl4', alpha: 0.4 },
      { from: 'tl2', to: 'tl5', alpha: 0.5 },
      { from: 'tl5', to: 'tl6', alpha: 0.45 },
      { from: 'tl6', to: 'ml1', alpha: 0.35 },
      { from: 'ml1', to: 'ml2', alpha: 0.4 },

      // Central bridging arcs
      { from: 'tl4', to: 'tc1', alpha: 0.35 },
      { from: 'tc1', to: 'tc2', alpha: 0.4 },
      { from: 'tc2', to: 'tc3', alpha: 0.35 },
      { from: 'tc3', to: 'tc4', alpha: 0.4 },
      { from: 'tc4', to: 'tr1', alpha: 0.35 },

      // Right cluster connections
      { from: 'tr1', to: 'tr2', alpha: 0.6 },
      { from: 'tr2', to: 'tr3', alpha: 0.5 },
      { from: 'tr2', to: 'tr4', alpha: 0.55 },
      { from: 'tr1', to: 'tr5', alpha: 0.45 },
      { from: 'tr4', to: 'tr5', alpha: 0.4 },
      { from: 'tr4', to: 'mr1', alpha: 0.35 },
      { from: 'mr1', to: 'mr2', alpha: 0.45 },
      { from: 'mr1', to: 'mr3', alpha: 0.4 },
    ];

    // Sci-fi Waypoint Markers matching img 3.jpeg
    const sciFiMarkers: SciFiMarker[] = [
      { text: 'EXPLORE', x: 0.18, y: 0.22, align: 'left' },
      { text: 'BUILD', x: 0.86, y: 0.22, align: 'right' },
      { text: 'LEARN', x: 0.10, y: 0.52, align: 'left' },
      { text: 'INNOVATE', x: 0.89, y: 0.69, align: 'right' },
    ];

    // Travelling energy pulses on the constellation lines
    const linePulses: LinePulse[] = [];
    const pulseCount = 7;
    for (let i = 0; i < pulseCount; i++) {
      linePulses.push({
        edgeIndex: Math.floor(Math.random() * edges.length),
        progress: Math.random(),
        speed: 0.25 + Math.random() * 0.35,
        size: 1.8 + Math.random() * 1.4,
        color: Math.random() > 0.4 ? '#38bdf8' : '#ffffff',
      });
    }

    // -------------------------------------------------------------
    // 3. FOREGROUND 3D ROCKY ASTEROIDS (Matching bottom of img 3.jpeg)
    // Procedurally generated realistic faceted boulders with cratering
    // -------------------------------------------------------------
    const createAsteroid = (
      x: number,
      y: number,
      baseRadius: number,
      layer: number,
      vx = 0,
      vy = 0
    ): Asteroid => {
      const vertexCount = 10 + Math.floor(Math.random() * 6);
      const vertices: Array<{ angle: number; r: number; normalX: number; normalY: number }> = [];

      for (let v = 0; v < vertexCount; v++) {
        const angle = (v / vertexCount) * Math.PI * 2;
        // Irregular rocky deformation
        const noise = 0.75 + Math.random() * 0.5;
        const r = baseRadius * noise;
        vertices.push({
          angle,
          r,
          normalX: Math.cos(angle),
          normalY: Math.sin(angle),
        });
      }

      // Procedural micro-craters on the asteroid surface
      const craterCount = 2 + Math.floor(Math.random() * 4);
      const craters: Array<{ x: number; y: number; r: number; depth: number }> = [];
      for (let c = 0; c < craterCount; c++) {
        const dist = Math.random() * (baseRadius * 0.65);
        const a = Math.random() * Math.PI * 2;
        craters.push({
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist,
          r: baseRadius * (0.12 + Math.random() * 0.18),
          depth: 0.3 + Math.random() * 0.5,
        });
      }

      return {
        x,
        y,
        vx,
        vy,
        baseRadius,
        vertices,
        craters,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.003,
        lightAngle: -Math.PI * 0.75, // Light arriving from upper center
        layer,
      };
    };

    // Instantiate field of asteroids matching img 3.jpeg:
    // Clusters along bottom-left, bottom-center, and bottom-right
    const asteroids: Asteroid[] = [
      // Bottom-Left cluster (large rocks rising on the left)
      createAsteroid(0.04, 0.78, 48, 2, 0.00001, -0.000005),
      createAsteroid(0.09, 0.88, 72, 2, 0.000008, 0.000004),
      createAsteroid(0.14, 0.95, 54, 2, -0.000006, -0.000006),
      createAsteroid(0.06, 0.94, 62, 2, 0.000005, 0.000003),
      createAsteroid(0.18, 0.91, 36, 1, 0.000012, -0.000008),
      createAsteroid(0.02, 0.86, 38, 1, -0.000007, 0.000005),

      // Bottom-Center floating rocks
      createAsteroid(0.32, 0.96, 42, 1, 0.000009, -0.000004),
      createAsteroid(0.48, 0.97, 34, 1, -0.000008, 0.000005),
      createAsteroid(0.62, 0.95, 46, 1, 0.000007, -0.000006),

      // Bottom-Right cluster (prominent rocky field)
      createAsteroid(0.74, 0.93, 56, 2, -0.00001, -0.000005),
      createAsteroid(0.82, 0.86, 68, 2, 0.000006, 0.000004),
      createAsteroid(0.88, 0.94, 60, 2, -0.000008, -0.000007),
      createAsteroid(0.79, 0.96, 48, 1, 0.000009, 0.000005),
      createAsteroid(0.95, 0.89, 42, 1, -0.000007, -0.000004),
    ];

    // -------------------------------------------------------------
    // 4. PLANET CITY LIGHTS (Realistic shimmering urban clusters)
    // Distributed on the night side of the giant left planet
    // -------------------------------------------------------------
    const cityLightCount = 85;
    const cityLights: Array<{ rRel: number; theta: number; size: number; alpha: number; flickerSpeed: number }> = [];
    for (let i = 0; i < cityLightCount; i++) {
      cityLights.push({
        rRel: 0.72 + Math.random() * 0.25, // Distance from planet center
        theta: -Math.PI * 0.35 + (Math.random() - 0.5) * 0.9, // Along visible night side
        size: 0.7 + Math.random() * 1.5,
        alpha: 0.35 + Math.random() * 0.55,
        flickerSpeed: 1.5 + Math.random() * 3.5,
      });
    }

    // Parallax tracking
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
        targetParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // High DPI Canvas Resizing
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.floor(rect.width * dpr);
      height = Math.floor(rect.height * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    handleResize();

    // IntersectionObserver to pause loop when out of viewport
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let animationFrameId: number;
    let lastTime = performance.now();
    const startTime = performance.now();

    // -------------------------------------------------------------
    // RENDER FUNCTION
    // -------------------------------------------------------------
    const render = (now: number) => {
      if (isVisible && width > 0 && height > 0) {
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const time = (now - startTime) * 0.001;

        // Smooth parallax interpolation
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.04;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.04;

        const minDim = Math.min(width, height);
        const isNarrow = width / minDim < 1.15;

        // -------------------------------------------------------------
        // A. DEEP SPACE VOID FOUNDATION
        // Deep obsidian navy (#02040b to #040817) matching img 3.jpeg
        // -------------------------------------------------------------
        const bgGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.35,
          width * 0.1,
          width * 0.5,
          height * 0.5,
          width * 0.85
        );
        bgGrad.addColorStop(0, '#040b1e');
        bgGrad.addColorStop(0.4, '#030716');
        bgGrad.addColorStop(0.8, '#02040c');
        bgGrad.addColorStop(1, '#010207');

        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Volumetric Blue Nebula Glows (behind planets & center)
        const nebLeft = ctx.createRadialGradient(
          width * 0.08,
          height * 0.42,
          width * 0.05,
          width * 0.08,
          height * 0.42,
          width * 0.45
        );
        nebLeft.addColorStop(0, 'rgba(30, 58, 138, 0.28)'); // deep blue
        nebLeft.addColorStop(0.5, 'rgba(14, 116, 144, 0.12)'); // cyan
        nebLeft.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebLeft;
        ctx.fillRect(0, 0, width, height);

        const nebRight = ctx.createRadialGradient(
          width * 0.92,
          height * 0.58,
          width * 0.05,
          width * 0.92,
          height * 0.58,
          width * 0.4
        );
        nebRight.addColorStop(0, 'rgba(59, 130, 246, 0.22)');
        nebRight.addColorStop(0.6, 'rgba(99, 102, 241, 0.08)');
        nebRight.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebRight;
        ctx.fillRect(0, 0, width, height);

        // -------------------------------------------------------------
        // B. BACKGROUND STARFIELD (Multi-layer twinkling stars)
        // -------------------------------------------------------------
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const parallaxMult = s.depth * 0.25;
          const px = s.x * width + currentParallaxX * parallaxMult;
          const py = s.y * height + currentParallaxY * parallaxMult;

          const twinkle = shouldReduceMotion
            ? 0.8
            : 0.65 + 0.35 * Math.sin(time * s.speed + s.phase);
          const alpha = s.baseAlpha * twinkle;

          ctx.beginPath();
          ctx.arc(px, py, s.size, 0, Math.PI * 2);
          ctx.fillStyle = `${s.color}${alpha})`;
          ctx.fill();
        }

        // -------------------------------------------------------------
        // C. CELESTIAL ORBITAL ARCS (Sweeping elliptical trajectories)
        // -------------------------------------------------------------
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = 1;

        // Big sweeping planetary orbit curve
        ctx.beginPath();
        ctx.ellipse(
          width * 0.5 + currentParallaxX * 0.2,
          height * 0.68 + currentParallaxY * 0.2,
          width * 0.55,
          height * 0.26,
          -0.18,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Secondary orbital ellipse
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.07)';
        ctx.beginPath();
        ctx.ellipse(
          width * 0.48 + currentParallaxX * 0.15,
          height * 0.52 + currentParallaxY * 0.15,
          width * 0.42,
          height * 0.18,
          0.22,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();

        // -------------------------------------------------------------
        // D. CONSTELLATION LINES & STAR NETWORK (Matching img 3.jpeg)
        // -------------------------------------------------------------
        ctx.save();
        const getScreenCoord = (node: ConstellationNode) => {
          return {
            x: node.x * width + currentParallaxX * 0.35,
            y: node.y * height + currentParallaxY * 0.35,
          };
        };

        // Draw connecting constellation lines
        edges.forEach((edge) => {
          const fromNode = nodeMap.get(edge.from);
          const toNode = nodeMap.get(edge.to);
          if (!fromNode || !toNode) return;

          const p1 = getScreenCoord(fromNode);
          const p2 = getScreenCoord(toNode);

          // Subtle breathing brightness
          const pulseEdge = shouldReduceMotion
            ? 1
            : 0.85 + 0.15 * Math.sin(time * 1.8 + fromNode.pulsePhase);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${edge.alpha * 0.45 * pulseEdge})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        });

        // Travelling pulses on constellation lines
        if (!shouldReduceMotion) {
          linePulses.forEach((lp) => {
            const edge = edges[lp.edgeIndex];
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return;

            lp.progress += dt * lp.speed;
            if (lp.progress > 1) {
              lp.progress = 0;
              lp.edgeIndex = Math.floor(Math.random() * edges.length);
            }

            const p1 = getScreenCoord(fromNode);
            const p2 = getScreenCoord(toNode);

            const currX = p1.x + (p2.x - p1.x) * lp.progress;
            const currY = p1.y + (p2.y - p1.y) * lp.progress;

            const pulseAlpha = Math.sin(lp.progress * Math.PI);

            ctx.beginPath();
            ctx.arc(currX, currY, lp.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${pulseAlpha * 0.85})`;
            ctx.fill();

            // Glow halo around pulse
            ctx.beginPath();
            ctx.arc(currX, currY, lp.size * 2.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${pulseAlpha * 0.25})`;
            ctx.fill();
          });
        }

        // Draw constellation star nodes & 4-point cross diffraction spikes
        nodes.forEach((node) => {
          const pos = getScreenCoord(node);
          const pulse = shouldReduceMotion
            ? 1
            : 0.8 + 0.2 * Math.sin(time * node.pulseSpeed + node.pulsePhase);
          const size = node.size * pulse;

          // Star glow halo
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, size * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.fill();

          // Star bright core
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();

          // 4-point cross diffraction spikes for major stars (like in img 3.jpeg)
          if (node.hasSpike) {
            const spikeLen = minDim * 0.024 * pulse;
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(pos.x - spikeLen, pos.y);
            ctx.lineTo(pos.x + spikeLen, pos.y);
            ctx.moveTo(pos.x, pos.y - spikeLen);
            ctx.lineTo(pos.x, pos.y + spikeLen);
            ctx.stroke();

            // Diagonal mini-spikes
            const diagLen = spikeLen * 0.45;
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.4)';
            ctx.beginPath();
            ctx.moveTo(pos.x - diagLen, pos.y - diagLen);
            ctx.lineTo(pos.x + diagLen, pos.y + diagLen);
            ctx.moveTo(pos.x + diagLen, pos.y - diagLen);
            ctx.lineTo(pos.x - diagLen, pos.y + diagLen);
            ctx.stroke();
          }
        });

        // Draw sci-fi waypoint labels: EXPLORE, BUILD, LEARN, INNOVATE
        ctx.font = `600 ${Math.max(10, minDim * 0.012)}px 'SF Mono', 'Courier New', monospace`;
        ctx.letterSpacing = '2px';
        sciFiMarkers.forEach((marker) => {
          const mx = marker.x * width + currentParallaxX * 0.35;
          const my = marker.y * height + currentParallaxY * 0.35;

          ctx.fillStyle = 'rgba(147, 197, 253, 0.65)';
          ctx.textAlign = marker.align;
          ctx.fillText(marker.text, mx, my);
        });

        ctx.restore();

        // -------------------------------------------------------------
        // E. RIGHT SPIRAL GALAXY (Matching img 3.jpeg)
        // Tilted luminous spiral galaxy with brilliant core & swirling dust arms
        // -------------------------------------------------------------
        const galX = width * (isNarrow ? 0.94 : 0.91) + currentParallaxX * 0.2;
        const galY = height * (isNarrow ? 0.58 : 0.56) + currentParallaxY * 0.2;
        const galR = minDim * 0.16;

        ctx.save();
        ctx.translate(galX, galY);
        ctx.rotate(-0.52); // Tilted perspective
        ctx.scale(1.0, 0.42); // Oblique squashing

        // Galactic diffuse halo
        const galGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, galR);
        galGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        galGlow.addColorStop(0.12, 'rgba(191, 219, 254, 0.7)');
        galGlow.addColorStop(0.35, 'rgba(59, 130, 246, 0.35)');
        galGlow.addColorStop(0.7, 'rgba(99, 102, 241, 0.12)');
        galGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(0, 0, galR, 0, Math.PI * 2);
        ctx.fillStyle = galGlow;
        ctx.fill();

        // Swirling Logarithmic Spiral Arms Particles
        const armCount = 2;
        const pointsPerArm = 55;
        const galSpin = shouldReduceMotion ? 0 : time * 0.08;

        for (let a = 0; a < armCount; a++) {
          const armAngleOffset = (a * Math.PI * 2) / armCount + galSpin;
          ctx.beginPath();

          for (let p = 0; p < pointsPerArm; p++) {
            const progress = p / pointsPerArm;
            const rArm = (progress * galR * 0.92) + 4;
            const theta = armAngleOffset + Math.log(rArm) * 2.8;

            const px = Math.cos(theta) * rArm;
            const py = Math.sin(theta) * rArm;

            const armAlpha = (1 - progress) * 0.45;
            ctx.fillStyle = p % 2 === 0 ? `rgba(224, 242, 254, ${armAlpha})` : `rgba(96, 165, 250, ${armAlpha})`;
            ctx.beginPath();
            ctx.arc(px, py, 0.8 + (1 - progress) * 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Galactic Center Super-Luminous Core
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        ctx.restore();

        // -------------------------------------------------------------
        // F. LEFT PLANET & ATMOSPHERE (Realistic Earth-like Globe)
        // Softened brightness, deep oceanic blues, continent silhouettes,
        // gentle wispy cloud swirls, and subtle atmospheric Rayleigh limb
        // -------------------------------------------------------------
        const planetCenterX = width * (isNarrow ? -0.22 : -0.16) + currentParallaxX * 0.3;
        const planetCenterY = height * 0.44 + currentParallaxY * 0.3;
        const planetRadius = minDim * (isNarrow ? 0.72 : 0.65);

        ctx.save();
        // 1. Softened Atmospheric Outer Scattering (Rayleigh scattering halo)
        // Subdued azure & sapphire tones without harsh white glare
        const atmosphereRim = ctx.createRadialGradient(
          planetCenterX,
          planetCenterY,
          planetRadius * 0.97,
          planetCenterX,
          planetCenterY,
          planetRadius * 1.12
        );
        atmosphereRim.addColorStop(0, 'rgba(56, 189, 248, 0.42)'); // Gentle translucent azure rim
        atmosphereRim.addColorStop(0.25, 'rgba(37, 99, 235, 0.28)'); // Royal blue scattering
        atmosphereRim.addColorStop(0.6, 'rgba(30, 58, 138, 0.14)'); // Deep sapphire fade
        atmosphereRim.addColorStop(1, 'rgba(2, 6, 23, 0)'); // Vacuum

        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius * 1.12, 0, Math.PI * 2);
        ctx.fillStyle = atmosphereRim;
        ctx.fill();

        // 2. Earth Surface Disk (Deep Midnight Blue Ocean)
        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#010915'; // Pitch dark night ocean
        ctx.fill();

        // 3. Inner Limb Gradient (Earth-like day/night terminator with deep ocean & subdued limb)
        ctx.save();
        ctx.clip(); // Clip strictly to planet disk

        // Deep oceanic base shading
        const oceanGrad = ctx.createRadialGradient(
          planetCenterX + planetRadius * 0.72,
          planetCenterY,
          planetRadius * 0.35,
          planetCenterX,
          planetCenterY,
          planetRadius
        );
        oceanGrad.addColorStop(0, '#020612'); // Night side
        oceanGrad.addColorStop(0.55, '#04152d'); // Deep twilight ocean
        oceanGrad.addColorStop(0.85, 'rgba(10, 60, 110, 0.6)'); // Blue ocean water
        oceanGrad.addColorStop(0.96, 'rgba(14, 116, 144, 0.45)'); // Turquoise coastal shallows
        oceanGrad.addColorStop(1, 'rgba(125, 211, 252, 0.4)'); // Gentle sunlit atmosphere limb (no glare)

        ctx.fillStyle = oceanGrad;
        ctx.fillRect(
          planetCenterX - planetRadius,
          planetCenterY - planetRadius,
          planetRadius * 2,
          planetRadius * 2
        );

        // 4. Continents & Landmasses Silhouettes (Earth green / ochre shelf hints)
        // Simulated organic continental landmasses near the illuminated terminator
        const drawContinent = (
          relX: number,
          relY: number,
          scaleR: number,
          points: [number, number][],
          fillColor: string
        ) => {
          const cx = planetCenterX + planetRadius * relX;
          const cy = planetCenterY + planetRadius * relY;
          const baseSize = planetRadius * scaleR;

          ctx.beginPath();
          for (let i = 0; i < points.length; i++) {
            const px = cx + points[i][0] * baseSize;
            const py = cy + points[i][1] * baseSize;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fillStyle = fillColor;
          ctx.fill();
        };

        // Continent 1: Northern landmass (Europe / Eurasian landmass hint)
        drawContinent(
          0.72,
          -0.28,
          0.38,
          [
            [-0.4, -0.4],
            [0.1, -0.55],
            [0.45, -0.3],
            [0.55, 0.1],
            [0.2, 0.35],
            [-0.15, 0.4],
            [-0.45, 0.1],
            [-0.3, -0.2],
          ],
          'rgba(16, 85, 68, 0.32)' // Subdued emerald/forest green
        );

        // Continent 2: Equatorial landmass (African continent profile)
        drawContinent(
          0.82,
          0.12,
          0.44,
          [
            [-0.3, -0.45],
            [0.35, -0.35],
            [0.45, 0.05],
            [0.15, 0.48],
            [-0.1, 0.52],
            [-0.22, 0.25],
            [-0.4, -0.1],
          ],
          'rgba(22, 101, 52, 0.28)' // Deep foliage green
        );

        // Continental coastal shallow shelves (Teal / Turquoise coastal glow)
        drawContinent(
          0.74,
          -0.26,
          0.41,
          [
            [-0.45, -0.45],
            [0.15, -0.6],
            [0.52, -0.32],
            [0.6, 0.12],
            [0.22, 0.4],
            [-0.2, 0.44],
            [-0.5, 0.12],
          ],
          'rgba(13, 148, 136, 0.16)' // Cyan coastal shelf
        );

        // 5. Wispy Atmospheric Clouds (Earth storm spirals & cloud bands with soft transparency)
        ctx.save();
        // Cloud band 1 - Northern latitude spiral
        ctx.strokeStyle = 'rgba(240, 249, 255, 0.18)';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius * 0.94, -0.35, 0.25);
        ctx.stroke();

        // Cloud band 2 - Equatorial cyclone swirl
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.14)';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius * 0.86, -0.55, 0.15);
        ctx.stroke();

        // Cloud band 3 - Tropical wisps
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.11)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius * 0.78, -0.2, 0.4);
        ctx.stroke();

        // Swirling storm eddy
        const stormX = planetCenterX + planetRadius * 0.78;
        const stormY = planetCenterY - planetRadius * 0.15;
        const stormGrad = ctx.createRadialGradient(stormX, stormY, 2, stormX, stormY, 28);
        stormGrad.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
        stormGrad.addColorStop(0.5, 'rgba(224, 242, 254, 0.1)');
        stormGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = stormGrad;
        ctx.beginPath();
        ctx.arc(stormX, stormY, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 6. Shimmering Golden Night City Lights (Clustered on night side of Earth)
        cityLights.forEach((city) => {
          const flicker = shouldReduceMotion ? 0.7 : 0.6 + 0.4 * Math.sin(time * city.flickerSpeed + city.theta);
          const cx = planetCenterX + Math.cos(city.theta) * (planetRadius * city.rRel);
          const cy = planetCenterY + Math.sin(city.theta) * (planetRadius * city.rRel);

          ctx.beginPath();
          ctx.arc(cx, cy, city.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(251, 191, 36, ${city.alpha * flicker * 0.75})`;
          ctx.fill();
        });

        // 7. Soft Atmospheric Rim Finish (Smooth translucent boundary, zero white glare)
        const outerGaze = ctx.createRadialGradient(
          planetCenterX,
          planetCenterY,
          planetRadius * 0.94,
          planetCenterX,
          planetCenterY,
          planetRadius
        );
        outerGaze.addColorStop(0, 'rgba(0, 0, 0, 0)');
        outerGaze.addColorStop(0.8, 'rgba(14, 165, 233, 0.15)');
        outerGaze.addColorStop(1, 'rgba(56, 189, 248, 0.28)');
        ctx.fillStyle = outerGaze;
        ctx.beginPath();
        ctx.arc(planetCenterX, planetCenterY, planetRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore(); // Unclip planet

        // 8. Distant Orbiting Moon/Satellite with Softened Tones
        const moonX = planetCenterX + planetRadius * 1.32;
        const moonY = planetCenterY - planetRadius * 0.22;
        const moonR = planetRadius * 0.055;

        // Dark moon body
        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
        ctx.fillStyle = '#040711';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Moon subtle crescent edge (softened)
        const moonRimGrad = ctx.createLinearGradient(moonX - moonR, moonY, moonX + moonR, moonY);
        moonRimGrad.addColorStop(0.3, 'rgba(0,0,0,0)');
        moonRimGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.35)');
        moonRimGrad.addColorStop(1, 'rgba(219, 234, 254, 0.45)');

        ctx.beginPath();
        ctx.arc(moonX, moonY, moonR, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.fillStyle = moonRimGrad;
        ctx.fill();

        ctx.restore();

        // -------------------------------------------------------------
        // G. BOTTOM-RIGHT CURVED CELESTIAL LIMB (Matching img 3.jpeg)
        // Softened glow so bottom text and badges remain crisp
        // -------------------------------------------------------------
        const brPlanetX = width * 1.08 + currentParallaxX * 0.25;
        const brPlanetY = height * 1.05 + currentParallaxY * 0.25;
        const brPlanetR = minDim * 0.45;

        ctx.save();
        const brGlow = ctx.createRadialGradient(
          brPlanetX,
          brPlanetY,
          brPlanetR * 0.94,
          brPlanetX,
          brPlanetY,
          brPlanetR * 1.18
        );
        brGlow.addColorStop(0, 'rgba(37, 99, 235, 0.35)'); // Soft royal blue
        brGlow.addColorStop(0.3, 'rgba(30, 58, 138, 0.18)');
        brGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.beginPath();
        ctx.arc(brPlanetX, brPlanetY, brPlanetR * 1.18, 0, Math.PI * 2);
        ctx.fillStyle = brGlow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(brPlanetX, brPlanetY, brPlanetR, 0, Math.PI * 2);
        ctx.fillStyle = '#020510';
        ctx.fill();
        ctx.restore();

        // -------------------------------------------------------------
        // H. FOREGROUND 3D ROCKY ASTEROIDS (Matching bottom of img 3.jpeg)
        // Drifting & slowly tumbling with directional celestial lighting
        // -------------------------------------------------------------
        asteroids.forEach((ast) => {
          if (!shouldReduceMotion) {
            ast.x += ast.vx * dt * 60;
            ast.y += ast.vy * dt * 60;
            ast.rotation += ast.rotSpeed * dt * 60;
          }

          const parallaxMult = ast.layer === 2 ? 0.75 : 0.45;
          const ax = ast.x * width + currentParallaxX * parallaxMult;
          const ay = ast.y * height + currentParallaxY * parallaxMult;

          ctx.save();
          ctx.translate(ax, ay);
          ctx.rotate(ast.rotation);

          // 1. Draw Asteroid Silhouette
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

          // 2. Chiseled lighting facets across asteroid
          const rockGrad = ctx.createLinearGradient(
            Math.cos(ast.lightAngle) * ast.baseRadius,
            Math.sin(ast.lightAngle) * ast.baseRadius,
            -Math.cos(ast.lightAngle) * ast.baseRadius,
            -Math.sin(ast.lightAngle) * ast.baseRadius
          );
          rockGrad.addColorStop(0, 'rgba(186, 230, 253, 0.45)'); // Specular lit crest
          rockGrad.addColorStop(0.35, 'rgba(30, 41, 59, 0.6)'); // Mid-tone rock
          rockGrad.addColorStop(1, 'rgba(2, 4, 10, 0.95)'); // Deep shadow

          ctx.fillStyle = rockGrad;
          ctx.fill();

          // 3. Specular blue-white edge rim on illuminated facets
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = ast.layer === 2 ? 1.8 : 1.2;
          ctx.stroke();

          // 4. Crater Shadows
          ast.craters.forEach((crater) => {
            const craterGrad = ctx.createRadialGradient(
              crater.x + Math.cos(ast.lightAngle) * crater.r * 0.35,
              crater.y + Math.sin(ast.lightAngle) * crater.r * 0.35,
              crater.r * 0.2,
              crater.x,
              crater.y,
              crater.r
            );
            craterGrad.addColorStop(0, 'rgba(2, 4, 10, 0.9)');
            craterGrad.addColorStop(0.8, 'rgba(15, 23, 42, 0.6)');
            craterGrad.addColorStop(1, 'rgba(147, 197, 253, 0.25)');

            ctx.beginPath();
            ctx.arc(crater.x, crater.y, crater.r, 0, Math.PI * 2);
            ctx.fillStyle = craterGrad;
            ctx.fill();
          });

          ctx.restore();
        });

        // -------------------------------------------------------------
        // I. READABILITY GRADIENT & AMBIENT VIGNETTE
        // Ensures center cards, text, and interactive filters maintain 100% legibility
        // -------------------------------------------------------------
        const centerVignette = ctx.createRadialGradient(
          width * 0.5,
          height * 0.45,
          width * 0.22,
          width * 0.5,
          height * 0.45,
          width * 0.72
        );
        centerVignette.addColorStop(0, 'rgba(2, 4, 12, 0.35)');
        centerVignette.addColorStop(1, 'rgba(2, 4, 12, 0.65)');

        ctx.fillStyle = centerVignette;
        ctx.fillRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block will-change-transform"
        style={{ imageRendering: 'auto' }}
      />
      {/* Top & Bottom seamless gradient blend with neighboring sections */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#03050c] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#02040a] to-transparent pointer-events-none" />
    </div>
  );
};
