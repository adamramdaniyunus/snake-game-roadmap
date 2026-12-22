const cnv = document.getElementById('gameCanvas');
const ctx = cnv.getContext('2d');

const fixedTimeStep = 0.5;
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

let previousPositionArr = [
    { x: 0, y: 0 }, // Posisi sebelumnya kepala
    { x: 0, y: 0 }, // Posisi sebelumnya tubuh
    { x: 0, y: 0 }  // Posisi sebelumnya ekor
]

const previousBodyPosition = previousPositionArr[previousPositionArr.length - 2]
const tail = previousPositionArr[previousPositionArr.length - 1];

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

const DELTA = 50;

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


// state awal
previousPositionArr[0].x = playerHead.position.x;
previousPositionArr[0].y = playerHead.position.y;

previousPositionArr[1].x = playerBody.position.x;
previousPositionArr[1].y = playerBody.position.y;

tail.x = playerTail.position.x;
tail.y = playerTail.position.y


// fungsi untuk menghitung apakah posisi sekrang lebih besar dari DELTA atau tidak
// ketika hasil perhitungan curr - prev > 50, itu mengambil nilai currentnya? jika tidak berarti mengmbil tengah2
function lerpAxis(prev, curr) {
    return Math.abs(curr - prev) > DELTA ? curr : prev + (curr - prev) * alpha;
}

// fungsi update
// untuk update posisi playerHead
// dan simpan posisi sebelumnya
function updatePosition(dt, val, drt) {
    // bergerak vertical atau horizontal
    if (drt === 'x') {
        playerHead.position.x += val
    } else {
        playerHead.position.y += val
    }

    playerBody.position.y = previousPositionArr[0].y
    playerBody.position.x = previousPositionArr[0].x
    playerTail.position.x = previousBodyPosition.x
    playerTail.position.y = previousBodyPosition.y

    if (playerHead.position.x > maxPosition) {
        const overflow = playerHead.position.x - maxPosition;

        playerHead.position.x = -bx.w + overflow;

        previousPositionArr[0].x = playerHead.position.x;
        previousPositionArr[0].y = playerHead.position.y;

        hasWrapped = true;
    }
    
    if (playerHead.position.x < -bx.w) {
        const overflow = -bx.w - playerHead.position.x;

        playerHead.position.x = maxPosition + overflow;

        hasWrapped = true;
    }

    if(playerHead.position.y > maxYPosition) {
        const overflow = playerHead.position.y - maxYPosition

        playerHead.position.y = -bx.h + overflow
        
        hasWrapped = true
    }

    if(playerHead.position.y < -bx.h) {
        const overflow = -bx.h - playerHead.position.y;

        playerHead.position.y = maxYPosition + overflow;
        
        hasWrapped = true
    }
    
    if (hasWrapped) {
        previousPositionArr[0].x = playerHead.position.x;
        previousPositionArr[0].y = playerHead.position.y;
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

    const renderX = lerpAxis(previousPositionArr[0].x, currentPosition.x);
    const renderY = lerpAxis(previousPositionArr[0].y, currentPosition.y);

    const renderBodyX = lerpAxis(previousPositionArr[1].x, currentPosition.bodyX);
    const renderBodyY = lerpAxis(previousPositionArr[1].y, currentPosition.bodyY);

    const renderTailX = lerpAxis(tail.x, currentPosition.tailX);
    const renderTailY = lerpAxis(tail.y, currentPosition.tailY);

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

    // proses update posisi playerHead dengan fixed time step
    while (accumulator >= fixedTimeStep && keyEvent) {

        // previousPosition.x = playerHead.position.x;
        // previousPosition.y = playerHead.position.y;

        // previousPosition.bodyX = playerBody.position.x;
        // previousPosition.bodyY = playerBody.position.y;

        // previousPosition.tailX = playerTail.position.x;
        // previousPosition.tailY = playerTail.position.y;

        previousPositionArr[0].x = playerHead.position.x
        previousPositionArr[0].y = playerHead.position.y

        previousPositionArr[1].x = playerBody.position.x;
        previousPositionArr[1].y = playerBody.position.y;

        tail.x = playerTail.position.x;
        tail.y = playerTail.position.y

        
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