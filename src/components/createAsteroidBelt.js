import * as THREE from 'three';

export function createAsteroidBelt(rockCount,beltRadius){
    const asteroidBelt = new THREE.Group();
    const rockGeometry = new THREE.DodecahedronGeometry(0.1,0);
    const rockMaterial = new THREE.MeshStandardMaterial({
        color:0xaaaaaa,
        flatShading:true,
        roughness:0.7
    })

    for (let i=0; i<rockCount;i++){
        const rock = new THREE.Mesh(rockGeometry,rockMaterial);
        const angle = Math.random() * Math.PI * 2;
        const radius = beltRadius + (Math.random() - 0.5) * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle)* radius;
        const y = (Math.random() - 0.5) *0.5

        rock.position.set(x,y,z);
        rock.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);
        asteroidBelt.add(rock);
    }
    return asteroidBelt;
}