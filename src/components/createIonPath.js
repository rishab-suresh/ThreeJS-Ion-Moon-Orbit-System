import * as THREE from 'three';

export function createOrbitPath() {

    const orbitPathPoints = [];
    const orbitPathRadius = 5;
    const segments = 128;


    for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const x = Math.cos(theta) * orbitPathRadius;
        const z = Math.sin(theta) * orbitPathRadius;
        orbitPathPoints.push(new THREE.Vector3(x, 0, z));

    }
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPathPoints);
    const orbitMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
    })

    const orbitLine = new THREE.LineLoop(orbitGeometry, orbitMaterial);
    return orbitLine;
}