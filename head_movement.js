const cnv = document.getElementById('gameCanvas');
const ctx = cnv.getContext('2d');

const fixedTimeStep = 0.2
let accumulator = 0;
let prevFrame = 0;
let previousPosition = 0;

const maxPosition = cnv.width - 50; // batas kanan canvas untuk posisi player]
const leftMaxPosition = 0; // batas kiri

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
function updatePosition(dt,val, drt) {

    // bergerak vertical atau horizontal
    if (drt === 'x') {
      previousPosition = player.position.x;
      player.position.x += val * dt;
    } else {
      previousPosition = player.position.y;
      player.position.y += val * dt;
    }

    // batasi posisi player agar tidak keluar dari canvas
    if (player.position.x > maxPosition) {
        player.position.x = maxPosition;
    }

    if (player.position.x < leftMaxPosition) {
        player.position.x = leftMaxPosition;
    }
}


// fungsi render
// untuk menampilkan posisi player
function renderPlayer() {
    const currentPosition = player.position.x || player.position.y;
    const renderedPositionInterpolation = previousPosition + (currentPosition - previousPosition) * alpha;

    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = 'red';
    ctx.fillRect(renderedPositionInterpolation, 100, 50, 50);
    ctx.fillText('Interpolation', renderedPositionInterpolation, 95);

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

    // proses update posisi player dengan fixed time step
    while (accumulator >= fixedTimeStep) {
        calculateSnakeHead(fixedTimeStep, "up");
        accumulator -= fixedTimeStep;
    }

    // hitung alpha untuk interpolasi posisi player
    alpha = accumulator / fixedTimeStep;

    renderPlayer();
    requestAnimationFrame(gameLoop);
}


// function untuk hitung posisi kepala ular
function calculateSnakeHead(dt, direction) {

  const drt = (direction === 'left' || direction === 'right') ? 'x' : 'y' 
  
  if (direction === 'left') {
    updatePosition(dt, -100, drt)
  }

  if (direction === 'right') {
    updatePosition(dt, 100, drt)
  }

  if (direction === 'up') {
    updatePosition(dt, -100, drt)
  }

  if (direction === 'down') {
    updatePosition(dt, 100, drt)
  }
}


requestAnimationFrame(gameLoop);