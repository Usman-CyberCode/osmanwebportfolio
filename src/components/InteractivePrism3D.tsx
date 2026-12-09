"use client";

import { useEffect, useRef } from "react";

interface InteractivePrism3DProps {
  accentIntensity?: number;
  activeLabel?: string;
}

type Vec3 = [number, number, number];

const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_VERTICES: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
];

const VERTICES: Vec3[] = RAW_VERTICES.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const FACES: [number, number, number][] = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y2, z2];
}

export function InteractivePrism3D({
  accentIntensity = 1,
  activeLabel = "ARCHITECTURE CORE",
}: InteractivePrism3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const accentRef = useRef(accentIntensity);

  useEffect(() => {
    accentRef.current = accentIntensity;
  }, [accentIntensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 360;
    let height = 360;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let time = 0.7;

    const drawFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.31;

      const scrollAngle = (window.scrollY || 0) * 0.0014;
      pointerCurrent.current.x +=
        (pointerTarget.current.x - pointerCurrent.current.x) * 0.07;
      pointerCurrent.current.y +=
        (pointerTarget.current.y - pointerCurrent.current.y) * 0.07;

      const rx = 0.42 + Math.sin(time * 0.45) * 0.14 + pointerCurrent.current.y * 0.55;
      const ry = time * 0.52 + scrollAngle + pointerCurrent.current.x * 0.75;

      // Subtle atmospheric inner crimson halo
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.45);
      glow.addColorStop(0, `rgba(229, 9, 32, ${0.22 * accentRef.current})`);
      glow.addColorStop(0.5, `rgba(163, 13, 25, ${0.09 * accentRef.current})`);
      glow.addColorStop(1, "rgba(8, 6, 9, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Draw orbital precision ellipses
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ry * 0.35);
      ctx.strokeStyle = "rgba(245, 242, 242, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.38, radius * 0.46, -0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(229, 9, 32, ${0.38 * accentRef.current})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.22, radius * 0.36, 0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Project 3D vertices
      const fov = 3.6;
      const transformed = VERTICES.map((v) => rotatePoint(v, rx, ry));
      const projected = transformed.map(([x, y, z]) => {
        const scale = fov / (fov - z);
        return {
          x: cx + x * radius * scale,
          y: cy + y * radius * scale,
          z,
        };
      });

      // Light vector (upper-left studio key + subtle crimson rim)
      const keyLight: Vec3 = [-0.45, -0.55, 0.7];
      const rimLight: Vec3 = [0.65, 0.35, 0.65];

      const sortedFaces = FACES.map(([a, b, c]) => {
        const va = transformed[a];
        const vb = transformed[b];
        const vc = transformed[c];

        const ux = vb[0] - va[0];
        const uy = vb[1] - va[1];
        const uz = vb[2] - va[2];
        const vx = vc[0] - va[0];
        const vy = vc[1] - va[1];
        const vz = vc[2] - va[2];

        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        const avgZ = (va[2] + vb[2] + vc[2]) / 3;
        return { a, b, c, nx, ny, nz, avgZ };
      }).sort((f1, f2) => f1.avgZ - f2.avgZ);

      for (const face of sortedFaces) {
        if (face.nz < -0.15) continue;

        const pa = projected[face.a];
        const pb = projected[face.b];
        const pc = projected[face.c];

        const keyDot = Math.max(
          0,
          face.nx * keyLight[0] + face.ny * keyLight[1] + face.nz * keyLight[2]
        );
        const rimDot = Math.max(
          0,
          face.nx * rimLight[0] + face.ny * rimLight[1] + face.nz * rimLight[2]
        );

        const base = 11 + Math.round(keyDot * 34);
        const redBoost = Math.round(rimDot * 72 * accentRef.current + keyDot * 14);
        const r = Math.min(255, base + redBoost);
        const g = Math.min(255, base + Math.round(keyDot * 6));
        const b = Math.min(255, base + Math.round(keyDot * 10));

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.lineTo(pc.x, pc.y);
        ctx.closePath();

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.88)`;
        ctx.fill();

        const edgeAlpha = 0.22 + keyDot * 0.42;
        ctx.strokeStyle =
          rimDot > 0.48
            ? `rgba(229, 9, 32, ${Math.min(0.85, edgeAlpha + 0.2)})`
            : `rgba(245, 242, 242, ${edgeAlpha * 0.65})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw crisp specular vertex nodes
      for (const p of projected) {
        if (p.z > 0.15) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(245, 242, 242, 0.85)";
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        time += 0.012;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
    };

    const handlePointerLeave = () => {
      pointerTarget.current = { x: 0, y: 0 };
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label={`Interactive 3D architectural geometry: ${activeLabel}`}
      className="relative flex aspect-square w-full max-w-[400px] items-center justify-center select-none"
    >
      {/* Outer Orbital Precision Ring */}
      <div
        aria-hidden="true"
        className="animate-orbit-slow pointer-events-none absolute inset-4 rounded-full border border-dashed border-white/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full border border-white/[0.06]"
      />

      <canvas
        ref={canvasRef}
        className="relative z-10 block h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Active Core Label */}
      <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center">
        <span className="border border-white/10 bg-[#080609]/85 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#F5F2F2]/80 uppercase backdrop-blur-sm">
          {activeLabel}
        </span>
      </div>
    </div>
  );
}
