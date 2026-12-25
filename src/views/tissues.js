import * as THREE from 'three';
import { layers } from '../scenes/jejunum.js';

// These generated textures are visual cues, not vascular or histology data.
function tissueTexture(id) {
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = 768;
  const ctx = canvas.getContext('2d');
  let seed = 125;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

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
