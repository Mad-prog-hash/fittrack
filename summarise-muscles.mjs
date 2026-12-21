
import { readFile, writeFile } from 'node:fs/promises';

async function summarizeMuscles() {
    try {
        const data = JSON.parse(
            await readFile('./muscle-inspection.json', 'utf8')
        );

        const importantMuscles = data.filter((muscle) =>
            /pectoralis|deltoid|biceps_brachii|triceps|rectus_abdominis|gluteus_maximus|quadriceps|gastrocnemius|soleus/i.test(muscle.name)
        );

        await writeFile(
            './muscle-groups-summary.json',
            JSON.stringify(importantMuscles, null, 2)
        );

        console.log('Muscle summary created successfully!');
        console.log('Selected muscle meshes:', importantMuscles.length);
        console.log('File: muscle-groups-summary.json');
    } catch (error) {
        console.error('Error:', error.message);
    }
}

summarizeMuscles();
