import * as THREE from 'three';
import { layers, scene } from '../scenes/jejunum.js';
import { angle, lastStation, radiusAt, sectors } from '../model/teaching.js';

function noise(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// These generated textures are visual cues, not vascular or histology data.
function tissueTexture(id) {
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  const random = noise(125);

  const skin = id === 'serosa';
  const longitudinal = id === 'longitudinal';
  const mucosa = id === 'mucosa';
  ctx.fillStyle = '#fffaf5';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 240; i++) {
    const x = random() * size;
    const y = random() * size;
    const r = 15 + random() * 75;
    const cloud = ctx.createRadialGradient(x, y, 1, x, y, r);
    cloud.addColorStop(0, i % 2 ? '#87293822' : '#fff7df72');
    cloud.addColorStop(1, 'transparent');
    ctx.fillStyle = cloud;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.lineCap = 'round';
  ctx.save();
  if (longitudinal || skin) {
    ctx.translate(size, 0);
    ctx.rotate(Math.PI / 2);
  }
  for (let i = 0; i < 2850; i++) {
    const x = random() * size, y = random() * size;
    const length = (mucosa ? 3 : 22) + random() * (skin ? 112 : 65);
    const drift = 2.7 * Math.sin(y / 30) + random() * 4;
    ctx.strokeStyle = i % 3 ? '#7e383433' : '#fffdea88';
    ctx.lineWidth = skin ? 0.6 : random() * 2.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + drift, y + length * 0.55, x + drift * 0.4, y + length);
    ctx.stroke();
  }
  ctx.restore();

  if (skin) {
    function branch(x, y, a, length, width, depth, dark) {
      const endX = x + length * Math.cos(a), endY = y + length * Math.sin(a);
      const turn = (random() - 0.5) * length * 0.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + (endX - x) / 3 + turn, y + (endY - y) / 3,
        x + (endX - x) * 0.7 - turn, y + (endY - y) * 0.7, endX, endY);
      ctx.lineWidth = width * 2.9;
      ctx.strokeStyle = '#972d3b1e';
      ctx.stroke();
      ctx.lineWidth = width;
      ctx.strokeStyle = dark ? '#71445c77' : '#ad30386e';
      ctx.stroke();
      if (depth === 0) return;
      const delta = random() * 0.32 - 0.16;
      branch(endX, endY, a + delta, length * 0.86, width * 0.74, depth - 1, dark);
      branch(endX, endY, a + (random() > 0.5 ? 1 : -1) * (0.4 + random() * 0.65),
        length * 0.58, width * 0.52, depth - 1, dark);
    }
    for (let i = 0; i < 16; i++) {
      const x = 16 + i * 48 + random() * 24;
      for (const dir of [-1, 1]) {
        branch(x, size * 0.55, dir * Math.PI / 2 + random() * 0.6 - 0.3,
          random() * 30 + 46, random() * 2.8 + 1.5, 6, i % 3 === 1);
      }
    }
  }
  const image = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const d = (random() - 0.5) * (mucosa ? 44 : 17);
    for (let k = 0; k < 3; k++) image.data[i + k] += d;
  }
  ctx.putImageData(image, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  map.flipY = false;
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  return map;
}

export function makeMaterials() {
  const materials = layers.map(({ id, color }) => {
    const map = tissueTexture(id);
    return new THREE.MeshPhongMaterial({
      color, map, vertexColors: true, side: THREE.DoubleSide,
      bumpMap: map, bumpScale: id === 'serosa' ? 0.075 : 0.12,
      specular: id === 'serosa' ? 0x775049 : 0x532c29,
      shininess: id === 'mucosa' ? 27 : 42,
    });
  });
  materials.push(new THREE.MeshPhongMaterial({
    color: 0xbe8943, specular: 0x857351, shininess: 76, vertexColors: true,
    transparent: true, opacity: 0.88, side: THREE.DoubleSide,
  }));
  return materials;
}

// Schematic villi for close viewing only. Each tuft retains material coordinates
// between two rings. Only nearby blocks need instance matrices as the camera travels.
export function makeVilli() {
  const group = new THREE.Group();
  const shape = new THREE.LatheGeometry([
    new THREE.Vector2(1.1, -0.45), new THREE.Vector2(1.05, 0.08), new THREE.Vector2(0.92, 0.65),
    new THREE.Vector2(0.75, 0.87), new THREE.Vector2(0.44, 0.97), new THREE.Vector2(0, 1),
  ], 9);
  const colors = [];
  const positions = shape.getAttribute('position');
  for (let i = 0; i < positions.count; i++) {
    const t = Math.max(0, positions.getY(i));
    colors.push(0.38 + t * 0.62, 0.24 + t * 0.76, 0.28 + t * 0.72);
  }
  shape.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 30, specular: 0x865749 });
  const random = noise(376);
  const up = new THREE.Vector3(0, 1, 0);
  const light = new THREE.Color(0xf9ac95), dark = new THREE.Color(0xbe6061);
  const dummy = new THREE.Object3D();
  const normal = new THREE.Vector3();
  const block = 8;
  for (let start = 0; start < lastStation; start += block) {
    const end = Math.min(start + block, lastStation);
    const count = (end - start) * sectors * 3;
    const mesh = new THREE.InstancedMesh(shape, material, count);
    mesh.frustumCulled = false;
    const sites = [];
    for (let n = 0; n < count; n++) {
      const i = start + Math.floor(n / (sectors * 3));
      const theta = angle((n % (sectors * 3) + random()) / 3);
      const a = radiusAt(i, theta, layers.length), b = radiusAt(i + 1, theta, layers.length);
      sites.push({
        i, a, b, fraction: (n % 2 + random()) / 2, y: Math.cos(theta), z: Math.sin(theta),
        slope: 0.78 * (b - a) / scene.step + (random() - 0.5) * 0.36,
        width: 0.105 + random() * 0.065, height: 0.34 + random() * 0.26,
      });
      mesh.setColorAt(n, dark.clone().lerp(light, 0.25 + 0.62 * random()));
    }
    mesh.userData = { start, end, sites };
    group.add(mesh);
  }

  function update(sample, cameraStation) {
    for (const mesh of group.children) {
      const data = mesh.userData;
      mesh.visible = data.start < cameraStation + 72 && data.end > cameraStation - 72;
      if (!mesh.visible || data.sample === sample) continue;
      for (let n = 0; n < data.sites.length; n++) {
        const site = data.sites[n], left = sample.rings[site.i], right = sample.rings[site.i + 1];
        const v = site.fraction, u = 1 - v;
        const a = u * left.scale * site.a, b = v * right.scale * site.b;
        dummy.position.set(
          u * left.x + v * right.x - (a * left.ty + b * right.ty) * site.y,
          u * left.y + v * right.y + (a * left.tx + b * right.tx) * site.y,
          (a + b) * site.z,
        );
        normal.set(left.ty * site.y + left.tx * site.slope, -left.tx * site.y + left.ty * site.slope, -site.z).normalize();
        dummy.quaternion.setFromUnitVectors(up, normal);
        dummy.scale.set(site.width * 1.12, site.height, site.width);
        dummy.updateMatrix();
        mesh.setMatrixAt(n, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      data.sample = sample;
    }
  }
  return { group, update };
}
