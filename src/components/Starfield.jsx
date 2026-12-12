import { useEffect, useRef } from "react";

const rand = (min, max) => min + Math.random() * (max - min);

function Starfield({ className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let stars = [];
    let shooting = [];
    let frame = 0;
    let lastTime = 0;
    let nextShot = rand(1.5, 4);
    let inView = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(260, Math.round((width * height) / 6500));
      stars = Array.from({ length: count }, () => {
        const depth = Math.random();
        return {
          x: rand(0, width),
          y: rand(0, height),
          radius: 0.35 + depth * 1.25,
          alpha: 0.25 + depth * 0.6,
          twinkle: rand(0.4, 1.6),
          phase: rand(0, Math.PI * 2),
          speed: 0.8 + depth * 3.2,
          pink: Math.random() < 0.12,
        };
      });
    };

    const drawStars = (time) => {
      for (const star of stars) {
        const flicker = 0.55 + 0.45 * Math.sin(time * star.twinkle + star.phase);
        const alpha = star.alpha * flicker;
        const color = star.pink ? "255, 20, 147" : "255, 255, 255";

        if (star.radius > 1.2) {
          ctx.fillStyle = `rgba(${color}, ${alpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const spawnShootingStar = () => {
      const angle = rand(0.3, 0.55);
      const speed = rand(520, 760);
      shooting.push({
        x: rand(width * 0.05, width * 0.75),
        y: rand(-20, height * 0.35),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        duration: rand(0.7, 1.1),
        length: rand(90, 150),
        pink: Math.random() < 0.4,
      });
    };

    const drawShootingStars = (delta) => {
      shooting = shooting.filter((s) => s.life < s.duration);
      for (const s of shooting) {
        s.life += delta;
        s.x += s.vx * delta;
        s.y += s.vy * delta;

        const progress = s.life / s.duration;
        const alpha = Math.sin(Math.min(progress, 1) * Math.PI);
        const norm = Math.hypot(s.vx, s.vy);
        const tailX = s.x - (s.vx / norm) * s.length;
        const tailY = s.y - (s.vy / norm) * s.length;
        const color = s.pink ? "255, 20, 147" : "255, 255, 255";

        const gradient = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        gradient.addColorStop(0, `rgba(${color}, 0)`);
        gradient.addColorStop(1, `rgba(${color}, ${alpha})`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
    };

    const render = (now) => {
      frame = requestAnimationFrame(render);
      if (!inView || document.hidden) {
        lastTime = now;
        return;
      }

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const time = now / 1000;

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        star.x -= star.speed * delta;
        if (star.x < -4) {
          star.x = width + 4;
          star.y = rand(0, height);
        }
      }
      drawStars(time);

      nextShot -= delta;
      if (nextShot <= 0) {
        spawnShootingStar();
        nextShot = rand(2.5, 6);
      }
      drawShootingStars(delta);
    };

    build();

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduceMotion) {
        ctx.clearRect(0, 0, width, height);
        drawStars(0);
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    intersectionObserver.observe(canvas);

    if (reduceMotion) {
      drawStars(0);
    } else {
      lastTime = performance.now();
      frame = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

export default Starfield;
