import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface BlackHoleCanvasProps {
  className?: string;
}

export const BlackHoleCanvas: React.FC<BlackHoleCanvasProps> = ({ className = '' }) => {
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

    // Overlay 2D context for satellite, spectral laser scan beam, planet, and stellar diffraction spikes
    const oCtx = overlayCanvas ? overlayCanvas.getContext('2d') : null;

    // Relativistic infalling matter particles (magenta, gold, cyan-white)
    interface InfallingParticle {
      r: number;
      theta: number;
      speed: number;
      radialSpeed: number;
      size: number;
      alpha: number;
      hue: 'magenta' | 'gold' | 'cyan' | 'white';
      trail: Array<{ x: number; y: number; alpha: number }>;
    }

    const particles: InfallingParticle[] = [];
    const particleCount = shouldReduceMotion ? 20 : 65;

    for (let i = 0; i < particleCount; i++) {
      const randType = Math.random();
      particles.push({
        r: 0.16 + Math.random() * 0.45,
        theta: Math.random() * Math.PI * 2,
        speed: 0.28 + Math.random() * 0.4,
        radialSpeed: 0.00012 + Math.random() * 0.00028,
        size: 0.8 + Math.random() * 1.6,
        alpha: 0.3 + Math.random() * 0.65,
        hue: randType > 0.55 ? 'magenta' : randType > 0.25 ? 'gold' : randType > 0.1 ? 'cyan' : 'white',
        trail: [],
      });
    }

    // Attempt WebGL context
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

    // Vertex Shader
    const vertexShaderSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = (a_position + 1.0) * 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader reproducing the exact scene from user's reference image:
    // - Tilted elliptical accretion disk with glowing inner white-gold photon ring
    // - Swirling vivid magenta, pink, crimson, and deep violet/purple outer plasma bands
    // - Relativistic energetic polar jet blasting upwards-left with crackling lightning filaments
    // - Pure pitch black event horizon shadow
    // - Purple/magenta deep space cosmic dust clouds and background nebula
    // - Gravitationally deflected stars and Einstein distortion
    const fragmentShaderSource = `
      #ifdef GL_FRAGMENT_PRECISION_HIGH
        precision highp float;
      #else
        precision mediump float;
      #endif

      varying vec2 v_uv;

      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_reduced_motion;

      #define PI 3.14159265359

      // Pseudo-random hash functions
      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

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

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(cos(0.55), sin(0.55), -sin(0.55), cos(0.55));
        for (int i = 0; i < 5; ++i) {
          v += a * noise(p);
          p = rot * p * 2.05 + vec2(10.0);
          a *= 0.5;
        }
        return v;
      }

      // 1D Perlin-like noise for jet lightning tendrils
      float lightningNoise(float x, float t) {
        return sin(x * 14.0 + t * 4.0) * 0.5 +
               sin(x * 32.0 - t * 7.5) * 0.25 +
               sin(x * 68.0 + t * 12.0) * 0.125;
      }

      void main() {
        vec2 uv = v_uv;
        // Aspect-corrected coordinates centered slightly left of middle to match reference framing
        vec2 aspect = vec2(u_resolution.x / min(u_resolution.x, u_resolution.y),
                           u_resolution.y / min(u_resolution.x, u_resolution.y));
        
        // Slight shift so black hole sits in the lower-middle left as in the reference image
        vec2 centerOffset = vec2(-0.06 * aspect.x, -0.04);
        vec2 p = (uv - 0.5) * aspect - centerOffset;

        // Subtle mouse parallax
        vec2 mouseOffset = (u_mouse - 0.5) * 0.04;
        p += mouseOffset;

        float time = u_reduced_motion > 0.5 ? 2.5 : u_time;

        // Rotation of the disk plane: tilted by ~22 degrees counter-clockwise
        float diskAngle = -0.38; // ~ -21.8 degrees tilt
        float cosDA = cos(diskAngle);
        float sinDA = sin(diskAngle);
        mat2 diskRot = mat2(cosDA, -sinDA, sinDA, cosDA);
        vec2 pRot = diskRot * p;

        // Oblique perspective squashing (aspect ratio ~2.4:1)
        float verticalSquash = 2.45;
        vec2 pDisk = vec2(pRot.x, pRot.y * verticalSquash);
        float rDisk = length(pDisk);
        float phiDisk = atan(pDisk.y, pDisk.x);

        // Distance from actual center of black hole
        float rTrue = length(p);

        // Event Horizon Radius (shadow void)
        float isMobile = step(aspect.x, 1.15);
        float rs = mix(0.185, 0.21, isMobile);
        float rsDisk = rs * 1.15; // in disk space

        // -----------------------------------------------------------------
        // 1. COSMIC BACKGROUND: Deep Space, Purple/Magenta Nebulae & Starfield
        // -----------------------------------------------------------------
        // Deflect background coordinates gravitationally
        float deflect = (rs * rs * 1.6) / (rTrue * rTrue + 0.005);
        vec2 pDeflected = p * (1.0 - deflect * 0.35);

        // Purple & Magenta Cosmic Nebulae matching the image (top-right & around jet)
        float nebula1 = fbm(pDeflected * 1.3 + vec2(0.5, -0.3) + vec2(time * 0.003, 0.0));
        float nebula2 = fbm(pDeflected * 2.2 + vec2(-0.8, 0.4) - vec2(0.0, time * 0.004));
        
        vec3 colSpaceVoid = vec3(0.002, 0.003, 0.008);
        vec3 colNebulaViolet = vec3(0.14, 0.03, 0.28) * pow(nebula1, 1.8);
        vec3 colNebulaMagenta = vec3(0.24, 0.02, 0.18) * pow(nebula2, 2.2);
        vec3 colNebulaBlue = vec3(0.03, 0.08, 0.22) * pow(nebula1 * nebula2, 1.5);

        vec3 spaceBg = colSpaceVoid + colNebulaViolet * 0.9 + colNebulaMagenta * 0.8 + colNebulaBlue * 0.6;

        // Starfield with gravitational lens distortion
        vec2 starCoord = pDeflected * 48.0;
        vec2 sGrid = floor(starCoord);
        vec2 sUv = fract(starCoord) - 0.5;
        float sHash = hash21(sGrid);
        if (sHash > 0.93) {
          float sDist = length(sUv);
          float twinkle = 0.65 + 0.35 * sin(time * 3.0 + sHash * 6.28);
          float starBrightness = pow(sHash, 28.0) * twinkle;
          vec3 starColor = mix(vec3(0.6, 0.85, 1.0), vec3(1.0, 0.7, 0.9), sHash);
          spaceBg += starColor * smoothstep(0.09, 0.0, sDist) * starBrightness * 2.2;
        }

        // -----------------------------------------------------------------
        // 2. ACCRETION DISK: Multi-Layered Swirling Rings (Reference Match)
        // - Inner ring: Hot white-gold / fiery orange blazing ring
        // - Mid ring: Vivid swirling magenta / hot pink / crimson filaments
        // - Outer ring: Deep violet / electric purple spiral arms
        // -----------------------------------------------------------------
        float rIn = rsDisk * 0.98;   // Inner photon boundary
        float rMid = rsDisk * 1.55;  // Mid magenta transition
        float rOut = rsDisk * 3.6;   // Outer violet diffuse boundary

        // Differential Keplerian rotation: inner rotates much faster: omega ~ r^-1.45
        float omega = 2.2 / (pow(rDisk / rsDisk, 1.45) + 0.2);
        float swirlAngle = phiDisk - time * 0.45 * omega;

        // Polar logarithmic spiral filaments: r = a * e^(b * theta)
        float spiralArm = sin(phiDisk * 2.0 + swirlAngle * 1.5 - log(rDisk + 0.01) * 8.5);
        vec2 pSwirl = vec2(cos(swirlAngle), sin(swirlAngle)) * (rDisk * 3.8);
        float plasmaTurbulence = fbm(pSwirl + vec2(rDisk * 7.0, swirlAngle * 2.0));

        // Density masks for the 3 distinct radial zones from reference photo
        // Zone A: Blazing Inner White/Amber Ring
        float innerRingDist = abs(rDisk - rsDisk * 1.08);
        float innerRingMask = exp(-innerRingDist * 32.0) * (0.8 + 0.3 * sin(swirlAngle * 4.0));
        
        // Zone B: Vivid Magenta / Pink Mid Disk
        float midDiskMask = smoothstep(rIn * 1.08, rIn * 1.35, rDisk) *
                            smoothstep(rOut * 0.85, rMid * 0.9, rDisk);
        midDiskMask *= (0.65 + 0.45 * plasmaTurbulence + 0.25 * spiralArm);

        // Zone C: Outer Electric Violet / Purple Spiral Arms
        float outerDiskMask = smoothstep(rMid * 0.95, rMid * 1.4, rDisk) *
                             smoothstep(rOut * 1.15, rMid * 1.2, rDisk);
        outerDiskMask *= (0.55 + 0.55 * plasmaTurbulence + 0.35 * spiralArm);

        // 3D Depth modulation: front edge of the disk (closer to viewer) is crisper;
        // back edge wraps slightly behind the event horizon
        float zDepth = pRot.y; // negative is front, positive is back
        float diskDepthFactor = mix(1.15, 0.85, smoothstep(-0.2, 0.2, zDepth));

        // Color Palettes matching img 2.jpeg:
        vec3 colHotCore = vec3(1.0, 0.98, 0.92);      // Brilliant white-gold center
        vec3 colAmberOrange = vec3(1.0, 0.58, 0.18);   // Fiery peach/amber
        vec3 colVividMagenta = vec3(0.95, 0.18, 0.65); // Neon pink/magenta
        vec3 colCrimsonPink = vec3(0.85, 0.12, 0.42);  // Rich crimson
        vec3 colElectricViolet = vec3(0.58, 0.22, 0.98); // Electric violet
        vec3 colDeepIndigo = vec3(0.25, 0.08, 0.72);    // Deep outer indigo

        // Assemble disk layers
        vec3 accretionColor = vec3(0.0);

        // Add Inner Ring (White-Gold & Amber)
        vec3 innerColor = mix(colAmberOrange, colHotCore, exp(-innerRingDist * 48.0));
        accretionColor += innerColor * innerRingMask * 2.8;

        // Add Mid Disk (Magenta & Crimson filaments)
        vec3 midColor = mix(colCrimsonPink, colVividMagenta, 0.5 + 0.5 * plasmaTurbulence);
        accretionColor += midColor * midDiskMask * 2.2;

        // Add Outer Disk (Electric Violet & Deep Indigo)
        vec3 outerColor = mix(colDeepIndigo, colElectricViolet, 0.5 + 0.5 * spiralArm);
        accretionColor += outerColor * outerDiskMask * 1.7;

        accretionColor *= diskDepthFactor;

        // Subtle relativistic Doppler asymmetry: approaching side is slightly brighter
        float doppler = 1.0 - 0.32 * (pRot.x / (rDisk + 0.05));
        accretionColor *= doppler;

        // -----------------------------------------------------------------
        // 3. RELATIVISTIC POLAR JET: Blasting to Upper-Left (Iconic to the image)
        // - Erupts from the black hole center towards ~ -118 degrees (up-left)
        // - Bright electric violet-white core
        // - Crackling branched lightning tendrils
        // -----------------------------------------------------------------
        // Direction vector for the jet in world space (matching image: upwards and left)
        vec2 jetDir = normalize(vec2(-0.48, 0.88));
        vec2 jetNormal = vec2(-jetDir.y, jetDir.x);

        // Decompose position relative to jet axis
        float jetDistAlong = dot(p, jetDir);
        float jetDistAcross = dot(p, jetNormal);

        vec3 jetColor = vec3(0.0);

        // Only emit in forward direction from the central singularity
        if (jetDistAlong > -rs * 0.3) {
          float tAlong = max(0.0, jetDistAlong);
          
          // Beam width widens gently as it travels into space
          float beamWidth = 0.008 + tAlong * 0.045;
          float beamCoreDist = abs(jetDistAcross);

          // Central intense beam line
          float coreIntensity = exp(-pow(beamCoreDist / beamWidth, 1.8) * 4.0);
          // Length attenuation
          float lengthFade = smoothstep(0.0, rs * 0.8, tAlong) * exp(-tAlong * 1.1);

          // Crackling electric lightning tendrils along the jet
          float lightningWiggle = lightningNoise(tAlong * 3.5, time * 1.5) * beamWidth * 2.2;
          float lightningDist = abs(jetDistAcross - lightningWiggle);
          float lightningSpark = exp(-lightningDist * 160.0) * (0.8 + 0.4 * sin(time * 18.0 + tAlong * 25.0));

          // Secondary branching electric discharge
          float branchWiggle = sin(tAlong * 12.0 - time * 6.0) * beamWidth * 3.5;
          float branchSpark = exp(-abs(jetDistAcross - branchWiggle) * 110.0) * smoothstep(rs * 1.2, rs * 3.0, tAlong);

          // Intense base flash right at the event horizon boundary
          float baseFlash = exp(-length(p - jetDir * rs * 0.4) * 18.0) * 2.5;

          // Electric Violet, Neon Cyan, and Pure White core
          vec3 colJetWhite = vec3(0.98, 0.98, 1.0);
          vec3 colJetElectricBlue = vec3(0.45, 0.75, 1.0);
          vec3 colJetViolet = vec3(0.72, 0.28, 1.0);
          vec3 colJetMagenta = vec3(0.92, 0.20, 0.85);

          vec3 jetBeamCol = mix(colJetViolet, colJetWhite, coreIntensity);
          jetBeamCol = mix(jetBeamCol, colJetElectricBlue, 0.35);

          jetColor += jetBeamCol * coreIntensity * lengthFade * 3.2;
          jetColor += mix(colJetElectricBlue, colJetWhite, 0.7) * lightningSpark * lengthFade * 2.5;
          jetColor += colJetMagenta * branchSpark * lengthFade * 1.4;
          jetColor += colJetWhite * baseFlash;

          // Wide diffuse energetic aura around jet
          float aura = exp(-abs(jetDistAcross) * 8.0) * lengthFade * 0.55;
          jetColor += colJetViolet * aura;
        }

        // -----------------------------------------------------------------
        // 4. EVENT HORIZON: Pure Pitch Black Central Void (Singularity Shadow)
        // -----------------------------------------------------------------
        // The event horizon shadow in the tilted disk geometry
        float shadowEdge = smoothstep(rsDisk * 0.92, rsDisk * 1.03, rDisk);
        // Circular horizon cutoff in true space to prevent any artifacts inside
        float trueShadowCutoff = smoothstep(rs * 0.94, rs * 1.02, rTrue);
        float totalShadow = shadowEdge * trueShadowCutoff;

        // -----------------------------------------------------------------
        // 5. FINAL SCENE COMPOSITION
        // -----------------------------------------------------------------
        vec3 finalCol = spaceBg;

        // Add Accretion Disk
        finalCol += accretionColor;

        // Add Relativistic Polar Jet
        finalCol += jetColor;

        // Multiply by Pitch Black Event Horizon Shadow:
        // Inside the event horizon, all light is trapped by gravity.
        finalCol *= totalShadow;

        // Add delicate photon ring highlight at the inner edge
        float photonRing = exp(-abs(rDisk - rsDisk * 1.01) * 75.0) * 1.4;
        finalCol += vec3(1.0, 0.92, 0.75) * photonRing;

        // Cinematic Vignette & Readability Buffer
        // Keeps the corners deep black and preserves high contrast for the title
        float vignette = 1.0 - smoothstep(0.45, 1.35, length(uv - 0.5));
        finalCol *= mix(0.72, 1.0, vignette);

        // Reinhard Tone Mapping & Film Gamma
        finalCol = finalCol / (finalCol + vec3(1.0));
        finalCol = pow(finalCol, vec3(0.94));

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    // Shader compiler
    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('BlackHole shader compile error:', gl.getShaderInfoLog(shader));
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
      console.warn('BlackHole shader program link error:', gl.getProgramInfoLog(program));
      setWebGlSupported(false);
      return;
    }

    // Geometry: Full-screen quad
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

    // Uniform locations
    const uResolutionLoc = gl.getUniformLocation(program, 'u_resolution');
    const uTimeLoc = gl.getUniformLocation(program, 'u_time');
    const uMouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const uReducedMotionLoc = gl.getUniformLocation(program, 'u_reduced_motion');

    gl.useProgram(program);

    let animationFrameId: number;
    let isVisible = true;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouseX = (e.clientX - rect.left) / rect.width;
        targetMouseY = (e.clientY - rect.top) / rect.height;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Handle high DPI & Resizing
    const handleResize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.floor(rect.width * dpr);
      const height = Math.floor(rect.height * dpr);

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

    // Pause when scrolled out of view
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const startTime = performance.now();
    let lastTime = startTime;

    // -------------------------------------------------------------
    // RENDER SATELLITE, PRISMATIC SCAN BEAM, CRESCENT PLANET & DUST
    // -------------------------------------------------------------
    const renderOverlayElements = (w: number, h: number, time: number, dt: number) => {
      if (!oCtx) return;
      oCtx.clearRect(0, 0, w, h);

      const minDim = Math.min(w, h);
      const isNarrow = w / minDim < 1.15;

      // -------------------------------------------------------------
      // A. SCIENTIFIC DEEP-SPACE SATELLITE & PRISMATIC SPECTRUM BEAM
      // Located in upper right, beaming sensor rays towards accretion disk
      // -------------------------------------------------------------
      const satBaseX = w * (isNarrow ? 0.82 : 0.76);
      const satBaseY = h * (isNarrow ? 0.22 : 0.20);
      
      // Gentle orbital micro-oscillation
      const satFloatY = shouldReduceMotion ? 0 : Math.sin(time * 0.8) * (minDim * 0.008);
      const satFloatX = shouldReduceMotion ? 0 : Math.cos(time * 0.6) * (minDim * 0.005);
      const satX = satBaseX + satFloatX;
      const satY = satBaseY + satFloatY;

      // Target point on the accretion disk for the rainbow scan beam
      const targetDiskX = w * (isNarrow ? 0.58 : 0.52);
      const targetDiskY = h * (isNarrow ? 0.52 : 0.48);

      oCtx.save();

      // 1. Rainbow / Multi-Spectral Scanning Beam (prismatic rays as in reference image)
      const beamGrad = oCtx.createLinearGradient(satX, satY, targetDiskX, targetDiskY);
      beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      beamGrad.addColorStop(0.12, 'rgba(147, 197, 253, 0.45)');
      beamGrad.addColorStop(0.85, 'rgba(99, 102, 241, 0.15)');
      beamGrad.addColorStop(1, 'rgba(168, 85, 247, 0.0)');

      // Draw fanned spectral rays: red, orange, yellow, green, cyan, blue, violet
      const spectralColors = [
        'rgba(244, 63, 94, ',   // rose red
        'rgba(249, 115, 22, ',  // orange
        'rgba(234, 179, 8, ',   // yellow
        'rgba(34, 197, 94, ',   // green
        'rgba(6, 182, 212, ',   // cyan
        'rgba(59, 130, 246, ',  // blue
        'rgba(168, 85, 247, ',  // violet
      ];

      const rayCount = spectralColors.length;
      const fanWidth = minDim * 0.12;

      for (let r = 0; r < rayCount; r++) {
        const offset = (r / (rayCount - 1) - 0.5) * fanWidth;
        const beamAlpha = 0.28 + 0.12 * Math.sin(time * 3.0 + r * 1.2);
        
        oCtx.beginPath();
        oCtx.moveTo(satX, satY);
        oCtx.lineTo(targetDiskX + offset, targetDiskY + offset * 0.35);
        oCtx.strokeStyle = `${spectralColors[r]}${beamAlpha})`;
        oCtx.lineWidth = Math.max(1.2, minDim * 0.002);
        oCtx.stroke();
      }

      // Diffuse soft glow for the main scan cone
      oCtx.beginPath();
      oCtx.moveTo(satX, satY);
      oCtx.lineTo(targetDiskX - fanWidth * 0.55, targetDiskY);
      oCtx.lineTo(targetDiskX + fanWidth * 0.55, targetDiskY + fanWidth * 0.2);
      oCtx.closePath();
      oCtx.fillStyle = beamGrad;
      oCtx.fill();

      // 2. Satellite Body & Solar Panels
      oCtx.translate(satX, satY);
      oCtx.rotate(0.55); // angled towards accretion disk

      const satScale = minDim * 0.00065;
      oCtx.scale(satScale, satScale);

      // Central avionics bus (metallic silver body)
      oCtx.fillStyle = '#e2e8f0';
      oCtx.fillRect(-12, -10, 24, 20);
      oCtx.strokeStyle = '#94a3b8';
      oCtx.lineWidth = 1.5;
      oCtx.strokeRect(-12, -10, 24, 20);

      // Sensor aperture emitter (emitting the blue-white beam origin)
      oCtx.fillStyle = '#60a5fa';
      oCtx.beginPath();
      oCtx.arc(0, 10, 5, 0, Math.PI);
      oCtx.fill();

      // Left Solar Panel Array (gridded blue solar cells)
      oCtx.fillStyle = '#1e3a8a';
      oCtx.strokeStyle = '#38bdf8';
      oCtx.lineWidth = 1;
      oCtx.fillRect(-68, -7, 52, 14);
      oCtx.strokeRect(-68, -7, 52, 14);
      // Panel grid divisions
      for (let g = 1; g < 4; g++) {
        oCtx.beginPath();
        oCtx.moveTo(-68 + g * 13, -7);
        oCtx.lineTo(-68 + g * 13, 7);
        oCtx.stroke();
      }

      // Right Solar Panel Array
      oCtx.fillRect(16, -7, 52, 14);
      oCtx.strokeRect(16, -7, 52, 14);
      for (let g = 1; g < 4; g++) {
        oCtx.beginPath();
        oCtx.moveTo(16 + g * 13, -7);
        oCtx.lineTo(16 + g * 13, 7);
        oCtx.stroke();
      }

      // Communications Dish
      oCtx.strokeStyle = '#cbd5e1';
      oCtx.beginPath();
      oCtx.arc(0, -14, 8, Math.PI * 0.8, Math.PI * 2.2);
      oCtx.stroke();
      oCtx.beginPath();
      oCtx.moveTo(0, -10);
      oCtx.lineTo(0, -14);
      oCtx.stroke();

      oCtx.restore();

      // -------------------------------------------------------------
      // B. FOREGROUND CRESCENT PLANET (Lower-Left Corner)
      // Dark celestial body with illuminated crescent edge from accretion light
      // -------------------------------------------------------------
      const planetX = w * (isNarrow ? 0.12 : 0.10);
      const planetY = h * (isNarrow ? 0.84 : 0.82);
      const planetR = minDim * (isNarrow ? 0.045 : 0.052);

      oCtx.save();
      oCtx.translate(planetX, planetY);

      // Dark planetary body
      oCtx.beginPath();
      oCtx.arc(0, 0, planetR, 0, Math.PI * 2);
      oCtx.fillStyle = '#06080e';
      oCtx.fill();
      oCtx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      oCtx.lineWidth = 1;
      oCtx.stroke();

      // Illuminated Crescent Edge (facing towards the black hole accretion disk)
      // Light is from the right/top-right
      const crescentAngle = -0.65;
      oCtx.rotate(crescentAngle);

      const crescentGrad = oCtx.createRadialGradient(
        planetR * 0.45, -planetR * 0.2, planetR * 0.6,
        0, 0, planetR
      );
      crescentGrad.addColorStop(0.7, 'rgba(255, 255, 255, 0.95)');
      crescentGrad.addColorStop(0.85, 'rgba(168, 85, 247, 0.6)');
      crescentGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      oCtx.beginPath();
      oCtx.arc(0, 0, planetR, -Math.PI * 0.5, Math.PI * 0.5);
      oCtx.bezierCurveTo(planetR * 0.35, planetR * 0.4, planetR * 0.35, -planetR * 0.4, 0, -planetR * 0.5);
      oCtx.fillStyle = crescentGrad;
      oCtx.fill();

      // Companion Specular Star next to planet (4-point diffraction spike)
      const starNearPlanetX = planetR * 1.5;
      const starNearPlanetY = planetR * 0.8;
      const spikeLen = minDim * 0.02;

      oCtx.strokeStyle = 'rgba(216, 180, 254, 0.85)';
      oCtx.lineWidth = 1;
      oCtx.beginPath();
      oCtx.moveTo(starNearPlanetX - spikeLen, starNearPlanetY);
      oCtx.lineTo(starNearPlanetX + spikeLen, starNearPlanetY);
      oCtx.moveTo(starNearPlanetX, starNearPlanetY - spikeLen);
      oCtx.lineTo(starNearPlanetX, starNearPlanetY + spikeLen);
      oCtx.stroke();

      oCtx.beginPath();
      oCtx.arc(starNearPlanetX, starNearPlanetY, 1.8, 0, Math.PI * 2);
      oCtx.fillStyle = '#ffffff';
      oCtx.fill();

      oCtx.restore();

      // -------------------------------------------------------------
      // C. PROMINENT 4-POINT DIFFRACTION STARS (Deep Space Flares)
      // Matching bright blue and pink stars in the reference image
      // -------------------------------------------------------------
      const brightStars = [
        { x: w * 0.92, y: h * 0.36, color: 'rgba(147, 197, 253, 0.9)', size: minDim * 0.025 },
        { x: w * 0.18, y: h * 0.78, color: 'rgba(192, 132, 252, 0.85)', size: minDim * 0.018 },
        { x: w * 0.84, y: h * 0.68, color: 'rgba(244, 114, 182, 0.75)', size: minDim * 0.016 },
      ];

      brightStars.forEach((star) => {
        const starTwinkle = 0.7 + 0.3 * Math.sin(time * 2.5 + star.x);
        oCtx.save();
        oCtx.strokeStyle = star.color;
        oCtx.lineWidth = 1;
        oCtx.beginPath();
        oCtx.moveTo(star.x - star.size * starTwinkle, star.y);
        oCtx.lineTo(star.x + star.size * starTwinkle, star.y);
        oCtx.moveTo(star.x, star.y - star.size * starTwinkle);
        oCtx.lineTo(star.x, star.y + star.size * starTwinkle);
        oCtx.stroke();

        oCtx.beginPath();
        oCtx.arc(star.x, star.y, 2, 0, Math.PI * 2);
        oCtx.fillStyle = '#ffffff';
        oCtx.fill();
        oCtx.restore();
      });

      // -------------------------------------------------------------
      // D. RELATIVISTIC INFALLING MATTER DUST PARTICLES
      // Spiraling inwards along magnetic field lines into the accretion disk
      // -------------------------------------------------------------
      const diskCenterX = w * 0.5 - 0.06 * minDim;
      const diskCenterY = h * 0.5 - 0.04 * minDim;
      const diskTilt = -0.38;
      const cosT = Math.cos(diskTilt);
      const sinT = Math.sin(diskTilt);
      const vSquash = 2.45;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!shouldReduceMotion) {
          const omegaP = p.speed / (Math.pow(p.r * 3.8, 1.4) + 0.12);
          p.theta += omegaP * dt * 0.8;
          p.r -= p.radialSpeed * dt * 60;

          if (p.r < 0.175) {
            p.r = 0.46 + Math.random() * 0.22;
            p.theta = Math.random() * Math.PI * 2;
            p.trail = [];
          }
        }

        // Project particle onto tilted elliptical disk
        const rawX = Math.cos(p.theta) * p.r * minDim;
        const rawY = (Math.sin(p.theta) * p.r * minDim) / vSquash;

        // Apply disk plane tilt
        const rotX = rawX * cosT - rawY * sinT;
        const rotY = rawX * sinT + rawY * cosT;

        const screenX = diskCenterX + rotX;
        const screenY = diskCenterY + rotY;

        let col = 'rgba(244, 114, 182, '; // magenta default
        if (p.hue === 'gold') col = 'rgba(251, 191, 36, ';
        else if (p.hue === 'cyan') col = 'rgba(56, 189, 248, ';
        else if (p.hue === 'white') col = 'rgba(255, 255, 255, ';

        const particleAlpha = p.alpha * (0.4 + 0.6 * Math.sin(p.theta));

        p.trail.push({ x: screenX, y: screenY, alpha: particleAlpha });
        if (p.trail.length > 5) p.trail.shift();

        if (p.trail.length > 1) {
          oCtx.beginPath();
          oCtx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            oCtx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          oCtx.strokeStyle = `${col}${particleAlpha * 0.4})`;
          oCtx.lineWidth = p.size * 0.85;
          oCtx.stroke();
        }

        oCtx.beginPath();
        oCtx.arc(screenX, screenY, p.size, 0, Math.PI * 2);
        oCtx.fillStyle = `${col}${particleAlpha})`;
        oCtx.fill();
      }
    };

    // Render loop
    const render = (now: number) => {
      if (isVisible) {
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;

        mouseX += (targetMouseX - mouseX) * 0.04;
        mouseY += (targetMouseY - mouseY) * 0.04;

        const currentTime = (now - startTime) * 0.001;

        // 1. Draw WebGL Black Hole, Polar Jet, Accretion Disk, and Nebula
        gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
        gl.uniform1f(uTimeLoc, currentTime);
        gl.uniform2f(uMouseLoc, mouseX, mouseY);
        gl.uniform1f(uReducedMotionLoc, shouldReduceMotion ? 1.0 : 0.0);

        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // 2. Draw Satellite with Rainbow Scan Beam, Planet, Stars, and Infalling Dust
        if (overlayCanvas) {
          renderOverlayElements(overlayCanvas.width, overlayCanvas.height, currentTime, dt);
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
          <canvas
            ref={canvasRef}
            className="w-full h-full block will-change-transform"
            style={{ imageRendering: 'auto' }}
          />
          <canvas
            ref={overlayCanvasRef}
            className="w-full h-full absolute inset-0 block pointer-events-none"
            style={{ imageRendering: 'auto' }}
          />
        </>
      ) : (
        /* Astrophysics Fallback if WebGL is unavailable */
        <div className="absolute inset-0 bg-[#020308] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:48px_48px] opacity-25" />
          <div className="relative w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/30 via-pink-500/30 to-amber-500/20 blur-3xl animate-pulse" />
            <div className="absolute inset-6 rounded-full bg-gradient-to-r from-violet-500/40 via-pink-400/50 to-amber-300/40 blur-md" />
            <div className="absolute inset-20 rounded-full bg-black shadow-[0_0_60px_rgba(0,0,0,1)] border border-pink-500/30" />
          </div>
        </div>
      )}

      {/* Relativistic Accretion Vignette & Contrast Buffer */}
      {/* Ensures hero title 'PORTFOLIO' and subtitle maintain pristine contrast without obscuring the black hole art */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#04060c] via-transparent to-[#04060c]/60 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,#04060c_96%)] pointer-events-none opacity-80" />
    </div>
  );
};
