import * as THREE from "three";

export function createStudioSoftboxTexture(
  renderer: THREE.WebGLRenderer
): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  // Ambient studio dome
  const domeGeo = new THREE.SphereGeometry(14, 32, 24);
  const domeMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#E9EAEF"),
    side: THREE.BackSide,
  });
  const dome = new THREE.Mesh(domeGeo, domeMat);
  envScene.add(dome);

  // Left crisp vertical softbox for bright metallic highlight strips along anodized chamfer
  const leftSoftboxGeo = new THREE.PlaneGeometry(5.5, 11);
  const leftSoftboxMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#FFFFFF").multiplyScalar(3.4),
    side: THREE.DoubleSide,
  });
  const leftSoftbox = new THREE.Mesh(leftSoftboxGeo, leftSoftboxMat);
  leftSoftbox.position.set(-7.5, 2.2, 4.5);
  leftSoftbox.lookAt(0, 0, 0);
  envScene.add(leftSoftbox);

  // Right cool studio fill softbox for subtle dual-tone steel rim separation
  const rightSoftboxGeo = new THREE.PlaneGeometry(6.0, 10.5);
  const rightSoftboxMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#DCE9FA").multiplyScalar(2.4),
    side: THREE.DoubleSide,
  });
  const rightSoftbox = new THREE.Mesh(rightSoftboxGeo, rightSoftboxMat);
  rightSoftbox.position.set(7.8, 1.4, -3.2);
  rightSoftbox.lookAt(0, 0, 0);
  envScene.add(rightSoftbox);

  // Overhead grazing strip light to outline full-width camera plateau & titanium edges
  const topStripGeo = new THREE.PlaneGeometry(10, 2.6);
  const topStripMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#FFFFFF").multiplyScalar(3.2),
    side: THREE.DoubleSide,
  });
  const topStrip = new THREE.Mesh(topStripGeo, topStripMat);
  topStrip.position.set(0, 8.2, -1.5);
  topStrip.lookAt(0, 0, 0);
  envScene.add(topStrip);

  // Warm soft gallery floor bounce
  const floorBounceGeo = new THREE.PlaneGeometry(18, 18);
  const floorBounceMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#EFECE4").multiplyScalar(1.35),
    side: THREE.DoubleSide,
  });
  const floorBounce = new THREE.Mesh(floorBounceGeo, floorBounceMat);
  floorBounce.position.set(0, -7.5, 0);
  floorBounce.rotation.x = -Math.PI / 2;
  envScene.add(floorBounce);

  const renderTarget = pmrem.fromScene(envScene, 0.035);

  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const mat = obj.material;
      if (mat && typeof mat.dispose === "function") {
        mat.dispose();
      }
    }
  });
  pmrem.dispose();

  return renderTarget;
}
