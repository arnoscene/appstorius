"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "down" | "left" | "right";

interface InkBlot {
  x: number;
  y: number;
  size: number;
  maxSize: number;
  opacity: number;
  phase: "growing" | "stable" | "fading";
  speed: number;
  color: string;
  points: { angle: number; radius: number }[];
  stretchAngle: number;
  stretchFactor: number;
  delay: number;
  mirrorDelay: number;
  mirrorOpacity: number;
}

interface TrailPoint {
  x: number;
  y: number;
  direction?: Direction;
}

interface RorschachOverlayProps {
  active: boolean;
  trailData?: { red: TrailPoint[]; blue: TrailPoint[] };
}

type ShapeTemplate = {
  name: string;
  blots: {
    x: number;
    y: number;
    size: number;
    stretchAngle: number;
    stretchFactor: number;
  }[];
};

const shapeTemplates: ShapeTemplate[] = [
  {
    name: "butterfly",
    blots: [
      { x: 0.05, y: 0.45, size: 1.2, stretchAngle: 0.3, stretchFactor: 1.8 },
      { x: 0.25, y: 0.35, size: 1.5, stretchAngle: -0.5, stretchFactor: 2.2 },
      { x: 0.15, y: 0.55, size: 1.3, stretchAngle: 0.8, stretchFactor: 1.9 },
      { x: 0.02, y: 0.5, size: 0.8, stretchAngle: 0, stretchFactor: 1.3 },
      { x: 0.3, y: 0.45, size: 0.9, stretchAngle: 0.2, stretchFactor: 1.6 },
    ],
  },
  {
    name: "figures",
    blots: [
      { x: 0.15, y: 0.3, size: 1.0, stretchAngle: -0.3, stretchFactor: 2.0 },
      { x: 0.15, y: 0.5, size: 1.2, stretchAngle: 0, stretchFactor: 1.5 },
      { x: 0.15, y: 0.7, size: 1.1, stretchAngle: 0.3, stretchFactor: 1.8 },
      { x: 0.08, y: 0.4, size: 0.7, stretchAngle: -0.5, stretchFactor: 1.4 },
      { x: 0.08, y: 0.6, size: 0.7, stretchAngle: 0.5, stretchFactor: 1.4 },
    ],
  },
  {
    name: "bat",
    blots: [
      { x: 0.0, y: 0.5, size: 0.9, stretchAngle: 0, stretchFactor: 1.2 },
      { x: 0.15, y: 0.45, size: 1.4, stretchAngle: -0.2, stretchFactor: 2.5 },
      { x: 0.15, y: 0.55, size: 1.4, stretchAngle: 0.2, stretchFactor: 2.5 },
      { x: 0.3, y: 0.4, size: 1.0, stretchAngle: -0.6, stretchFactor: 2.0 },
      { x: 0.3, y: 0.6, size: 1.0, stretchAngle: 0.6, stretchFactor: 2.0 },
    ],
  },
  {
    name: "mask",
    blots: [
      { x: 0.0, y: 0.4, size: 1.0, stretchAngle: -0.3, stretchFactor: 1.6 },
      { x: 0.0, y: 0.6, size: 1.0, stretchAngle: 0.3, stretchFactor: 1.6 },
      { x: 0.12, y: 0.35, size: 0.8, stretchAngle: -0.5, stretchFactor: 1.8 },
      { x: 0.12, y: 0.65, size: 0.8, stretchAngle: 0.5, stretchFactor: 1.8 },
      { x: 0.2, y: 0.5, size: 1.2, stretchAngle: 0, stretchFactor: 1.4 },
    ],
  },
  {
    name: "splatter",
    blots: [
      { x: 0.1, y: 0.4, size: 1.3, stretchAngle: -0.4, stretchFactor: 1.7 },
      { x: 0.1, y: 0.6, size: 1.3, stretchAngle: 0.4, stretchFactor: 1.7 },
      { x: 0.25, y: 0.35, size: 0.9, stretchAngle: -0.8, stretchFactor: 2.0 },
      { x: 0.25, y: 0.65, size: 0.9, stretchAngle: 0.8, stretchFactor: 2.0 },
      { x: 0.0, y: 0.5, size: 0.7, stretchAngle: 0, stretchFactor: 1.3 },
    ],
  },
  {
    name: "spider",
    blots: [
      { x: 0.0, y: 0.5, size: 1.1, stretchAngle: 0, stretchFactor: 1.4 },
      { x: 0.1, y: 0.35, size: 0.8, stretchAngle: -0.7, stretchFactor: 2.2 },
      { x: 0.1, y: 0.65, size: 0.8, stretchAngle: 0.7, stretchFactor: 2.2 },
      { x: 0.2, y: 0.3, size: 0.6, stretchAngle: -1.0, stretchFactor: 2.5 },
      { x: 0.2, y: 0.7, size: 0.6, stretchAngle: 1.0, stretchFactor: 2.5 },
      { x: 0.28, y: 0.4, size: 0.5, stretchAngle: -0.5, stretchFactor: 2.0 },
      { x: 0.28, y: 0.6, size: 0.5, stretchAngle: 0.5, stretchFactor: 2.0 },
    ],
  },
];

export function RorschachOverlay({ active, trailData }: RorschachOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blotsRef = useRef<InkBlot[]>([]);
  const animationRef = useRef<number>(0);
  const currentTemplateRef = useRef(0);
  const cycleTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(Date.now());
  const [fadeIn, setFadeIn] = useState(0);

  useEffect(() => {
    if (!active) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (cycleTimeoutRef.current) {
        clearTimeout(cycleTimeoutRef.current);
      }
      blotsRef.current = [];
      currentTemplateRef.current = 0;
      setFadeIn(0);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "rgba(20, 15, 25, ",
      "rgba(25, 20, 35, ",
      "rgba(20, 25, 40, ",
      "rgba(45, 35, 40, ",
      "rgba(35, 30, 45, ",
      "rgba(30, 35, 50, ",
      "rgba(50, 40, 45, ",
    ];

    const generateBlobPoints = () => {
      const points = [];
      const numPoints = 12 + Math.floor(Math.random() * 6);
      for (let i = 0; i < numPoints; i++) {
        points.push({
          angle: (i / numPoints) * Math.PI * 2,
          radius: 0.7 + Math.random() * 0.15,
        });
      }
      return points;
    };

    const spawnTemplate = (templateIndex: number) => {
      const template = shapeTemplates[templateIndex];
      const baseSize = Math.min(window.innerWidth, window.innerHeight) * 0.12;
      const centerX = window.innerWidth / 2;

      template.blots.forEach((blotDef, i) => {
        const blot: InkBlot = {
          x: centerX + blotDef.x * window.innerWidth * 0.4,
          y: blotDef.y * window.innerHeight,
          size: 0,
          maxSize: baseSize * blotDef.size,
          opacity: 0,
          phase: "growing",
          speed: 0.8 + Math.random() * 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          points: generateBlobPoints(),
          stretchAngle: blotDef.stretchAngle,
          stretchFactor: blotDef.stretchFactor,
          delay: i * 150,
          mirrorDelay: 200 + Math.random() * 300,
          mirrorOpacity: 0,
        };
        blotsRef.current.push(blot);
      });

      // Also spawn from trails if available
      if (trailData) {
        const trailColors = [
          "rgba(45, 25, 35, ",
          "rgba(25, 35, 55, ",
        ];
        const allPoints = [
          ...trailData.red.map(p => ({ ...p, color: trailColors[0] })),
          ...trailData.blue.map(p => ({ ...p, color: trailColors[1] })),
        ];
        const step = Math.max(1, Math.floor(allPoints.length / 8));
        for (let i = 0; i < allPoints.length; i += step) {
          const point = allPoints[i];
          let stretchAngle = 0;
          if (point.direction === "right") stretchAngle = 0;
          else if (point.direction === "down") stretchAngle = Math.PI / 2;
          else if (point.direction === "left") stretchAngle = Math.PI;
          else if (point.direction === "up") stretchAngle = -Math.PI / 2;

          const blot: InkBlot = {
            x: point.x,
            y: point.y,
            size: 0,
            maxSize: 30 + Math.random() * 40,
            opacity: 0,
            phase: "growing",
            speed: 0.6 + Math.random() * 0.4,
            color: point.color,
            points: generateBlobPoints(),
            stretchAngle,
            stretchFactor: 1.3 + Math.random() * 0.5,
            delay: Math.random() * 500,
            mirrorDelay: 200 + Math.random() * 300,
            mirrorOpacity: 0,
          };
          blotsRef.current.push(blot);
        }
      }
    };

    startTimeRef.current = Date.now();
    spawnTemplate(currentTemplateRef.current);

    const cyclePattern = () => {
      blotsRef.current.forEach(blot => {
        if (blot.phase !== "fading") {
          blot.phase = "fading";
        }
      });

      cycleTimeoutRef.current = setTimeout(() => {
        blotsRef.current = [];
        currentTemplateRef.current = (currentTemplateRef.current + 1) % shapeTemplates.length;
        startTimeRef.current = Date.now();
        spawnTemplate(currentTemplateRef.current);
        cycleTimeoutRef.current = setTimeout(cyclePattern, 8000);
      }, 2000);
    };

    cycleTimeoutRef.current = setTimeout(cyclePattern, 8000);

    const drawPainterlyBlot = (
      ctx: CanvasRenderingContext2D,
      blot: InkBlot,
      x: number,
      y: number,
      opacity: number,
      mirror: boolean
    ) => {
      if (opacity <= 0) return;

      const sideMultiplier = mirror ? 0.7 : 1.0;
      const op = opacity * sideMultiplier * 0.6;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(mirror ? -blot.stretchAngle : blot.stretchAngle);
      ctx.scale(blot.stretchFactor, 1);
      ctx.rotate(mirror ? blot.stretchAngle : -blot.stretchAngle);
      ctx.translate(-x, -y);

      // Soft outer wash
      const gradient1 = ctx.createRadialGradient(x, y, 0, x, y, blot.size * 1.3);
      gradient1.addColorStop(0, blot.color + (op * 0.2) + ")");
      gradient1.addColorStop(0.6, blot.color + (op * 0.1) + ")");
      gradient1.addColorStop(1, blot.color + "0)");
      ctx.fillStyle = gradient1;
      ctx.beginPath();
      drawBlobShape(ctx, x, y, blot.size * 1.3, blot.points, mirror);
      ctx.fill();

      // Main body
      const gradient2 = ctx.createRadialGradient(x, y, 0, x, y, blot.size);
      gradient2.addColorStop(0, blot.color + (op * 0.7) + ")");
      gradient2.addColorStop(0.5, blot.color + (op * 0.5) + ")");
      gradient2.addColorStop(1, blot.color + (op * 0.2) + ")");
      ctx.fillStyle = gradient2;
      ctx.beginPath();
      drawBlobShape(ctx, x, y, blot.size, blot.points, mirror);
      ctx.fill();

      // Dark core
      ctx.fillStyle = blot.color + (op * 0.6) + ")";
      ctx.beginPath();
      drawBlobShape(ctx, x, y, blot.size * 0.5, blot.points, mirror);
      ctx.fill();

      // Outline
      ctx.strokeStyle = blot.color + (op * 0.3) + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      drawBlobShape(ctx, x, y, blot.size * 0.95, blot.points, mirror);
      ctx.stroke();

      ctx.restore();
    };

    const drawBlobShape = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      points: InkBlot["points"],
      mirror: boolean
    ) => {
      if (points.length < 3) return;

      const mirrorMult = mirror ? -1 : 1;
      ctx.moveTo(
        x + Math.cos(points[0].angle) * size * points[0].radius * mirrorMult,
        y + Math.sin(points[0].angle) * size * points[0].radius
      );

      for (let i = 0; i < points.length; i++) {
        const p1 = points[i];
        const p2 = points[(i + 1) % points.length];

        const x2 = x + Math.cos(p2.angle) * size * p2.radius * mirrorMult;
        const y2 = y + Math.sin(p2.angle) * size * p2.radius;

        const midAngle = (p1.angle + p2.angle) / 2;
        const midRadius = (p1.radius + p2.radius) / 2 * 1.15;
        const cpX = x + Math.cos(midAngle) * size * midRadius * mirrorMult;
        const cpY = y + Math.sin(midAngle) * size * midRadius;

        ctx.quadraticCurveTo(cpX, cpY, x2, y2);
      }

      ctx.closePath();
    };

    const animate = () => {
      setFadeIn(prev => Math.min(1, prev + 0.02));

      const elapsed = Date.now() - startTimeRef.current;

      // Paper background
      ctx.fillStyle = "rgb(252, 248, 240)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      // Paper grain texture
      ctx.fillStyle = "rgba(235, 228, 215, 0.4)";
      for (let i = 0; i < 80; i++) {
        const tx = Math.random() * window.innerWidth;
        const ty = Math.random() * window.innerHeight;
        ctx.fillRect(tx, ty, Math.random() * 2 + 1, Math.random() * 2 + 1);
      }

      const centerX = window.innerWidth / 2;

      blotsRef.current = blotsRef.current.filter((blot) => {
        if (elapsed < blot.delay) return true;

        const blotElapsed = elapsed - blot.delay;

        if (blot.phase === "growing") {
          blot.size += blot.speed;
          blot.opacity = Math.min(0.5, blot.opacity + 0.012);

          if (blotElapsed > blot.mirrorDelay) {
            blot.mirrorOpacity = Math.min(blot.opacity, blot.mirrorOpacity + 0.01);
          }

          if (blot.size >= blot.maxSize) {
            blot.phase = "stable";
            setTimeout(() => {
              blot.phase = "fading";
            }, 3000 + Math.random() * 2000);
          }
        } else if (blot.phase === "stable") {
          if (blotElapsed > blot.mirrorDelay) {
            blot.mirrorOpacity = Math.min(blot.opacity, blot.mirrorOpacity + 0.008);
          }
        } else if (blot.phase === "fading") {
          blot.opacity -= 0.006;
          blot.mirrorOpacity -= 0.005;
          if (blot.opacity <= 0) {
            return false;
          }
        }

        // Organic morphing
        blot.points.forEach((p) => {
          p.radius += (Math.random() - 0.5) * 0.006;
          p.radius = Math.max(0.5, Math.min(0.9, p.radius));
        });

        // Draw right side first
        const rightX = centerX + (blot.x - centerX);
        drawPainterlyBlot(ctx, blot, rightX, blot.y, blot.opacity, false);

        // Draw left (mirror) side with delay and lighter opacity
        const leftX = centerX - (blot.x - centerX);
        drawPainterlyBlot(ctx, blot, leftX, blot.y, blot.mirrorOpacity, true);

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationRef.current);
      if (cycleTimeoutRef.current) {
        clearTimeout(cycleTimeoutRef.current);
      }
    };
  }, [active, trailData]);

  if (!active) return null;

  return (
    <>
      {/* Paper texture overlay */}
      <div
        className="fixed inset-0 z-19 pointer-events-none transition-opacity duration-1000"
        style={{
          opacity: fadeIn * 0.15,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ink blot canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-20 pointer-events-none transition-opacity duration-1000"
        style={{ opacity: fadeIn }}
      />

      {/* Title overlay */}
      <div
        className="fixed top-0 left-0 right-0 z-30 pointer-events-none transition-opacity duration-1000"
        style={{ opacity: fadeIn }}
      >
        <div className="flex items-center justify-center py-4 md:py-6 px-4">
          <div className="flex flex-col items-center">
            <h1
              className="text-3xl md:text-5xl lg:text-6xl"
              style={{
                fontFamily: "'Caveat', cursive",
                color: "rgba(40, 35, 45, 0.8)",
                textShadow: "1px 1px 2px rgba(0,0,0,0.08)",
                transform: "rotate(-1deg)",
                letterSpacing: "0.02em",
              }}
            >
              appstorius
            </h1>
            <p
              className="text-lg md:text-2xl lg:text-3xl mt-1"
              style={{
                fontFamily: "'Caveat', cursive",
                color: "rgba(60, 55, 65, 0.6)",
                textShadow: "1px 1px 2px rgba(0,0,0,0.05)",
                transform: "rotate(-0.5deg)",
                letterSpacing: "0.01em",
              }}
            >
              shaping ideas into reality
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
