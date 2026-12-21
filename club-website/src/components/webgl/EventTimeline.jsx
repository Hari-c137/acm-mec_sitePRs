import { useRef, useEffect } from "react";
import * as THREE from "three";

export default function EventTimeline({ events = [] }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || events.length === 0) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const group = new THREE.Group();
    scene.add(group);

    const eventMeshes = [];
    const helixRadius = 6;
    const helixHeight = 12;

    events.forEach((event, i) => {
      const t = i / Math.max(events.length - 1, 1);
      const angle = t * Math.PI * 4;
      const x = Math.cos(angle) * helixRadius;
      const y = (t - 0.5) * helixHeight;
      const z = Math.sin(angle) * helixRadius;

      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#070D17";
      ctx.fillRect(0, 0, 256, 64);
      ctx.fillStyle = "#2DB7E5";
      ctx.font = "bold 14px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(event.title.slice(0, 20), 128, 32);

      const texture = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(x, y, z);
      sprite.scale.set(2.5, 0.7, 1);
      sprite.userData = { eventId: event.id, baseY: y };
      group.add(sprite);
      eventMeshes.push(sprite);

      if (i > 0) {
        const prev = eventMeshes[i - 1];
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(prev.position.x, prev.position.y, prev.position.z),
          new THREE.Vector3(x, y, z),
        ]);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0x2db7e5,
          transparent: true,
          opacity: 0.3,
        });
        const line = new THREE.Line(lineGeo, lineMat);
        group.add(line);
      }
    });

    camera.position.z = 18;
    camera.position.y = 2;

    let time = 0;
    const clock = new THREE.Clock();

    function animate() {
      const delta = clock.getDelta();
      time += delta;

      group.rotation.y = time * 0.15;
      group.rotation.x = Math.sin(time * 0.5) * 0.1;

      eventMeshes.forEach((mesh, i) => {
        mesh.position.y = mesh.userData.baseY + Math.sin(time * 2 + i) * 0.3;
        mesh.scale.setScalar(1 + Math.sin(time * 3 + i) * 0.05);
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
      group.traverse((object) => {
        if (object.material) object.material.dispose();
        if (object.geometry) object.geometry.dispose();
      });
    };
  }, [events]);

  return <canvas className="webgl-container h-full w-full" ref={ref} />;
}
