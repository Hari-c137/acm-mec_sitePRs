import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

/**
 * TerminalBackground — WebGL-powered hero background.
 * Floating monospace characters drift like terminal output.
 */
export default function TerminalBackground() {
  const ref = useRef(null);
  const [chars] = useState(
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+-=[]{}|;:,.<>?/~`".split(""),
  );

  useEffect(() => {
    if (!ref.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const charGroup = new THREE.Group();
    const charMeshes = [];

    const createCharMesh = (char, x, y, z, size, color) => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = color;
      ctx.font = "bold 40px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(char, 32, 36);

      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(material);
      sprite.position.set(x, y, z);
      sprite.scale.set(size, size, 1);
      sprite.userData = {
        floatSpeed: 0.5 + Math.random() * 1.5,
        floatOffset: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.3,
        driftY: (Math.random() - 0.5) * 0.3,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: 0.3 + Math.random() * 0.7,
      };
      return sprite;
    };

    for (let i = 0; i < 60; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 10;
      const z = Math.random() * 10 - 5;
      const size = 0.4 + Math.random() * 0.8;
      const color = Math.random() > 0.7 ? "#2DB7E5" : "#1e293b";
      const mesh = createCharMesh(char, x, y, z, size, color);
      charMeshes.push(mesh);
      charGroup.add(mesh);
    }
    scene.add(charGroup);

    const ambientLight = new THREE.AmbientLight(0x404040, 1);
    scene.add(ambientLight);

    camera.position.z = 8;

    let time = 0;
    const clock = new THREE.Clock();

    function animate() {
      const delta = clock.getDelta();
      time += delta;

      charMeshes.forEach((mesh) => {
        mesh.position.y += Math.sin(time * mesh.userData.floatSpeed + mesh.userData.floatOffset) * 0.01;
        mesh.position.x += mesh.userData.driftX;
        mesh.position.y += mesh.userData.driftY;
        mesh.rotation.z += mesh.userData.rotationSpeed;

        if (mesh.position.y > 6) mesh.position.y = -6;
        if (mesh.position.y < -6) mesh.position.y = 6;
        if (mesh.position.x > 10) mesh.position.x = -10;
        if (mesh.position.x < -10) mesh.position.x = 10;

        mesh.material.opacity =
          mesh.userData.opacity + Math.sin(time * 2 + mesh.userData.floatOffset) * 0.2;
      });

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
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      scene.traverse((object) => {
        if (object.material) object.material.dispose();
        if (object.geometry) object.geometry.dispose();
      });
    };
  }, []);

  return <canvas className="webgl-container" ref={ref} />;
}
