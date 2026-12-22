const cnv = document.getElementById('gameCanvas');
const ctx = cnv.getContext('2d');

const fixedTimeStep = 1/60;
let accumulator = 0;
let prevFrame = 0;

let previousPosition = {
    x: 0,
    y: 0,
    bodyX: 0,
    bodyY: 0,
    tailX: 0,
    tailY: 0
}

let currentPosition = {
    x: 0,
    y: 0,
    bodyX: 0,
    bodyY: 0,
    tailX: 0,
    tailY: 0
}

const maxPosition = cnv.width; // batas kanan canvas untuk posisi playerHead]
const leftMaxPosition = 0; // batas kiri
const maxYPosition = cnv.height;
const botMaxPosition = 0;

let alpha = 0;

let bx = {
    w: 50,
    h: 50
}

// define key event
let keyEvent = null;

let hasWrapped = false;

// direction
let direction = {
    "ArrowRight": "right",
    "ArrowLeft": "left",
    "ArrowUp": "up",
    "ArrowDown": "down"
}

const DELTA = 100;

// variable playerHead
const playerHead = {
    position: {
        x: 100,
        y: 20
    },
}

const playerBody = {
    position: {
        x: 50,
        y: 20
    },
    count: 1
}

const playerTail = {
    position: {
        x: 0,
        y: 20
    },
}



// fungsi update
// untuk update posisi playerHead
// dan simpan posisi sebelumnya
function updatePosition(dt, val, drt) {
    // bergerak vertical atau horizontal
    if (drt === 'x') {
        playerHead.position.x += val * dt;
        playerBody.position.x += val * dt;
        playerTail.position.x += val * dt
    } else {
        playerHead.position.y += val * dt;
        playerBody.position.y += val * dt;
        playerTail.position.y += val * dt;
    }


    if (playerHead.position.x > maxPosition) {

        const overflow = playerHead.position.x - maxPosition

        playerHead.position.x = -bx.w + overflow;
        previousPosition.x = playerHead.position.x;

        hasWrapped = true;
    }
    
    if (playerHead.position.x < -bx.w) {
        const overflow = -bx.w - playerHead.position.x;

        playerHead.position.x = maxPosition + overflow;
        previousPosition.x = playerHead.position.x;

        hasWrapped = true;
    }

    if(playerHead.position.y > maxYPosition) {
        const overflow = playerHead.position.y - maxYPosition

        playerHead.position.y = -bx.h + overflow
        previousPosition.y = playerHead.position.y;
        
        hasWrapped = true
    }

    if(playerHead.position.y < -bx.h) {
        const overflow = -bx.h - playerHead.position.y;

        playerHead.position.y = maxYPosition + overflow;
        previousPosition.y = playerHead.position.y;
        
        hasWrapped = true
    }
}


// fungsi render
// untuk menampilkan posisi playerHead
function renderPlayer() {
    currentPosition = {
        x: playerHead.position.x,
        y: playerHead.position.y,
        bodyX: playerBody.position.x,
        bodyY: playerBody.position.y,
        tailX: playerTail.position.x,
        tailY: playerTail.position.y
    }
    // const renderedPosition = previousPosition + (currentPosition - previousPosition) * alpha;

    let renderX = hasWrapped ? currentPosition.x : previousPosition.x + (currentPosition.x - previousPosition.x) * alpha;
    let renderY = hasWrapped ? currentPosition.y : previousPosition.y + (currentPosition.y - previousPosition.y) * alpha;

    let renderBodyX = hasWrapped ? currentPosition.bodyX : previousPosition.bodyX + (currentPosition.bodyX - previousPosition.bodyX) * alpha;
    let renderBodyY = hasWrapped ? currentPosition.bodyY : previousPosition.bodyY + (currentPosition.bodyY - previousPosition.bodyY) * alpha;

    let renderTailX = hasWrapped ? currentPosition.tailX : previousPosition.tailX + (currentPosition.tailX - previousPosition.tailX) * alpha;
    let renderTailY = hasWrapped ? currentPosition.tailY : previousPosition.tailY + (currentPosition.tailY - previousPosition.tailY) * alpha;

    ctx.clearRect(0, 0, cnv.width, cnv.height);
    ctx.fillStyle = 'red';
    ctx.fillRect(renderX, renderY, bx.w, bx.h);

    ctx.fillStyle = 'yellow';
    ctx.fillRect(renderBodyX, renderBodyY, bx.w, bx.h);

    ctx.fillStyle = 'green';
    ctx.fillRect(renderTailX, renderTailY, bx.w, bx.h);

    hasWrapped=false;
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
    // accumulator += frameTime;

    if (keyEvent) accumulator += frameTime;

    // state awal
    previousPosition.x = playerHead.position.x;
    previousPosition.y = playerHead.position.y;

    previousPosition.bodyX = playerBody.position.x;
    previousPosition.bodyY = playerBody.position.y;

    previousPosition.tailX = playerTail.position.x;
    previousPosition.tailY = playerTail.position.y
    

    // proses update posisi playerHead dengan fixed time step
    while (accumulator >= fixedTimeStep && keyEvent) {

        previousPosition.x = playerHead.position.x;
        previousPosition.y = playerHead.position.y;

        previousPosition.bodyX = playerBody.position.x;
        previousPosition.bodyY = playerBody.position.y;

        previousPosition.tailX = playerTail.position.x;
        previousPosition.tailY = playerTail.position.y;
        
        calculateSnakeHead(fixedTimeStep, keyEvent);
        accumulator -= fixedTimeStep;
    }
    // hitung alpha untuk interpolasi posisi playerHead
    alpha = accumulator / fixedTimeStep;

    renderPlayer();
    requestAnimationFrame(gameLoop);
}


// function untuk hitung posisi kepala ular
function calculateSnakeHead(dt, direction) {

    const val = {
        "left": -DELTA,
        "right": DELTA,
        "up": -DELTA,
        "down": DELTA
    }

    const drt = (direction === 'left' || direction === 'right') ? 'x' : 'y'

    updatePosition(dt, val[direction], drt)
}

// deteksi button
window.addEventListener('keydown', e => {
    const key = direction[e.key]
    if (!key) {
        return keyEvent
    }

    return keyEvent = key;
})


requestAnimationFrame(gameLoop);