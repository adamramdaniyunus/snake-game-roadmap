// const previousPosition = 10;
// const currentPosition = 30;


// const fixedTimeStep = 0.02;
// const accumulator = 0.005;

// const alpha = accumulator / fixedTimeStep;

// const renderedPosition = previousPosition + (currentPosition - previousPosition) * alpha;

// console.log(alpha);
// console.log(renderedPosition, "Renderposition");


// latihan game loop
// fixed time step = 1/60

const cnv = document.getElementById('gameCanvas');
const ctx = cnv.getContext('2d');
const fixedTimeStep = 0.016666666666666666;
let accumulator = 0;
let prevFrame = 0;
let previousPosition = 0;


let alpha = 0;

// variable player
const player = {
    position: {
        x: 0,
        y: 0
    },
}

// fungsi update
// untuk update posisi player
// dan simpan posisi sebelumnya
function updatePosition(dt) {
    previousPosition = player.position.x;
    player.position.x += 100 * dt; // update posisi player dengan kecepatan 100 unit per detik
}


// fungsi render
// untuk menampilkan posisi player
function renderPlayer() {
    const currentPosition = player.position.x;

    // ini salah karna jadinya renderPosition > currentPosition
    // ini disebut extrapolation, dimana posisi player di render lebih jauh dari posisi sebenarnya
    // const renderedPosition = currentPosition + (currentPosition - previousPosition) * alpha;

    const renderedPosition = previousPosition + (currentPosition - previousPosition) * alpha;

    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = 'blue';
    ctx.fillRect(renderedPosition, 50, 50, 50);
}


function gameLoop(timestamp) {
    // simpan previous frame timestamp
    if (!prevFrame) {
        prevFrame = timestamp;
    }
    // hitung frame time
    const frameTime = (timestamp - prevFrame) / 1000; // convert to seconds

    prevFrame = timestamp;

    // simpan sisa waktu yang belum diproses ke accumulator
    accumulator += frameTime;

    // hitung alpha untuk interpolasi posisi player
    // alpha = accumulator / fixedTimeStep; // ini salah karna harusnya setelah while selesai 
    // kenapa? karna kita ingin alpha itu merepresentasikan sisa waktu yang belum diproses setelah update posisi player selesai
    // dan jika alpha ada disini value nya bisa lebih dari 1, padahal harusnya alpha itu antara 0 dan 1.

    // proses update posisi player dengan fixed time step
    while (accumulator >= fixedTimeStep) {
        updatePosition(fixedTimeStep);
        accumulator -= fixedTimeStep;
    }

    // hitung alpha untuk interpolasi posisi player
    alpha = accumulator / fixedTimeStep;

    renderPlayer();
    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);