"use client";

import { useEffect, useRef, useCallback } from "react";

interface TextTracerProps {
  text: string;
  onComplete?: () => void;
  onDartComplete?: () => void;
}

const GRID_SIZE = 10; // Match LightCycles grid

export function TextTracer({ text, onComplete, onDartComplete }: TextTracerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getTextEdgePoints = useCallback((
    ctx: CanvasRenderingContext2D,
    text: string,
    centerX: number,
    centerY: number,
    fontSize: number
  ) => {
    const canvas = ctx.canvas;
    const offscreen = document.createElement("canvas");
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return { left: [], right: [] };

    offCtx.font = `800 ${fontSize}px Orbitron, sans-serif`;
    offCtx.textBaseline = "middle";
    offCtx.textAlign = "center";
    offCtx.fillStyle = "#ffffff";
    offCtx.fillText(text, centerX, centerY);

    const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;

    const leftPoints: { x: number; y: number }[] = [];
    const rightPoints: { x: number; y: number }[] = [];
    const step = 2;

    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const i = (y * canvas.width + x) * 4;
        if (pixels[i + 3] > 128) {
          const neighbors = [[-step, 0], [step, 0], [0, -step], [0, step]];
          let isEdge = false;

          for (const [dx, dy] of neighbors) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || nx >= canvas.width || ny < 0 || ny >= canvas.height) {
              isEdge = true; break;
            }
            if (pixels[(ny * canvas.width + nx) * 4 + 3] < 128) {
              isEdge = true; break;
            }
          }

          if (isEdge) {
            if (x < centerX) leftPoints.push({ x, y });
            else rightPoints.push({ x, y });
          }
        }
      }
    }

    return { left: leftPoints, right: rightPoints };
  }, []);

  const sortPathTowardCenter = useCallback((
    points: { x: number; y: number }[],
    fromLeft: boolean
  ) => {
    if (points.length === 0) return [];

    let startIdx = 0;
    if (fromLeft) {
      let minX = Infinity;
      for (let i = 0; i < points.length; i++) {
        if (points[i].x < minX) { minX = points[i].x; startIdx = i; }
      }
    } else {
      let maxX = -Infinity;
      for (let i = 0; i < points.length; i++) {
        if (points[i].x > maxX) { maxX = points[i].x; startIdx = i; }
      }
    }

    const sorted: { x: number; y: number }[] = [];
    const used = new Set<number>();
    sorted.push(points[startIdx]);
    used.add(startIdx);

    while (sorted.length < points.length) {
      const current = sorted[sorted.length - 1];
      let nearestIdx = -1;
      let nearestDist = Infinity;

      for (let i = 0; i < points.length; i++) {
        if (used.has(i)) continue;
        const dx = points[i].x - current.x;
        const dy = points[i].y - current.y;
        const centerBias = fromLeft ? (points[i].x - current.x) * 0.5 : (current.x - points[i].x) * 0.5;
        const dist = dx * dx + dy * dy - centerBias;
        if (dist < nearestDist) { nearestDist = dist; nearestIdx = i; }
      }

      if (nearestIdx === -1 || nearestDist > 3000) break;
      sorted.push(points[nearestIdx]);
      used.add(nearestIdx);
    }

    return sorted;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = Math.min(canvas.width * 0.08, 100);
    const centerX = canvas.width / 2;
    const textY = fontSize + 30;

    // Calculate exact spawn positions (matching LightCycles)
    const gridWidth = Math.floor(canvas.width / GRID_SIZE);
    const gridHeight = Math.floor(canvas.height / GRID_SIZE);
    const topBoundary = 12;
    const playableHeight = gridHeight - topBoundary;
    const centerY = topBoundary + Math.floor(playableHeight / 2);
    const redSpawnX = Math.floor(gridWidth * 0.25) * GRID_SIZE + GRID_SIZE / 2;
    const redSpawnY = centerY * GRID_SIZE + GRID_SIZE / 2;
    const blueSpawnX = Math.floor(gridWidth * 0.75) * GRID_SIZE + GRID_SIZE / 2;
    const blueSpawnY = centerY * GRID_SIZE + GRID_SIZE / 2;

    const { left, right } = getTextEdgePoints(ctx, text, centerX, textY, fontSize);
    const redPath = sortPathTowardCenter(left, true);
    const bluePath = sortPathTowardCenter(right, false);

    let redIndex = 0, blueIndex = 0;
    const redTrail: { x: number; y: number }[] = [];
    const blueTrail: { x: number; y: number }[] = [];
    const speed = Math.max(4, Math.floor(Math.max(redPath.length, bluePath.length) / 80));

    let phase: "tracing" | "darting" | "done" = "tracing";
    let dartProgress = 0;

    let animationId: number;

    const drawTrail = (trail: { x: number; y: number }[], color: string, glow: string) => {
      if (trail.length < 2) return;
      ctx.shadowColor = glow;
      ctx.shadowBlur = 15;
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        const dx = Math.abs(trail[i].x - trail[i-1].x);
        const dy = Math.abs(trail[i].y - trail[i-1].y);
        if (dx > 30 || dy > 30) {
          ctx.stroke(); ctx.beginPath(); ctx.moveTo(trail[i].x, trail[i].y);
        } else {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawHead = (x: number, y: number, color: string, glow: string) => {
      ctx.shadowColor = glow;
      ctx.shadowBlur = 25;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawFinalText = () => {
      ctx.font = `800 ${fontSize}px Orbitron, sans-serif`;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      // Red half
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, centerX, canvas.height);
      ctx.clip();
      ctx.shadowColor = "rgba(255, 51, 102, 0.8)";
      ctx.shadowBlur = 20;
      ctx.strokeStyle = "#ff3366";
      ctx.lineWidth = 2;
      ctx.strokeText(text, centerX, textY);
      ctx.restore();

      // Blue half
      ctx.save();
      ctx.beginPath();
      ctx.rect(centerX, 0, canvas.width, canvas.height);
      ctx.clip();
      ctx.shadowColor = "rgba(51, 136, 255, 0.8)";
      ctx.shadowBlur = 20;
      ctx.strokeStyle = "#3388ff";
      ctx.lineWidth = 2;
      ctx.strokeText(text, centerX, textY);
      ctx.restore();
    };

    const draw = () => {
      // Clear with transparency (grid shows through from LightCycles)
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (phase === "tracing") {
        for (let i = 0; i < speed && redIndex < redPath.length; i++) {
          redTrail.push(redPath[redIndex++]);
        }
        for (let i = 0; i < speed && blueIndex < bluePath.length; i++) {
          blueTrail.push(bluePath[blueIndex++]);
        }

        drawTrail(redTrail, "#ff3366", "rgba(255, 51, 102, 0.8)");
        drawTrail(blueTrail, "#3388ff", "rgba(51, 136, 255, 0.8)");

        if (redIndex < redPath.length) {
          drawHead(redPath[redIndex].x, redPath[redIndex].y, "#ff3366", "rgba(255, 51, 102, 0.8)");
        }
        if (blueIndex < bluePath.length) {
          drawHead(bluePath[blueIndex].x, bluePath[blueIndex].y, "#3388ff", "rgba(51, 136, 255, 0.8)");
        }

        if (redIndex >= redPath.length && blueIndex >= bluePath.length) {
          phase = "darting";
          onComplete?.();
        }
      } else if (phase === "darting") {
        drawFinalText();

        dartProgress += 0.04;
        const t = Math.min(1, dartProgress);
        const easeOut = 1 - Math.pow(1 - t, 3);
        const fadeAlpha = Math.max(0, 1 - t * 1.5);

        // Start from center (where they met)
        const startX = centerX;
        const startY = textY;

        // Dart to exact spawn positions
        const redX = startX + (redSpawnX - startX) * easeOut;
        const redY = startY + (redSpawnY - startY) * easeOut;
        const blueX = startX + (blueSpawnX - startX) * easeOut;
        const blueY = startY + (blueSpawnY - startY) * easeOut;

        // Fading dart trails
        if (fadeAlpha > 0.05) {
          ctx.globalAlpha = fadeAlpha;
          ctx.shadowColor = `rgba(255, 51, 102, ${fadeAlpha})`;
          ctx.shadowBlur = 10;
          ctx.strokeStyle = "#ff3366";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(redX, redY);
          ctx.stroke();

          ctx.shadowColor = `rgba(51, 136, 255, ${fadeAlpha})`;
          ctx.strokeStyle = "#3388ff";
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(blueX, blueY);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        }

        // Only draw heads while darting, they disappear at end
        if (t < 0.95) {
          drawHead(redX, redY, "#ff3366", "rgba(255, 51, 102, 0.8)");
          drawHead(blueX, blueY, "#3388ff", "rgba(51, 136, 255, 0.8)");
        }

        if (t >= 1) {
          phase = "done";
          onDartComplete?.();
        }
      } else {
        // Done - just the title
        drawFinalText();
        return;
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [text, getTextEdgePoints, sortPathTowardCenter, onComplete, onDartComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-20 pointer-events-none"
    />
  );
}
