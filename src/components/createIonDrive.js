import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'


export async function createIonDrive() {
    const loader = new GLTFLoader();
    const loadedData = await loader.loadAsync('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/PrimaryIonDrive.glb');
    const ionDrive = loadedData.scene;
    ionDrive.position.x = -1;
    ionDrive.position.y = -5;
    ionDrive.position.z = (Math.sin(Math.PI * 2 )) * 1000;
    ionDrive.scale.set(1, 1, 1);
    return ionDrive;
}