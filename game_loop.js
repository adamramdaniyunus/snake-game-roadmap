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
// const fixedTimeStep = 0.016666666666666666;
const fixedTimeStep = 1/30 // 30 fps
let accumulator = 0;
let prevFrame = 0;
let previousPosition = 0;

const maxPosition = cnv.width - 50; // batas kanan canvas untuk posisi player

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
    // batasi posisi player agar tidak keluar dari canvas
    if (player.position.x > maxPosition) {
        player.position.x = maxPosition;
    }
}


// fungsi render
// untuk menampilkan posisi player
function renderPlayer() {
    const currentPosition = player.position.x;

    // ini salah karna jadinya renderPosition > currentPosition
    // ini disebut extrapolation, dimana posisi player di render lebih jauh dari posisi sebenarnya
    const renderedPositionExtrapolation = currentPosition + (currentPosition - previousPosition) * alpha;

    const renderedPositionInterpolation = previousPosition + (currentPosition - previousPosition) * alpha;

    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = 'blue';
    ctx.fillRect(renderedPositionExtrapolation, 50, 50, 50);
    ctx.fillText('Extrapolation', renderedPositionExtrapolation, 45);

    ctx.fillStyle = 'red';
    ctx.fillRect(renderedPositionInterpolation, 100, 50, 50);
    ctx.fillText('Interpolation', renderedPositionInterpolation, 95);

    ctx.fillStyle = 'black';
    ctx.fillRect(currentPosition, 150, 50, 50);
    ctx.fillText('Current Position', currentPosition, 145);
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