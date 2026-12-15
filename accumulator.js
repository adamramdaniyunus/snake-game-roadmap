// Kesimpulan: 
// Accumulator adalah sebuah variable yang digunakan untuk menyimpan sisa waktu yang belum 
// diproses dari hasil kalkulasi frame time - fixed time step.
// Fixed time step adalah interval waktu tetap yang digunakan untuk memperbarui logika game (Delta).

const fixedTimeStep = 1/60;
let accumulator = 0;
let physicsGame = 0;


const player = {
    position: { 
        x: 0,
        y: 0
    },
    speed: 100,
    movingForward: false,
}


function updatePosition(dt) {
    player.position.x += player.speed * dt; // update posisi player
}

function updateFrame(frameTime = 0.05, movingForward = true) {
    accumulator += frameTime;

    while (accumulator >= fixedTimeStep && movingForward) {
        accumulator -= fixedTimeStep;
        updatePosition(fixedTimeStep); // use fixedTimeStep for consistent physics updates
        physicsGame++;
    }

    console.log('player position:', player.position.x, 'physicsGame:', physicsGame);
}


window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        updateFrame(0.05, true); // 50 ms
    }
})

window.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowRight') {
        updateFrame(0.05, false);
    }
})