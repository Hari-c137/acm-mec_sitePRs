import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function ParticleNetwork({ pointCount = 80 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const _points = [];
    const velocities = [];
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(pointCount * 3);
    const colors = new Float32Array(pointCount * 3);

    for (let i = 0; i < pointCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = Math.random() * 10 - 5;

      velocities.push((Math.random() - 0.5) * 0.02);
      velocities.push((Math.random() - 0.5) * 0.02);
      velocities.push((Math.random() - 0.5) * 0.02);

      colors[i * 3] = 45 / 255;
      colors[i * 3 + 1] = 183 / 255;
      colors[i * 3 + 2] = 229 / 255;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
    });
    const pointsMesh = new THREE.Points(geometry, material);
    scene.add(pointsMesh);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x2db7e5,
      transparent: true,
      opacity: 0.15,
    });
    const lineGeometry = new THREE.BufferGeometry();
    const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineMesh);

    camera.position.z = 12;

    const mouse = new THREE.Vector2(-100, -100);
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let time = 0;
    const clock = new THREE.Clock();

    function animate() {
      const delta = clock.getDelta();
      time += delta;

      const posAttr = geometry.attributes.position;
      const _linePos = [];

      for (let i = 0; i < pointCount; i++) {
        posAttr.setX(i, posAttr.getX(i) + velocities[i * 3]);
        posAttr.setY(i, posAttr.getY(i) + velocities[i * 3 + 1]);
        posAttr.setZ(i, posAttr.getZ(i) + velocities[i * 3 + 2]);

        const dx = posAttr.getX(i) - mouse.x * 10;
        const dy = posAttr.getY(i) - mouse.y * 5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 3) {
          posAttr.setX(i, posAttr.getX(i) + dx * 0.05);
          posAttr.setY(i, posAttr.getY(i) + dy * 0.05);
        }

        if (posAttr.getX(i) > 10) posAttr.setX(i, -10);
        if (posAttr.getX(i) < -10) posAttr.setX(i, 10);
        if (posAttr.getY(i) > 5) posAttr.setY(i, -5);
        if (posAttr.getY(i) < -5) posAttr.setY(i, 5);
        if (posAttr.getZ(i) > 5) posAttr.setZ(i, -5);
        if (posAttr.getZ(i) < -5) posAttr.setZ(i, 5);
      }
      posAttr.needsUpdate = true;

      const linePos2 = [];
      const threshold = 3;
      for (let i = 0; i < pointCount; i++) {
        for (let j = i + 1; j < pointCount; j++) {
          const d = posAttr.getX(i) - posAttr.getX(j);
          const d2 = posAttr.getY(i) - posAttr.getY(j);
          const d3 = posAttr.getZ(i) - posAttr.getZ(j);
          const dist = Math.sqrt(d * d + d2 * d2 + d3 * d3);
          if (dist < threshold) {
            linePos2.push(
              posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i),
              posAttr.getX(j), posAttr.getY(j), posAttr.getZ(j),
            );
          }
        }
      }
      lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePos2, 3));
      lineGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      lineGeometry.dispose();
      material.dispose();
      lineMaterial.dispose();
    };
  }, [pointCount]);

  return <canvas className="webgl-container" ref={ref} />;
}
