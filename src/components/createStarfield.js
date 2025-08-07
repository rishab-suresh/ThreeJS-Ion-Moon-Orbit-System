import * as THREE from 'three';

export function createStarfield(){
    const textureLoader = new THREE.TextureLoader();
    const starGeometry = new THREE.BufferGeometry();
const starPositions = [];
const starTexture = textureLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/sprites/disc.png")

for (let i = 0; i < 10000; i++) {
    const x = (Math.random() - 0.5) * 1000;
    const y = (Math.random() - 0.5) * 1000;
    const z = (Math.random() - 0.5) * 1000;
    starPositions.push(x, y, z)
}
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({

    size: 0.5,
    blending: THREE.AdditiveBlending,
    map:starTexture
})
const starField = new THREE.Points(starGeometry, starMaterial)
return starField;
}