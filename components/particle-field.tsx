"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };

function readColor(variable: string) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  const [h = "190", s = "90%", l = "50%"] = raw.split(/\s+/);
  return (alpha: number) => `hsla(${h}, ${s}, ${l}, ${alpha})`;
}

/**
 * Interactive "neural network" background: drifting nodes that link up
 * when close and gently react to the pointer. Theme-aware, pauses when
 * off-screen and renders a single static frame for reduced-motion users.
 */
export function ParticleField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let running = true;
    const pointer = { x: -9999, y: -9999 };
    let primary = readColor("--primary");
    let accent = readColor("--accent");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((width * height) / 14000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = 130;

      for (const node of nodes) {
        if (!reduceMotion) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 0.1) {
            node.vx -= (dx / dist) * 0.02;
            node.vy -= (dy / dist) * 0.02;
          }
          node.vx *= 0.995;
          node.vy *= 0.995;
          const speed = Math.hypot(node.vx, node.vy);
          if (speed < 0.12) {
            node.vx += (Math.random() - 0.5) * 0.04;
            node.vy += (Math.random() - 0.5) * 0.04;
          }
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDistance) {
            ctx.strokeStyle = (i % 3 === 0 ? accent : primary)((1 - dist / linkDistance) * 0.35);
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pointerDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pointerDist < 180) {
          ctx.strokeStyle = primary((1 - pointerDist / 180) * 0.6);
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = (i % 3 === 0 ? accent : primary)(0.85);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      draw();
      frame = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const visibility = new IntersectionObserver(([entry]) => {
      const shouldRun = entry.isIntersecting && !reduceMotion;
      if (shouldRun && !running) {
        running = true;
        loop();
      } else if (!shouldRun) {
        running = false;
        window.cancelAnimationFrame(frame);
      }
    });

    const themeObserver = new MutationObserver(() => {
      primary = readColor("--primary");
      accent = readColor("--accent");
      if (reduceMotion) draw();
    });

    resize();
    if (reduceMotion) {
      running = false;
      draw();
    } else {
      loop();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw();
    });
    resizeObserver.observe(canvas);
    visibility.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
