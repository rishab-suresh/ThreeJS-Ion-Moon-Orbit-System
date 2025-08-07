import * as THREE from 'three';

import { createAsteroidBelt } from './components/createAsteroidBelt';
import { setUpWorld } from './components/world';
import { createStarfield } from './components/createStarfield';
import { createMoon } from './components/moon';
import { createIonDrive } from './components/createIonDrive';
import { createOrbitPath } from './components/createIonPath';


(async () => {
    const { scene, camera, renderer, controls, clock } = setUpWorld();

    const group = new THREE.Group();
    const starField = createStarfield();
    const moon = createMoon();
    const ionDrive = await createIonDrive();
    const asteroidBelt = createAsteroidBelt(300, 20);
    const orbitLine = createOrbitPath();














    group.add(moon);
    scene.add(asteroidBelt);
    scene.add(group);
    scene.add(starField);
    scene.add(orbitLine);
    scene.add(ionDrive);


    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        const time = clock.getElapsedTime();
        asteroidBelt.rotation.y += 0.00005

        if (ionDrive) {
            ionDrive.position.y = time * 0.002;
            ionDrive.position.x = Math.cos(time * 0.5) * 4;
            ionDrive.position.z = Math.sin(time * 0.5) * 4;
            ionDrive.rotation.y = time * 0.2;
        }

        camera.lookAt(scene.position);
        renderer.render(scene, camera);
    }//this a callback function that is called every time the browser repaints the screen

    animate()
})();
