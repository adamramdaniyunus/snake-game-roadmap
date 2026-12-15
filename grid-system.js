// pada sebuah grid 10x10
// grid pada snake
const snake = new Set([
    "1,1",
    "1,2",
    "1,3",
    "1,4",
    "1,5",
    "1,6",
]);

// grid pada obstacle
const obstacle = new Set([
    "3,3",
    "4,4",
    "5,5",
]);

// grid pada food
const food = new Set([
    "2,2",
    "6,6",
]);

const maxX = 10;
const maxY = 10;
const minX = 0;
const minY = 0;

// definisikan point
let point = 0;

// G = {(x,y) | 0 <= x < 10, 0 <= y < 10}
// memastikan posisi (x,y) itu berada di dalam grid 10x10
function isInGrid(x, y) {
    if (0 <= x && x < maxX && 0 <= y && y < maxY) {
        return true;
    }

    return false;
}

// Mengecek apakah posisi (x,y) itu milik snake atau bukan
function isSnakeCollison(x, y) {
    return snake.has(`${x},${y}`);
};

// Mengecek apakah posisi (x,y) itu milik obstacle atau bukan
function isObstacleCollison(x, y) {
    return obstacle.has(`${x},${y}`);
}

// Mengecek apakah posisi (x,y) itu milik food atau bukan
function isFoodCollison(x, y) {
    return food.has(`${x},${y}`);
}

function moveSnake(x, y) {
    if (isInGrid(x, y)) {
        // jika ular dapat makanan maka tambah point 10 dan tidak menabrak obstacle
        if (isFoodCollison(x, y) && !isObstacleCollison(x, y)) {
            point += 10;
            console.log(`Snake ate food at (${x}, ${y}). Point: ${point}`);
        }

        // jika ular tidak dapat makanan maka point tetap dan tidak menabrak obstacle
        if (!isFoodCollison(x, y) && !isObstacleCollison(x, y)) {
            console.log(`Snake moved to (${x}, ${y}). Point: ${point}`);
        }

        // jika ular menabrak obstacle maka point tetap dan tidak dapat makanan
        if (isObstacleCollison(x, y)) {
            console.log(`Snake hit an obstacle at (${x}, ${y}). Point: ${point}`);
        }
    } else {
        console.log(`Invalid move to (${x}, ${y})`);
    }
}

moveSnake(10, 10);