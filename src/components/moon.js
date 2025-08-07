import * as THREE from 'three';

export const createMoon = () => {
    const textureLoader = new THREE.TextureLoader();
    const moonTexture = textureLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg');
    const moonGeometry = new THREE.SphereGeometry(1, 32, 64);
    const moonMaterial = new THREE.MeshStandardMaterial({

        metalness: 0.5,
        roughness: 0.4,
        metalnessMap: moonTexture
    });
    const moon = new THREE.Mesh(moonGeometry, moonMaterial);
    moon.position.set(0, 0, 0);
    return moon;
}