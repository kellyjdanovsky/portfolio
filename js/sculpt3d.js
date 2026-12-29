// Sculpture 3D géométrique dorée (Three.js)
let sculpt3dOn = true;
let rafId = null;

function initSculpt3D() {
  const canvas = document.getElementById('sculpt3d');
  const wrap = document.getElementById('sculptWrap');
  if (!canvas || !window.THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) {
    return;
  }

  const size = 175;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(size, size, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
  camera.position.z = 4.6;

  const light1 = new THREE.DirectionalLight(0xf6e2a5, 1.6);
  light1.position.set(4, 5, 5);
  scene.add(light1);

  const light2 = new THREE.AmbientLight(0xffffff, 0.9);
  scene.add(light2);

  const group = new THREE.Group();
  scene.add(group);

  const goldWire = new THREE.MeshStandardMaterial({
    color: 0x9a7628,
    metalness: 0.78,
    roughness: 0.28,
    wireframe: true,
    transparent: true,
    opacity: 0.72
  });

  const stoneCore = new THREE.MeshStandardMaterial({
    color: 0xd6d3c9,
    metalness: 0.25,
    roughness: 0.45,
    transparent: true,
    opacity: 0.22
  });

  const outerIco = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 0), goldWire);
  const innerOcta = new THREE.Mesh(new THREE.OctahedronGeometry(0.86, 0), stoneCore);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.015, 12, 72), goldWire);
  ring.rotation.x = Math.PI / 2.6;

  group.add(outerIco, innerOcta, ring);

  let targetX = 0;
  let targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.7;
  }, { passive: true });

  function loop() {
    rafId = requestAnimationFrame(loop);
    if (!sculpt3dOn) return;
    outerIco.rotation.y += 0.004;
    outerIco.rotation.x += 0.0022;
    innerOcta.rotation.y -= 0.0055;
    ring.rotation.z += 0.003;
    group.rotation.y += (targetX - group.rotation.y) * 0.04;
    group.rotation.x += (targetY - group.rotation.x) * 0.04;
    renderer.render(scene, camera);
  }

  if (rafId) cancelAnimationFrame(rafId);
  loop();

  const toggleBtn = document.getElementById('toggle3dRail');
  const toggleMobile = document.getElementById('toggle3dMobile');
  const stateLabel = document.getElementById('state3dLabel');
  function handleToggle3D() {
    sculpt3dOn = !sculpt3dOn;
    if (wrap) wrap.style.opacity = sculpt3dOn ? '0.88' : '0';
    if (stateLabel) stateLabel.textContent = sculpt3dOn ? 'ON' : 'OFF';
    if (toggleMobile) toggleMobile.textContent = sculpt3dOn ? '3D : ON' : '3D : OFF';
    showToast(sculpt3dOn ? 'Sculpture 3D activée' : 'Sculpture 3D masquée');
  }
  if (toggleBtn) toggleBtn.addEventListener('click', handleToggle3D);
  if (toggleMobile) toggleMobile.addEventListener('click', handleToggle3D);
}
