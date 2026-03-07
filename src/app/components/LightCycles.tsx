"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Direction = "up" | "down" | "left" | "right";
type Position = { x: number; y: number };

interface Cycle {
  x: number;
  y: number;
  direction: Direction;
  trail: Position[];
  alive: boolean;
  color: string;
  glowColor: string;
  spiralMode: number; // 0 = off, >0 = steps remaining in spiral
  spiralDir: "cw" | "ccw"; // clockwise or counter-clockwise
}

const GRID_SIZE = 10;
const CYCLE_SPEED = 80; // ms per move

export type TrailPoint = { x: number; y: number; direction: Direction };

export function LightCycles({
  onScoreUpdate,
  paused = false,
  onTrailUpdate,
}: {
  onScoreUpdate?: (red: number, blue: number) => void;
  paused?: boolean;
  onTrailUpdate?: (trails: { red: TrailPoint[]; blue: TrailPoint[] }) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<{
    redCycle: Cycle;
    blueCycle: Cycle;
    redScore: number;
    blueScore: number;
    lastUpdate: number;
    gridWidth: number;
    gridHeight: number;
    resetting: boolean;
    playerDirection: Direction | null;
  } | null>(null);
  const playerControlledRef = useRef(false);

  const initGame = useCallback((width: number, height: number, force = false) => {
    // Don't reinit if game is running (unless forced or resetting)
    if (gameRef.current && gameRef.current.redCycle.alive && gameRef.current.blueCycle.alive && !force && !gameRef.current.resetting) {
      return;
    }

    const gridWidth = Math.floor(width / GRID_SIZE);
    const gridHeight = Math.floor(height / GRID_SIZE);

    const topBoundary = 12;
    const playableHeight = gridHeight - topBoundary;
    const centerY = topBoundary + Math.floor(playableHeight / 2);
    const redStart = { x: Math.floor(gridWidth * 0.25), y: centerY };
    const blueStart = { x: Math.floor(gridWidth * 0.75), y: centerY };

    gameRef.current = {
      redCycle: {
        x: redStart.x,
        y: redStart.y,
        direction: "right",
        trail: [{ ...redStart }],
        alive: true,
        color: "#ff3366",
        glowColor: "rgba(255, 51, 102, 0.8)",
        spiralMode: 0,
        spiralDir: "cw",
      },
      blueCycle: {
        x: blueStart.x,
        y: blueStart.y,
        direction: "left",
        trail: [{ ...blueStart }],
        alive: true,
        color: "#3388ff",
        glowColor: "rgba(51, 136, 255, 0.8)",
        spiralMode: 0,
        spiralDir: "ccw",
      },
      redScore: gameRef.current?.redScore || 0,
      blueScore: gameRef.current?.blueScore || 0,
      lastUpdate: 0,
      gridWidth,
      gridHeight,
      resetting: false,
      playerDirection: null,
    };
  }, []);

  // Keyboard controls for player (Arrow keys and WASD)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameRef.current) return;

      // Arrow keys and WASD activate player control and set direction
      const keyMap: Record<string, Direction> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        W: "up",
        s: "down",
        S: "down",
        a: "left",
        A: "left",
        d: "right",
        D: "right",
      };

      if (keyMap[e.key]) {
        e.preventDefault();
        playerControlledRef.current = true;

        // Prevent 180-degree turns (instant death)
        const current = gameRef.current.redCycle.direction;
        const next = keyMap[e.key];
        const opposites: Record<Direction, Direction> = {
          up: "down",
          down: "up",
          left: "right",
          right: "left",
        };

        if (opposites[current] !== next) {
          gameRef.current.playerDirection = next;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isCollision = useCallback((x: number, y: number, cycle: Cycle, opponent: Cycle, gridWidth: number, gridHeight: number): boolean => {
    // Wall collision (top boundary is lower to avoid title area)
    const topBoundary = 12; // Keep cycles below title area
    if (x < 0 || x >= gridWidth || y < topBoundary || y >= gridHeight) return true;

    // Own trail collision (skip last position - current position)
    for (let i = 0; i < cycle.trail.length - 1; i++) {
      if (cycle.trail[i].x === x && cycle.trail[i].y === y) return true;
    }

    // Opponent trail collision
    for (const pos of opponent.trail) {
      if (pos.x === x && pos.y === y) return true;
    }

    return false;
  }, []);

  const getNextPosition = useCallback((cycle: Cycle, direction: Direction): Position => {
    let { x, y } = cycle;
    switch (direction) {
      case "up": y--; break;
      case "down": y++; break;
      case "left": x--; break;
      case "right": x++; break;
    }
    return { x, y };
  }, []);

  const getValidDirections = useCallback((cycle: Cycle): Direction[] => {
    const opposite: Record<Direction, Direction> = {
      up: "down", down: "up", left: "right", right: "left"
    };
    return (["up", "down", "left", "right"] as Direction[]).filter(d => d !== opposite[cycle.direction]);
  }, []);

  // Flood fill to count reachable cells from a position
  const countReachable = useCallback((
    startX: number,
    startY: number,
    cycle: Cycle,
    opponent: Cycle,
    gridWidth: number,
    gridHeight: number
  ): number => {
    const topBoundary = 12;
    const visited = new Set<string>();
    const queue: { x: number; y: number }[] = [{ x: startX, y: startY }];
    let count = 0;
    const maxCheck = 200; // Limit for performance

    // Build blocked set from trails
    const blocked = new Set<string>();
    for (const p of cycle.trail) blocked.add(`${p.x},${p.y}`);
    for (const p of opponent.trail) blocked.add(`${p.x},${p.y}`);

    while (queue.length > 0 && count < maxCheck) {
      const pos = queue.shift()!;
      const key = `${pos.x},${pos.y}`;

      if (visited.has(key)) continue;
      if (pos.x < 0 || pos.x >= gridWidth || pos.y < topBoundary || pos.y >= gridHeight) continue;
      if (blocked.has(key)) continue;

      visited.add(key);
      count++;

      queue.push({ x: pos.x + 1, y: pos.y });
      queue.push({ x: pos.x - 1, y: pos.y });
      queue.push({ x: pos.x, y: pos.y + 1 });
      queue.push({ x: pos.x, y: pos.y - 1 });
    }

    return count;
  }, []);

  const evaluateDirection = useCallback((
    cycle: Cycle,
    opponent: Cycle,
    direction: Direction,
    gridWidth: number,
    gridHeight: number
  ): number => {
    const next = getNextPosition(cycle, direction);

    // Immediate death = very bad
    if (isCollision(next.x, next.y, cycle, opponent, gridWidth, gridHeight)) {
      return -1000;
    }

    // Count reachable cells - CRITICAL for survival
    const reachable = countReachable(next.x, next.y, cycle, opponent, gridWidth, gridHeight);

    // Check if this risky move could trap opponent
    const opponentSpaceAfter = countReachable(opponent.x, opponent.y,
      { ...cycle, trail: [...cycle.trail, next] },
      opponent, gridWidth, gridHeight);
    const worthTheRisk = opponentSpaceAfter < 40; // Opponent would be in trouble

    // Skilled tight turns - lower thresholds, cycles can navigate small spaces
    if (reachable < 5) {
      if (worthTheRisk && reachable > 2) return 50; // Risky but worth it!
      return -900;
    }
    if (reachable < 15) {
      if (worthTheRisk) return 100; // Take the risk to trap them!
      return -300;
    }
    if (reachable < 30) {
      if (worthTheRisk) return 80;
      return -100;
    }

    // Check space advantage - if we have more space, go for the kill!
    const mySpace = reachable;
    const theirSpace = countReachable(opponent.x, opponent.y, cycle, opponent, gridWidth, gridHeight);
    const spaceAdvantage = mySpace / Math.max(theirSpace, 1);

    // Gravitate toward opponent
    const currentDist = Math.abs(cycle.x - opponent.x) + Math.abs(cycle.y - opponent.y);
    const nextDist = Math.abs(next.x - opponent.x) + Math.abs(next.y - opponent.y);
    let approachBonus = 0;
    if (nextDist < currentDist) {
      approachBonus = 40; // Moving closer is good
    } else if (nextDist > currentDist) {
      approachBonus = -20; // Moving away is bad
    }

    // HUNT MODE - if we have significantly more space, go around and seal them in!
    let huntBonus = 0;
    if (spaceAdvantage > 1.5) {
      // We have 50%+ more space - time to hunt!
      // Bonus for moves that go AROUND the opponent (flanking)
      const goingAround = (
        (opponent.direction === "up" || opponent.direction === "down") &&
        (direction === "left" || direction === "right") &&
        Math.abs(next.y - opponent.y) < 15
      ) || (
        (opponent.direction === "left" || opponent.direction === "right") &&
        (direction === "up" || direction === "down") &&
        Math.abs(next.x - opponent.x) < 15
      );

      if (goingAround) {
        huntBonus = 60; // Flank them!
      }

      // Extra bonus for getting ahead of where they're going
      const aheadOfThem = (
        (opponent.direction === "up" && next.y < opponent.y) ||
        (opponent.direction === "down" && next.y > opponent.y) ||
        (opponent.direction === "left" && next.x < opponent.x) ||
        (opponent.direction === "right" && next.x > opponent.x)
      );
      if (aheadOfThem && currentDist < 25) {
        huntBonus += 50; // Cut them off!
      }
    }

    // DESPERATION MODE - if opponent has way more space, play defensive
    let survivalBonus = 0;
    if (spaceAdvantage < 0.6) {
      // We're in trouble! Prioritize survival
      survivalBonus = reachable * 0.5; // Really want open space
    }

    // Try to box in opponent - check their space from this position
    const opponentSpace = countReachable(opponent.x, opponent.y,
      { ...cycle, trail: [...cycle.trail, next] }, // Simulate our move
      opponent, gridWidth, gridHeight);

    // Bonus for reducing opponent's space (aggressive play)
    let aggressiveBonus = 0;
    if (opponentSpace < 30) {
      aggressiveBonus = 100; // Almost got them!
    } else if (opponentSpace < 60) {
      aggressiveBonus = 70; // We're boxing them in!
    } else if (opponentSpace < 100) {
      aggressiveBonus = 45;
    } else if (opponentSpace < 150) {
      aggressiveBonus = 20;
    }

    // Vulnerability check - detect cutoff opportunities
    let cutoffBonus = 0;
    const topBoundary = 12;

    // Check if opponent is near a wall or has limited options
    const opponentNearTop = opponent.y < topBoundary + 8;
    const opponentNearBottom = opponent.y > gridHeight - 8;
    const opponentNearLeft = opponent.x < 8;
    const opponentNearRight = opponent.x > gridWidth - 8;
    const opponentNearWall = opponentNearTop || opponentNearBottom || opponentNearLeft || opponentNearRight;

    // Check opponent's current escape routes
    const oppEscapes = countReachable(opponent.x, opponent.y, cycle, opponent, gridWidth, gridHeight);
    const opponentVulnerable = oppEscapes < 120;

    if (opponentNearWall && opponentVulnerable) {
      // Opponent is vulnerable! Check if we can cut them off
      // Bonus for moving to cut off their escape
      if (opponentNearTop && next.y < opponent.y) {
        cutoffBonus = 50; // Get above them
      } else if (opponentNearBottom && next.y > opponent.y) {
        cutoffBonus = 50; // Get below them
      } else if (opponentNearLeft && next.x < opponent.x) {
        cutoffBonus = 50; // Get to their left
      } else if (opponentNearRight && next.x > opponent.x) {
        cutoffBonus = 50; // Get to their right
      }

      // Extra bonus if we're flanking (perpendicular to their direction)
      const flanking = (
        (opponent.direction === "up" || opponent.direction === "down") &&
        (direction === "left" || direction === "right")
      ) || (
        (opponent.direction === "left" || opponent.direction === "right") &&
        (direction === "up" || direction === "down")
      );
      if (flanking && currentDist < 20) {
        cutoffBonus += 40; // Go for the cutoff!
      }
    }

    // Skilled tight movement - minimal straight preference, encourages turns
    const straightBonus = direction === cycle.direction ? 1 : 0;
    const randomFactor = Math.random() * 15;

    // Tight turn bonus - reward turns when close to opponent for skillful dodging
    let tightTurnBonus = 0;
    if (currentDist < 20 && direction !== cycle.direction) {
      tightTurnBonus = 15; // Encourage tight maneuvers near opponent
    }

    // Side-by-side parallel bonus - dramatic close racing!
    let sideBySideBonus = 0;
    const nextXDist = Math.abs(next.x - opponent.x);
    const nextYDist = Math.abs(next.y - opponent.y);
    if (direction === opponent.direction) {
      // Running same direction - check if side by side
      if ((direction === "up" || direction === "down") && nextXDist <= 2 && nextXDist >= 1) {
        sideBySideBonus = 80; // Right next to each other horizontally!
      } else if ((direction === "left" || direction === "right") && nextYDist <= 2 && nextYDist >= 1) {
        sideBySideBonus = 80; // Right next to each other vertically!
      }
    }

    // Preference for open space (but less than before - skilled cycles can handle tight spots)
    const openBonus = Math.min(reachable, 100) * 0.2;

    return approachBonus + aggressiveBonus + cutoffBonus + huntBonus + survivalBonus + tightTurnBonus + sideBySideBonus + straightBonus + randomFactor + openBonus;
  }, [getNextPosition, isCollision, countReachable]);

  // Get next direction in spiral (clockwise or counter-clockwise)
  const getSpiralTurn = useCallback((dir: Direction, spiralDir: "cw" | "ccw"): Direction => {
    const cw: Record<Direction, Direction> = { up: "right", right: "down", down: "left", left: "up" };
    const ccw: Record<Direction, Direction> = { up: "left", left: "down", down: "right", right: "up" };
    return spiralDir === "cw" ? cw[dir] : ccw[dir];
  }, []);

  const aiDecide = useCallback((cycle: Cycle, opponent: Cycle, gridWidth: number, gridHeight: number): Direction => {
    const validDirs = getValidDirections(cycle);

    // Check if we should start a spiral (random chance when safe)
    const mySpace = countReachable(cycle.x, cycle.y, cycle, opponent, gridWidth, gridHeight);
    if (cycle.spiralMode === 0 && mySpace > 150 && Math.random() < 0.008) {
      // Start spiral! 8-16 steps
      cycle.spiralMode = 8 + Math.floor(Math.random() * 8);
      cycle.spiralDir = Math.random() < 0.5 ? "cw" : "ccw";
    }

    // PERIMETER TRAP TACTIC - circle the arena to box opponent in
    const topBoundary = 12;
    const nearLeftWall = cycle.x < 10;
    const nearRightWall = cycle.x > gridWidth - 10;
    const nearTopWall = cycle.y < topBoundary + 10;
    const nearBottomWall = cycle.y > gridHeight - 10;
    const onPerimeter = nearLeftWall || nearRightWall || nearTopWall || nearBottomWall;

    const oppCenterX = Math.abs(opponent.x - gridWidth / 2) < gridWidth * 0.3;
    const oppCenterY = Math.abs(opponent.y - (topBoundary + gridHeight) / 2) < gridHeight * 0.3;
    const opponentCentered = oppCenterX && oppCenterY;

    // If we have space advantage and opponent is centered, consider perimeter run
    const oppSpace = countReachable(opponent.x, opponent.y, cycle, opponent, gridWidth, gridHeight);
    if (mySpace > oppSpace * 1.3 && opponentCentered && Math.random() < 0.015) {
      // Start perimeter run! Follow the wall
      let perimeterDir: Direction | null = null;

      if (nearTopWall && cycle.direction !== "down") {
        perimeterDir = cycle.x < gridWidth / 2 ? "right" : "left";
      } else if (nearBottomWall && cycle.direction !== "up") {
        perimeterDir = cycle.x < gridWidth / 2 ? "right" : "left";
      } else if (nearLeftWall && cycle.direction !== "right") {
        perimeterDir = cycle.y < (topBoundary + gridHeight) / 2 ? "down" : "up";
      } else if (nearRightWall && cycle.direction !== "left") {
        perimeterDir = cycle.y < (topBoundary + gridHeight) / 2 ? "down" : "up";
      } else if (!onPerimeter) {
        // Head to nearest wall first
        const distToLeft = cycle.x;
        const distToRight = gridWidth - cycle.x;
        const distToTop = cycle.y - topBoundary;
        const distToBottom = gridHeight - cycle.y;
        const minDist = Math.min(distToLeft, distToRight, distToTop, distToBottom);

        if (minDist === distToLeft) perimeterDir = "left";
        else if (minDist === distToRight) perimeterDir = "right";
        else if (minDist === distToTop) perimeterDir = "up";
        else perimeterDir = "down";
      }

      if (perimeterDir) {
        const perimNext = getNextPosition(cycle, perimeterDir);
        if (!isCollision(perimNext.x, perimNext.y, cycle, opponent, gridWidth, gridHeight)) {
          const perimSpace = countReachable(perimNext.x, perimNext.y, cycle, opponent, gridWidth, gridHeight);
          if (perimSpace > 30) {
            return perimeterDir; // Execute perimeter trap!
          }
        }
      }
    }

    // If in spiral mode, try to turn
    if (cycle.spiralMode > 0) {
      const spiralDir = getSpiralTurn(cycle.direction, cycle.spiralDir);
      const spiralNext = getNextPosition(cycle, spiralDir);

      // Check if spiral turn is safe
      if (!isCollision(spiralNext.x, spiralNext.y, cycle, opponent, gridWidth, gridHeight)) {
        const spiralSpace = countReachable(spiralNext.x, spiralNext.y, cycle, opponent, gridWidth, gridHeight);
        if (spiralSpace > 50) {
          cycle.spiralMode--;
          return spiralDir;
        }
      }
      // Spiral not safe, exit spiral mode
      cycle.spiralMode = 0;
    }

    // Normal AI decision
    let bestDir = cycle.direction;
    let bestScore = -Infinity;

    for (const dir of validDirs) {
      const score = evaluateDirection(cycle, opponent, dir, gridWidth, gridHeight);
      if (score > bestScore) {
        bestScore = score;
        bestDir = dir;
      }
    }

    return bestDir;
  }, [getValidDirections, evaluateDirection, getSpiralTurn, getNextPosition, isCollision, countReachable]);

  // Player-controlled cycle update - no AI, just move in current direction
  const updatePlayerCycle = useCallback((cycle: Cycle, opponent: Cycle, gridWidth: number, gridHeight: number) => {
    if (!cycle.alive) return;

    // Move in current direction (player sets direction via keyboard)
    const next = getNextPosition(cycle, cycle.direction);

    // Check collision
    if (isCollision(next.x, next.y, cycle, opponent, gridWidth, gridHeight)) {
      cycle.alive = false;
      return;
    }

    cycle.x = next.x;
    cycle.y = next.y;
    cycle.trail.push({ x: next.x, y: next.y });
  }, [getNextPosition, isCollision]);

  const updateCycle = useCallback((cycle: Cycle, opponent: Cycle, gridWidth: number, gridHeight: number) => {
    if (!cycle.alive) return;

    // AI decides direction
    cycle.direction = aiDecide(cycle, opponent, gridWidth, gridHeight);

    // Move
    const next = getNextPosition(cycle, cycle.direction);

    // Check collision
    if (isCollision(next.x, next.y, cycle, opponent, gridWidth, gridHeight)) {
      cycle.alive = false;
      return;
    }

    cycle.x = next.x;
    cycle.y = next.y;
    cycle.trail.push({ x: next.x, y: next.y });
  }, [aiDecide, getNextPosition, isCollision]);

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Dark background
    ctx.fillStyle = "#0a0a0f";
    ctx.fillRect(0, 0, width, height);

    // Teal grid lines
    ctx.strokeStyle = "rgba(0, 200, 200, 0.15)";
    ctx.lineWidth = 1;

    // Vertical lines
    for (let x = 0; x <= width; x += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= height; y += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Brighter grid intersections
    ctx.fillStyle = "rgba(0, 200, 200, 0.3)";
    for (let x = 0; x <= width; x += GRID_SIZE * 5) {
      for (let y = 0; y <= height; y += GRID_SIZE * 5) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle border around the arena
    const logicalWidth = width / (window.devicePixelRatio || 1);
    const logicalHeight = height / (window.devicePixelRatio || 1);
    ctx.strokeStyle = "rgba(0, 200, 200, 0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(1, 1, logicalWidth - 2, logicalHeight - 2);
  }, []);

  const drawTrail = useCallback((ctx: CanvasRenderingContext2D, cycle: Cycle) => {
    if (cycle.trail.length < 2) return;

    // Glow effect
    ctx.shadowColor = cycle.glowColor;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = cycle.color;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(cycle.trail[0].x * GRID_SIZE + GRID_SIZE / 2, cycle.trail[0].y * GRID_SIZE + GRID_SIZE / 2);

    for (let i = 1; i < cycle.trail.length; i++) {
      ctx.lineTo(cycle.trail[i].x * GRID_SIZE + GRID_SIZE / 2, cycle.trail[i].y * GRID_SIZE + GRID_SIZE / 2);
    }

    ctx.stroke();
    ctx.shadowBlur = 0;
  }, []);

  const drawCycle = useCallback((ctx: CanvasRenderingContext2D, cycle: Cycle) => {
    if (!cycle.alive) return;

    const cx = cycle.x * GRID_SIZE + GRID_SIZE / 2;
    const cy = cycle.y * GRID_SIZE + GRID_SIZE / 2;

    // Bright head glow
    ctx.shadowColor = cycle.glowColor;
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 10;
    ctx.fillStyle = cycle.color;
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }, []);

  useEffect(() => {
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
      ctx.scale(dpr, dpr);
      initGame(window.innerWidth, window.innerHeight, true); // Force on resize
    };

    // Initial setup
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.scale(dpr, dpr);
    if (!gameRef.current) {
      initGame(window.innerWidth, window.innerHeight, true);
    }

    window.addEventListener("resize", resize);

    let animationId: number;
    let lastTime = 0;

    const gameLoop = (timestamp: number) => {
      if (!gameRef.current) return;

      const game = gameRef.current;

      // Update cycles at fixed interval (only if not paused)
      if (!paused && timestamp - game.lastUpdate > CYCLE_SPEED) {
        game.lastUpdate = timestamp;

        if (game.redCycle.alive && game.blueCycle.alive) {
          // Red cycle: player controlled or AI
          if (playerControlledRef.current && game.playerDirection) {
            game.redCycle.direction = game.playerDirection;
            game.playerDirection = null; // Consume the input
          }
          if (playerControlledRef.current) {
            // Player-controlled: just move in current direction
            updatePlayerCycle(game.redCycle, game.blueCycle, game.gridWidth, game.gridHeight);
          } else {
            // AI-controlled
            updateCycle(game.redCycle, game.blueCycle, game.gridWidth, game.gridHeight);
          }
          // Blue is always AI
          updateCycle(game.blueCycle, game.redCycle, game.gridWidth, game.gridHeight);

          // Report trail positions with direction (convert grid to pixel coords)
          onTrailUpdate?.({
            red: game.redCycle.trail.map((p, i, arr) => {
              // Infer direction from next point, or use cycle's current direction
              let dir = game.redCycle.direction;
              if (i < arr.length - 1) {
                const next = arr[i + 1];
                if (next.x > p.x) dir = "right";
                else if (next.x < p.x) dir = "left";
                else if (next.y > p.y) dir = "down";
                else if (next.y < p.y) dir = "up";
              }
              return { x: p.x * GRID_SIZE, y: p.y * GRID_SIZE, direction: dir };
            }),
            blue: game.blueCycle.trail.map((p, i, arr) => {
              let dir = game.blueCycle.direction;
              if (i < arr.length - 1) {
                const next = arr[i + 1];
                if (next.x > p.x) dir = "right";
                else if (next.x < p.x) dir = "left";
                else if (next.y > p.y) dir = "down";
                else if (next.y < p.y) dir = "up";
              }
              return { x: p.x * GRID_SIZE, y: p.y * GRID_SIZE, direction: dir };
            }),
          });
        } else if (!game.resetting) {
          // Someone died - update score and reset (only once!)
          game.resetting = true;

          if (!game.redCycle.alive && game.blueCycle.alive) {
            game.blueScore++;
          } else if (!game.blueCycle.alive && game.redCycle.alive) {
            game.redScore++;
          }
          // Both died = draw, no points

          onScoreUpdate?.(game.redScore, game.blueScore);

          // Reset after short delay
          setTimeout(() => {
            if (canvas) {
              playerControlledRef.current = false; // Back to AI unless player takes control again
              window.dispatchEvent(new CustomEvent("gameReset")); // Notify other components
              // Use actual screen dimensions, not DPR-scaled canvas dimensions
              initGame(window.innerWidth, window.innerHeight);
            }
          }, 1000);
        }
      }

      // Draw
      drawGrid(ctx, canvas.width, canvas.height);
      drawTrail(ctx, game.redCycle);
      drawTrail(ctx, game.blueCycle);
      drawCycle(ctx, game.redCycle);
      drawCycle(ctx, game.blueCycle);

      animationId = requestAnimationFrame(gameLoop);
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, [initGame, updateCycle, updatePlayerCycle, drawGrid, drawTrail, drawCycle, onScoreUpdate, onTrailUpdate, paused]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
