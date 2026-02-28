import cluster from 'node:cluster';
import os from 'node:os';

const WORKERS = os.cpus().length;

if (cluster.isPrimary) {
    console.log(`\n  ⚡ SkyPulse cluster — spawning ${WORKERS} workers\n`);
    for (let i = 0; i < WORKERS; i++) cluster.fork();
    cluster.on('exit', (worker, code) => {
        console.log(`  Worker ${worker.process.pid} exited (code ${code}). Restarting...`);
        cluster.fork();
    });
    process.on('SIGINT', () => {
        console.log('\n  Shutting down cluster...');
        for (const id in cluster.workers) cluster.workers[id].kill();
        process.exit(0);
    });
} else {
    import('./server/index.js');
}
