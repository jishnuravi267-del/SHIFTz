import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Three.js Data Visualization - Shift Zero
 * 3D bar chart visualization for predictive data
 */
export default function ThreeDataViz() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 3, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);

    // Create bars
    const barCount = 8;
    const bars: THREE.Mesh[] = [];
    const targetHeights: number[] = [];

    for (let i = 0; i < barCount; i++) {
      const height = Math.random() * 3 + 1;
      targetHeights.push(height);

      const geometry = new THREE.BoxGeometry(0.6, 0.1, 0.6);
      const hue = (i / barCount) * 0.3 + 0.6; // Purple to blue
      const color = new THREE.Color().setHSL(hue, 1, 0.6);

      const material = new THREE.MeshPhongMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.3,
      });

      const bar = new THREE.Mesh(geometry, material);
      bar.position.x = (i - barCount / 2) * 1.2;
      bar.position.y = 0;
      bar.scale.y = 0.1;

      scene.add(bar);
      bars.push(bar);
    }

    // Add lighting
    const light = new THREE.PointLight(0x7f00ff, 1.5);
    light.position.set(5, 10, 5);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0x9b30ff, 0.6);
    scene.add(ambientLight);

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Animation
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Animate bars
      bars.forEach((bar, i) => {
        const currentHeight = bar.scale.y;
        const targetHeight = targetHeights[i];
        bar.scale.y += (targetHeight - currentHeight) * 0.05;
        bar.position.y = bar.scale.y / 2;

        // Rotate
        bar.rotation.x += 0.001;
        bar.rotation.z += 0.0005;
      });

      // Rotate scene
      scene.rotation.y += 0.0005;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
}
