const cnv = document.getElementById('gameCanvas');
const ctx = cnv.getContext('2d');

const fixedTimeStep = 0.5;
let accumulator = 0;
let prevFrame = 0;

const maxPosition = cnv.width; // batas kanan canvas untuk posisi playerHead]
const maxYPosition = cnv.height;

let alpha = 0;

let bx = {
    w: 50,
    h: 50
}

// define key event
let keyEvent = null;
let lastMovedDirection = null

const opposite = {
    left: "right",
    right: "left",
    up: "down",
    down: "up"
}

// let hasWrapped = false;

// direction
let direction = {
    "ArrowRight": "right",
    "ArrowLeft": "left",
    "ArrowUp": "up",
    "ArrowDown": "down"
}

const DELTA = 50;

// snake
let snake = [
    {x: 100, y: 20},
    {x: 50, y: 20},
    {x: 0, y: 20},
    {x: -50, y: 20},
    {x: -100, y: 20},
]

const prevSnake = snake.map(seg => ({ x: seg.x, y: seg.y }));

// fungsi untuk menghitung apakah posisi sekrang lebih besar dari DELTA atau tidak
// ketika hasil perhitungan curr - prev > 50, itu mengambil nilai currentnya? jika tidak berarti mengmbil tengah2
function lerpAxis(prev, curr) {
    return Math.abs(curr - prev) > DELTA ? curr : prev + (curr - prev) * alpha;
}

// fungsi update
// untuk update posisi playerHead
// dan simpan posisi sebelumnya
function updatePosition(val, drt) {
    /** 
     * Pergrakan snake
     * */ 

    let snakeHead = snake[0]

    const newHead = { x: snakeHead.x, y: snakeHead.y };
    newHead[drt] += val;

    // masukkan akumulasi nilai koordinat ke array pertama
    snake.unshift(newHead)

    // hapus index terakhir
    snake.pop();

    // perbarui snakeHead dengan nilai baru setelah unshift
    snakeHead = snake[0]
    wrapAround(snakeHead);
}

// pisahkan fungsi wrap around
function wrapAround(snakeHead) {
    if (snakeHead.x > maxPosition) {
        snakeHead.x = -bx.w;
    }
    
    if (snakeHead.x < -bx.w) {
        const overflow = -bx.w - snakeHead.x;

        snakeHead.x = maxPosition + overflow;

    }

    if(snakeHead.y > maxYPosition) {
        snakeHead.y = -bx.h
    }

    if(snakeHead.y < -bx.h) {
        const overflow = -bx.h - snakeHead.y;
        snakeHead.y = maxYPosition + overflow;
        
    }
}


// fungsi render
// untuk menampilkan posisi playerHead
function renderPlayer() {

    ctx.clearRect(0, 0, cnv.width, cnv.height);

    snake.forEach((seg, i) => {
        const renderX = lerpAxis(prevSnake[i].x, seg.x);
        const renderY = lerpAxis(prevSnake[i].y, seg.y);

        ctx.fillStyle = i === 0 ? 'red' : i === snake.length - 1 ? 'green' : 'yellow';
        ctx.fillRect(renderX, renderY, bx.w, bx.h);
    });
}


function gameLoop(timestamp) {
    // simpan previous frame timestamp
    if (!prevFrame) {
        prevFrame = timestamp;
    }
    // hitung frame time
    const frameTime = (timestamp - prevFrame) / 1000; // convert to seconds

    prevFrame = timestamp;

    if (keyEvent) accumulator += frameTime;    

    // proses update posisi playerHead dengan fixed time step
    while (accumulator >= fixedTimeStep && keyEvent) {
        prevSnake.forEach((_, i) => {         
            return prevSnake[i] = snake[i];
        })
        
        calculateSnakeHead(keyEvent);
        lastMovedDirection = keyEvent;
        accumulator -= fixedTimeStep;
    }
    // hitung alpha untuk interpolasi posisi playerHead
    alpha = accumulator / fixedTimeStep;

    renderPlayer();
    requestAnimationFrame(gameLoop);
}


// function untuk hitung posisi kepala ular
function calculateSnakeHead(direction) {

    const val = {
        "left": -DELTA,
        "right": DELTA,
        "up": -DELTA,
        "down": DELTA
    }

    const drt = (direction === 'left' || direction === 'right') ? 'x' : 'y'

    updatePosition(val[direction], drt)
}

// deteksi button
window.addEventListener('keydown', e => {
    const key = direction[e.key];

    if (!key) return;
    if (key === opposite[lastMovedDirection]) return;

    keyEvent = key;
})


requestAnimationFrame(gameLoop);