
import { readFile, writeFile } from 'node:fs/promises';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';

async function inspectModel() {
    const file = await readFile('./public/model/full-body-male-mobile.glb');

    const arrayBuffer = file.buffer.slice(
        file.byteOffset,
        file.byteOffset + file.byteLength
    );

    const loader = new GLTFLoader();

    loader.parse(arrayBuffer, '', async (gltf) => {
        const results = [];

        gltf.scene.updateMatrixWorld(true);

        gltf.scene.traverse((child) => {
            if (!child.isMesh) return;

            const box = new THREE.Box3().setFromObject(child);
            const center = new THREE.Vector3();
            const size = new THREE.Vector3();

            box.getCenter(center);
            box.getSize(size);

            results.push({
                name: child.name,
                position: center.toArray().map(n => Number(n.toFixed(3))),
                size: size.toArray().map(n => Number(n.toFixed(3)))
            });
        });

        await writeFile(
            './muscle-inspection.json',
            JSON.stringify(results, null, 2)
        );

        console.log('Inspection saved to muscle-inspection.json');
        console.log('Total meshes:', results.length);
    });
}

inspectModel();
