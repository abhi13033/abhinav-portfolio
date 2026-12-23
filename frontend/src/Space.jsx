import { useEffect, useRef } from "react";
import * as THREE from "three";
import { calm } from "./data";

export default function Space() {
  const ref = useRef();
  useEffect(() => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: true }); }
    catch { return; } // no WebGL: the CSS background remains
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    camera.position.z = 12;
    scene.add(new THREE.AmbientLight(0x8877ff, 1.2));
    const sun = new THREE.DirectionalLight(0xffc15e, 2.5);
    sun.position.set(5, 4, 6); scene.add(sun);
    const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, flatShading: true, ...extra });
    const add = (obj, x, y, z, parent = scene) => { obj.position.set(x, y, z); parent.add(obj); return obj; };
    const mesh = (geo, m) => new THREE.Mesh(geo, m);

    const points = new Float32Array(3600).map(() => (Math.random() - 0.5) * 100);
    const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(points, 3)), new THREE.PointsMaterial({ color: 0xdde6ff, size: 0.12 }));
    scene.add(stars);

    const planet = add(mesh(new THREE.IcosahedronGeometry(2.2, 2), mat(0x5b4bd6)), 9, -7, -6);
    const ring = add(mesh(new THREE.TorusGeometry(3.5, 0.12, 8, 80), mat(0x7ee7ff)), 0, 0, 0, planet);
    ring.rotation.x = 1.9;
    add(mesh(new THREE.IcosahedronGeometry(1.4, 1), mat(0xffc15e)), -10, -16, -8);

    const rocket = new THREE.Group();
    add(mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.4, 16), mat(0xeef2ff)), 0, 0, 0, rocket);
    add(mesh(new THREE.ConeGeometry(0.35, 0.7, 16), mat(0xff6b6b)), 0, 1.05, 0, rocket);
    [0, 1, 2].forEach(i => { const a = i * 2.09; add(mesh(new THREE.BoxGeometry(0.1, 0.6, 0.5), mat(0xff6b6b)), Math.sin(a) * 0.45, -0.6, Math.cos(a) * 0.45, rocket).rotation.y = a; });
    const flame = add(mesh(new THREE.ConeGeometry(0.25, 0.9, 12), new THREE.MeshBasicMaterial({ color: 0xffc15e })), 0, -1.15, 0, rocket);
    flame.rotation.x = Math.PI;
    scene.add(rocket);

    const shapes = Array.from({ length: 14 }, (_, i) => add(mesh(new THREE.OctahedronGeometry(0.4), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x7ee7ff : 0xc6a8ff, wireframe: true })), (i % 2 ? 1 : -1) * (7 + Math.random() * 4), 4 - i * 2.6, -3 - Math.random() * 5));

    let mx = 0, my = 0, frame;
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const size = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.render(scene, camera); };
    const draw = time => {
      const t = time / 1000, p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
      camera.position.x += (mx * 3 - camera.position.x) * 0.04;
      camera.position.y += (-p * 24 - my * 2 - camera.position.y) * 0.06;
      planet.rotation.y = t * 0.2; stars.rotation.y = t * 0.01;
      shapes.forEach((s, i) => { s.rotation.x = t * 0.4 + i; s.rotation.y = t * 0.3; });
      rocket.position.set(Math.sin(p * 9) * 7, camera.position.y - 3 + Math.sin(t * 2) * 0.3, -4);
      rocket.rotation.set(0, t, -Math.cos(p * 9) * 0.6);
      flame.scale.y = 1 + Math.sin(t * 30) * 0.2;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    addEventListener("resize", size); addEventListener("mousemove", move);
    size(); if (!calm) frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); removeEventListener("mousemove", move); renderer.dispose(); };
  }, []);
  return <canvas id="bg" ref={ref} />;
}
