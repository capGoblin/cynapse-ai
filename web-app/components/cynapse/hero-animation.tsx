"use client";

import { useEffect, useRef } from "react";

// Define interfaces for the objects used in the animation
interface WireframePoint {
  x: number;
  y: number;
  z: number;
  opacity: number;
}

interface Particle {
  angle: number;
  distance: number;
  speed: number;
  size: number;
  opacity: number;
  yOffset: number;
}

interface NeuralNode {
  x: number;
  y: number;
  radius: number;
  connections: number[];
  brightness: number;
  pulseDirection: number;
  rotation: number;
  rotationSpeed: number;
}

export default function HeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions to match its display size
    const resizeCanvas = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (canvas.width !== width || canvas.height !== height) {
        const { devicePixelRatio: ratio = 1 } = window;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.scale(ratio, ratio);
        return true;
      }
      return false;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Central neural network
    const neuralNetwork = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: Math.min(canvas.width, canvas.height) * 0.25,
      nodes: [] as NeuralNode[],
      particles: [] as Particle[],
      brightness: 0.6,
      pulseDirection: 0.002,
      rotation: 0,
      rotationSpeed: 0.0003,
    };

    // Generate neural nodes
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const distance = neuralNetwork.radius * (0.3 + Math.random() * 0.4);
      neuralNetwork.nodes.push({
        x: neuralNetwork.x + Math.cos(angle) * distance,
        y: neuralNetwork.y + Math.sin(angle) * distance,
        radius: 3 + Math.random() * 4,
        connections: [],
        brightness: 0.4 + Math.random() * 0.4,
        pulseDirection: 0.001 + Math.random() * 0.002,
        rotation: 0,
        rotationSpeed: 0.0005 + Math.random() * 0.001,
      });
    }

    // Generate floating particles
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = neuralNetwork.radius * (1.2 + Math.random() * 1.5);
      neuralNetwork.particles.push({
        angle,
        distance,
        speed: 0.001 + Math.random() * 0.003,
        size: 1 + Math.random() * 2,
        opacity: 0.2 + Math.random() * 0.4,
        yOffset: Math.random() * 20 - 10,
      });
    }

    // Animation loop
    let animationFrameId: number;
    let lastTime = 0;

    const animate = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update neural network center position
      neuralNetwork.x = canvas.width / 2;
      neuralNetwork.y = canvas.height / 2;
      neuralNetwork.radius = Math.min(canvas.width, canvas.height) * 0.25;

      // Update neural network rotation
      neuralNetwork.rotation += neuralNetwork.rotationSpeed * deltaTime;

      // Pulse the network brightness
      neuralNetwork.brightness += neuralNetwork.pulseDirection;
      if (neuralNetwork.brightness > 0.8 || neuralNetwork.brightness < 0.4) {
        neuralNetwork.pulseDirection *= -1;
      }

      // Draw neural connections
      ctx.strokeStyle = `rgba(100, 200, 255, ${neuralNetwork.brightness * 0.3})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      
      for (let i = 0; i < neuralNetwork.nodes.length; i++) {
        const node1 = neuralNetwork.nodes[i];
        for (let j = i + 1; j < neuralNetwork.nodes.length; j++) {
          const node2 = neuralNetwork.nodes[j];
          const distance = Math.sqrt(
            Math.pow(node1.x - node2.x, 2) + Math.pow(node1.y - node2.y, 2)
          );
          
          if (distance < neuralNetwork.radius * 0.8) {
            ctx.moveTo(node1.x, node1.y);
            ctx.lineTo(node2.x, node2.y);
          }
        }
      }
      ctx.stroke();

      // Draw neural nodes
      for (const node of neuralNetwork.nodes) {
        node.brightness += node.pulseDirection;
        if (node.brightness > 0.8 || node.brightness < 0.3) {
          node.pulseDirection *= -1;
        }

        // Node glow
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 2
        );
        gradient.addColorStop(0, `rgba(100, 200, 255, ${node.brightness})`);
        gradient.addColorStop(0.5, `rgba(80, 150, 200, ${node.brightness * 0.6})`);
        gradient.addColorStop(1, `rgba(50, 100, 150, 0)`);

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(150, 200, 255, ${node.brightness})`;
        ctx.fill();
      }

      // Draw floating particles
      for (const particle of neuralNetwork.particles) {
        particle.angle += particle.speed;

        const x = neuralNetwork.x + Math.cos(particle.angle) * particle.distance;
        const y = neuralNetwork.y + Math.sin(particle.angle) * particle.distance + particle.yOffset;

        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(150, 200, 255, ${particle.opacity})`;
        ctx.fill();

        // Add glow to larger particles
        if (particle.size > 1.5) {
          const glow = ctx.createRadialGradient(
            x, y, 0,
            x, y, particle.size * 2
          );
          glow.addColorStop(0, `rgba(150, 200, 255, ${particle.opacity * 0.3})`);
          glow.addColorStop(1, "rgba(150, 200, 255, 0)");

          ctx.beginPath();
          ctx.arc(x, y, particle.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      // Add occasional energy pulses
      if (time % 4000 < 50) {
        const pulseRadius = neuralNetwork.radius * 0.5;
        const maxRadius = neuralNetwork.radius * 2;
        let currentRadius = pulseRadius;
        let opacity = 0.3;

        const expandPulse = () => {
          currentRadius += 2;
          opacity *= 0.95;

          ctx.beginPath();
          ctx.arc(neuralNetwork.x, neuralNetwork.y, currentRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(100, 200, 255, ${opacity})`;
          ctx.lineWidth = 2;
          ctx.stroke();

          if (currentRadius < maxRadius && opacity > 0.01) {
            requestAnimationFrame(expandPulse);
          }
        };

        expandPulse();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ width: "100%", height: "100%" }}
    />
  );
}
