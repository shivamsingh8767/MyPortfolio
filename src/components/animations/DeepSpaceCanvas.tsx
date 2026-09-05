import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface DeepSpaceCanvasProps {
  className?: string;
}

interface Star {
  x: number; // 0 to 1 normalized
  y: number; // 0 to 1 normalized
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
  depth: number; // 1 = far, 2 = mid, 3 = near (for parallax)
}

interface DistantGalaxy {
  x: number; // 0 to 1 normalized
  y: number; // 0 to 1 normalized
  radiusX: number;
  radiusY: number;
  angle: number; // radians
  colorCore: string;
  colorOuter: string;
  opacity: number;
}

interface CosmicDustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  maxOpacity: number;
  life: number;
  maxLife: number;
  color: string;
}

export const DeepSpaceCanvas: React.FC<DeepSpaceCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [webGlSupported, setWebGlSupported] = useState<boolean>(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Overlay 2D Context for stars, galaxies, floating dust, and shooting stars
    const oCtx = overlayCanvas ? overlayCanvas.getContext('2d') : null;

    // -------------------------------------------------------------
    // 1. STARFIELD INITIALIZATION (Astronomical spectral classes)
    // -------------------------------------------------------------
    const starColors = [
      'rgba(219, 234, 254, ', // 50% Pale Blue-White (Class O/B)
      'rgba(248, 250, 252, ', // 30% Pure White (Class A)
      'rgba(238, 242, 255, ', // 12% Light Indigo
      'rgba(254, 243, 199, ', // 8% Warm Pale Gold (Class G)
    ];

    const starCount = shouldReduceMotion ? 120 : 340;
    const stars: Star[] = [];

    for (let i = 0; i < starCount; i++) {
      const depthTier = Math.random();
      let depth = 1;
      let size = 0.5 + Math.random() * 0.5;
      let baseAlpha = 0.25 + Math.random() * 0.45;

      if (depthTier > 0.88) {
        depth = 3; // Closer prominent stars with diffraction halo
        size = 1.2 + Math.random() * 0.8;
        baseAlpha = 0.6 + Math.random() * 0.38;
      } else if (depthTier > 0.55) {
        depth = 2; // Mid-distance stars
        size = 0.8 + Math.random() * 0.5;
        baseAlpha = 0.4 + Math.random() * 0.35;
      }

      stars.push({
        x: Math.random(),
        y: Math.random(),
        size,
        baseAlpha,
        twinkleSpeed: 0.8 + Math.random() * 2.2,
        twinklePhase: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        depth,
      });
    }

    // -------------------------------------------------------------
    // 2. DISTANT DEEP-SKY GALAXIES (Hubble Deep Field style)
    // -------------------------------------------------------------
    const galaxies: DistantGalaxy[] = [
      {
        x: 0.14,
        y: 0.24,
        radiusX: 52,
        radiusY: 20,
        angle: -0.42,
        colorCore: 'rgba(243, 232, 255, 0.25)',
        colorOuter: 'rgba(147, 51, 234, 0.08)',
        opacity: 0.85,
      },
      {
        x: 0.84,
        y: 0.68,
        radiusX: 44,
        radiusY: 18,
        angle: 0.58,
        colorCore: 'rgba(224, 231, 255, 0.22)',
        colorOuter: 'rgba(59, 130, 246, 0.07)',
        opacity: 0.85,
      },
      {
        x: 0.72,
        y: 0.16,
        radiusX: 30,
        radiusY: 25,
        angle: 0.15,
        colorCore: 'rgba(254, 243, 199, 0.18)',
        colorOuter: 'rgba(217, 119, 6, 0.05)',
        opacity: 0.75,
      },
    ];

    // -------------------------------------------------------------
    // 3. FLOATING COSMIC DUST MICRO-PARTICLES
    // -------------------------------------------------------------
    const dustParticles: CosmicDustParticle[] = [];
    const dustCount = shouldReduceMotion ? 12 : 42;

    for (let i = 0; i < dustCount; i++) {
      dustParticles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00003,
        vy: (Math.random() - 0.5) * 0.00003,
        size: 0.8 + Math.random() * 1.6,
        alpha: 0.2 + Math.random() * 0.45,
        color: Math.random() > 0.55 ? 'rgba(167, 139, 250, ' : 'rgba(56, 189, 248, ',
      });
    }

    // -------------------------------------------------------------
    // 4. OCCASIONAL SHOOTING STARS (Slow astronomical meteors)
    // -------------------------------------------------------------
    const activeMeteors: ShootingStar[] = [];
    let nextMeteorTimer = 4.0 + Math.random() * 5.0;

    const spawnMeteor = (w: number, h: number) => {
      if (shouldReduceMotion) return;
      const startX = (0.2 + Math.random() * 0.65) * w;
      const startY = (0.04 + Math.random() * 0.45) * h;
      const angle = Math.PI * (0.68 + Math.random() * 0.18);
      const speed = 240 + Math.random() * 120;
      const length = 55 + Math.random() * 65;
      const maxLife = 1.2 + Math.random() * 0.8;

      activeMeteors.push({
        x: startX,
        y: startY,
        length,
        speed,
        angle,
        opacity: 0,
        maxOpacity: 0.5 + Math.random() * 0.35,
        life: 0,
        maxLife,
        color: Math.random() > 0.35 ? 'rgba(224, 231, 255, ' : 'rgba(192, 132, 252, ',
      });
    };

    // -------------------------------------------------------------
    // 5. WEBGL VOLUMETRIC COSMIC NEBULA SHADER
    // Authentic multi-octave domain-warped fractal nebula gas clouds:
    // - Ionized Hydrogen (H-Alpha): deep magenta, crimson, rose filaments
    // - Oxygen-III ([O III]): electric violet, deep sapphire blue, cyan dust
    // - Dark interstellar absorption dust lanes weaving through luminous gas
    // - Warm embedded protostellar ionization knots
    // -------------------------------------------------------------
    const gl = (canvas.getContext('webgl2', {
      alpha: false,
      depth: false,
      stencil: false,
      antialias: false,
      powerPreference: 'high-performance',
    }) ||
      canvas.getContext('webgl', {
        alpha: false,
        depth: false,
        stencil: false,
        antialias: false,
        powerPreference: 'high-performance',
      })) as WebGLRenderingContext | WebGL2RenderingContext | null;

    if (!gl) {
      setWebGlSupported(false);
      return;
    }

    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = (a_position + 1.0) * 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentShaderSource = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
      #else
        precision mediump float;
      #endif

      varying vec2 v_uv;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_parallax;
      uniform float u_reduced_motion;

      // Pseudo-random noise
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // Fractional Brownian Motion (5 octaves)
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(cos(0.52), sin(0.52), -sin(0.52), cos(0.52));
        for (int i = 0; i < 5; ++i) {
          v += a * noise(p);
          p = rot * p * 2.05 + vec2(12.5);
          a *= 0.5;
        }
        return v;
      }

      // Domain-warped cosmic turbulence: simulates authentic fluidic nebula gas clouds
      float domainWarpNebula(vec2 p, float t, out vec2 q, out vec2 r) {
        q = vec2(
          fbm(p + vec2(0.0, 0.0) + vec2(t * 0.012, t * 0.008)),
          fbm(p + vec2(5.2, 1.3) - vec2(t * 0.009, t * 0.011))
        );

        r = vec2(
          fbm(p + 4.0 * q + vec2(1.7, 9.2) + vec2(t * 0.015, -t * 0.008)),
          fbm(p + 4.0 * q + vec2(8.3, 2.8) - vec2(t * 0.007, t * 0.014))
        );

        return fbm(p + 4.0 * r);
      }

      void main() {
        vec2 uv = v_uv;
        vec2 aspect = vec2(u_resolution.x / min(u_resolution.x, u_resolution.y),
                           u_resolution.y / min(u_resolution.x, u_resolution.y));

        vec2 p = (uv - 0.5) * aspect;

        // Apply gentle parallax offset
        p += u_parallax * 0.035;

        float t = u_reduced_motion > 0.5 ? 4.0 : u_time * 0.08;

        // Base coordinate scale for broad, sweeping nebula gas filaments
        vec2 nebCoord = p * 1.35 + vec2(0.3, -0.15);

        vec2 q, r;
        float nebDensity = domainWarpNebula(nebCoord, t, q, r);

        // -------------------------------------------------------------
        // NEBULA SPECTRAL PALETTE:
        // - Deep vacuum base: #020308
        // - Ionized Hydrogen-Alpha: Rich Magenta / Rose / Crimson
        // - Oxygen-III ([O III]): Luminous Electric Violet / Indigo / Cyan
        // - Reflection Dust: Soft Twilight Blue
        // - Dark Interstellar Absorption Dust Lanes
        // -------------------------------------------------------------
        vec3 colSpaceVoid = vec3(0.012, 0.015, 0.032);       // Deep navy vacuum
        vec3 colVioletCore = vec3(0.38, 0.12, 0.72);      // Cosmic deep violet
        vec3 colHydrogenAlpha = vec3(0.68, 0.14, 0.48);   // Ionized H-alpha magenta/rose
        vec3 colOxygenCyan = vec3(0.08, 0.42, 0.65);      // O-III cyan/deep teal
        vec3 colElectricBlue = vec3(0.18, 0.28, 0.85);    // Deep interstellar sapphire
        vec3 colHotProtostar = vec3(0.92, 0.88, 1.0);     // Hot ionizing stellar nursery

        // Primary volumetric cloud formation
        float cloudShape1 = pow(nebDensity, 1.8);
        float cloudShape2 = pow(length(q), 1.5);
        float cloudShape3 = pow(length(r), 1.7);

        // Blend spectral colors across the gas clouds
        vec3 nebulaColor = colSpaceVoid;

        // Violet-Indigo volumetric base
        nebulaColor += colVioletCore * cloudShape1 * 0.65;

        // Swirling magenta/crimson hydrogen filaments
        nebulaColor = mix(nebulaColor, colHydrogenAlpha, cloudShape2 * 0.48);

        // Luminous cyan/sapphire ionization fronts
        nebulaColor = mix(nebulaColor, colOxygenCyan, cloudShape3 * 0.38);
        nebulaColor += colElectricBlue * pow(cloudShape2 * cloudShape3, 1.2) * 0.55;

        // Hot embedded star-forming gas centers (delicate soft glow)
        float hotCore = pow(nebDensity * cloudShape3, 2.8);
        nebulaColor += colHotProtostar * hotCore * 0.42;

        // Dark Interstellar Absorption Dust Lanes:
        // Like the famous dark rifts in the Milky Way & Pillars of Creation,
        // dense dust absorbs the background emission, creating crisp volumetric depth
        float darkDust = fbm(p * 2.8 - vec2(t * 0.02, 0.0) + q * 1.5);
        float dustMask = smoothstep(0.42, 0.75, darkDust);
        nebulaColor = mix(nebulaColor, colSpaceVoid * 0.7, dustMask * 0.45);

        // Vignette & Contrast Control:
        // Ensures the nebula is vibrantly visible across the canvas edges and background
        // while remaining dark enough behind center content for effortless text readability
        float centerDist = length(uv - vec2(0.5, 0.5));
        float readabilityVignette = smoothstep(0.15, 0.85, centerDist);
        nebulaColor = mix(nebulaColor * 0.72, nebulaColor * 1.15, readabilityVignette);

        // Subtle top/bottom edge fade for seamless blending
        float topFade = smoothstep(0.0, 0.12, uv.y);
        float bottomFade = smoothstep(1.0, 0.88, uv.y);
        nebulaColor *= (topFade * bottomFade);

        // Reinhard tone mapping & filmic gamma
        nebulaColor = nebulaColor / (nebulaColor + vec3(1.0));
        nebulaColor = pow(nebulaColor, vec3(0.92));

        gl_FragColor = vec4(nebulaColor, 1.0);
      }
    `;

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('Nebula shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);

    if (!vertexShader || !fragmentShader) {
      setWebGlSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebGlSupported(false);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Nebula shader program link error:', gl.getProgramInfoLog(program));
      setWebGlSupported(false);
      return;
    }

    // Full-screen quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const uResolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const uTimeLoc = gl.getUniformLocation(program, 'u_time');
    const uParallaxLoc = gl.getUniformLocation(program, 'u_parallax');
    const uReducedMotionLoc = gl.getUniformLocation(program, 'u_reduced_motion');

    gl.useProgram(program);

    // Parallax tracking
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 25;
        targetParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // High DPI Resizing
    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.floor(rect.width * dpr);
      height = Math.floor(rect.height * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }

      if (overlayCanvas) {
        if (overlayCanvas.width !== width || overlayCanvas.height !== height) {
          overlayCanvas.width = width;
          overlayCanvas.height = height;
        }
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    handleResize();

    // IntersectionObserver to pause loop when scrolled away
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
    // RENDER OVERLAY (Stars, Galaxies, Dust, Meteors)
    // -------------------------------------------------------------
    const renderOverlay = (w: number, h: number, time: number, dt: number) => {
      if (!oCtx) return;
      oCtx.clearRect(0, 0, w, h);

      // 1. Distant Galaxies
      galaxies.forEach((g) => {
        const gx = g.x * w + currentParallaxX * 0.12;
        const gy = g.y * h + currentParallaxY * 0.12;

        oCtx.save();
        oCtx.translate(gx, gy);
        oCtx.rotate(g.angle);

        const galGrad = oCtx.createRadialGradient(0, 0, 1, 0, 0, g.radiusX);
        galGrad.addColorStop(0, g.colorCore);
        galGrad.addColorStop(0.38, g.colorOuter);
        galGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        oCtx.scale(1, g.radiusY / g.radiusX);
        oCtx.beginPath();
        oCtx.arc(0, 0, g.radiusX, 0, Math.PI * 2);
        oCtx.fillStyle = galGrad;
        oCtx.fill();

        // Galactic Core
        oCtx.beginPath();
        oCtx.arc(0, 0, 2.2, 0, Math.PI * 2);
        oCtx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        oCtx.fill();

        oCtx.restore();
      });

      // 2. Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const parallaxMult = s.depth * 0.32;
        const px = s.x * w + currentParallaxX * parallaxMult;
        const py = s.y * h + currentParallaxY * parallaxMult;

        const twinkle = shouldReduceMotion
          ? 0.85
          : 0.65 + 0.35 * Math.sin(time * s.twinkleSpeed + s.twinklePhase);
        const alpha = s.baseAlpha * twinkle;

        oCtx.beginPath();
        oCtx.arc(px, py, s.size, 0, Math.PI * 2);
        oCtx.fillStyle = `${s.color}${alpha})`;
        oCtx.fill();

        // 4-point subtle diffraction spike for prominent stars
        if (s.depth === 3 && s.size > 1.3) {
          const spike = s.size * 2.8;
          oCtx.strokeStyle = `${s.color}${alpha * 0.3})`;
          oCtx.lineWidth = 0.75;
          oCtx.beginPath();
          oCtx.moveTo(px - spike, py);
          oCtx.lineTo(px + spike, py);
          oCtx.moveTo(px, py - spike);
          oCtx.lineTo(px, py + spike);
          oCtx.stroke();
        }
      }

      // 3. Floating Cosmic Dust
      for (let i = 0; i < dustParticles.length; i++) {
        const dp = dustParticles[i];
        if (!shouldReduceMotion) {
          dp.x += dp.vx * dt * 60;
          dp.y += dp.vy * dt * 60;

          if (dp.x < 0) dp.x += 1;
          if (dp.x > 1) dp.x -= 1;
          if (dp.y < 0) dp.y += 1;
          if (dp.y > 1) dp.y -= 1;
        }

        const dpx = dp.x * w + currentParallaxX * 0.65;
        const dpy = dp.y * h + currentParallaxY * 0.65;
        const pulse = shouldReduceMotion ? 0.7 : 0.7 + 0.3 * Math.sin(time * 1.8 + i);

        oCtx.beginPath();
        oCtx.arc(dpx, dpy, dp.size, 0, Math.PI * 2);
        oCtx.fillStyle = `${dp.color}${dp.alpha * pulse})`;
        oCtx.fill();
      }

      // 4. Occasional Shooting Stars
      if (!shouldReduceMotion) {
        nextMeteorTimer -= dt;
        if (nextMeteorTimer <= 0) {
          spawnMeteor(w, h);
          nextMeteorTimer = 8.0 + Math.random() * 12.0;
        }

        for (let m = activeMeteors.length - 1; m >= 0; m--) {
          const meteor = activeMeteors[m];
          meteor.life += dt;

          const progress = meteor.life / meteor.maxLife;
          if (progress < 0.2) {
            meteor.opacity = (progress / 0.2) * meteor.maxOpacity;
          } else {
            meteor.opacity = (1 - (progress - 0.2) / 0.8) * meteor.maxOpacity;
          }

          const dx = Math.cos(meteor.angle) * meteor.speed * dt;
          const dy = Math.sin(meteor.angle) * meteor.speed * dt;
          meteor.x += dx;
          meteor.y += dy;

          const tailX = meteor.x - Math.cos(meteor.angle) * meteor.length;
          const tailY = meteor.y - Math.sin(meteor.angle) * meteor.length;

          const mGrad = oCtx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
          mGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          mGrad.addColorStop(0.7, `${meteor.color}${meteor.opacity * 0.5})`);
          mGrad.addColorStop(1, `rgba(255, 255, 255, ${meteor.opacity})`);

          oCtx.beginPath();
          oCtx.moveTo(tailX, tailY);
          oCtx.lineTo(meteor.x, meteor.y);
          oCtx.strokeStyle = mGrad;
          oCtx.lineWidth = 1.3;
          oCtx.stroke();

          oCtx.beginPath();
          oCtx.arc(meteor.x, meteor.y, 1.2, 0, Math.PI * 2);
          oCtx.fillStyle = `rgba(255, 255, 255, ${meteor.opacity})`;
          oCtx.fill();

          if (meteor.life >= meteor.maxLife) {
            activeMeteors.splice(m, 1);
          }
        }
      }
    };

    // -------------------------------------------------------------
    // MAIN RENDER LOOP
    // -------------------------------------------------------------
    const render = (now: number) => {
      if (isVisible && width > 0 && height > 0) {
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        const currentTime = (now - startTime) * 0.001;

        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.04;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.04;

        // Draw WebGL Cosmic Volumetric Nebula
        gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
        gl.uniform1f(uTimeLoc, currentTime);
        gl.uniform2f(uParallaxLoc, currentParallaxX, currentParallaxY);
        gl.uniform1f(uReducedMotionLoc, shouldReduceMotion ? 1.0 : 0.0);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // Draw Overlay (Stars, Galaxies, Dust, Shooting Stars)
        if (overlayCanvas) {
          renderOverlay(overlayCanvas.width, overlayCanvas.height, currentTime, dt);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (positionBuffer) gl.deleteBuffer(positionBuffer);
      if (program) gl.deleteProgram(program);
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none ${className}`}
    >
      {webGlSupported ? (
        <>
          {/* WebGL Volumetric Cosmic Nebula Layer */}
          <canvas
            ref={canvasRef}
            className="w-full h-full block will-change-transform"
            style={{ imageRendering: 'auto' }}
          />
          {/* Overlay Canvas: Stars, Galaxies, Cosmic Dust, Meteors */}
          <canvas
            ref={overlayCanvasRef}
            className="w-full h-full absolute inset-0 block pointer-events-none"
            style={{ imageRendering: 'auto' }}
          />
        </>
      ) : (
        /* Astrophysics CSS fallback */
        <div className="absolute inset-0 bg-[#02040b]">
          <div className="absolute top-1/4 left-1/5 w-[600px] h-[600px] bg-purple-900/15 rounded-full blur-[160px]" />
          <div className="absolute bottom-1/4 right-1/5 w-[550px] h-[550px] bg-blue-900/15 rounded-full blur-[160px]" />
        </div>
      )}

      {/* Atmospheric Contrast & Seamless Edge Blends */}
      {/* Seamless transition with bottom of Hero section (#04060c) */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#04060c] via-[#04060c]/70 to-transparent pointer-events-none" />
      {/* Seamless transition into Skills section below */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#03050c] via-[#03050c]/70 to-transparent pointer-events-none" />
      {/* Central Readability Ambient Filter: ensures text & cards have 100% WCAG contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 pointer-events-none" />
    </div>
  );
};
