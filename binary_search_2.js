const numbers = [10, 20, 30, 40, 50, 60, 70, 80];

const target = 60;

let left = 4;
let right = 7;


/**
 * Latihan
 * 
 * 1. Berapa nilai mid yang baru?
 * 2. Berapa nilai numbers[mid]?
 * 3. Apakah kita harus mengubah left atau right?
 */

const mid = Math.floor((left + right) / 2);
const midValue = numbers[mid];

console.log(mid, "mid");
console.log(midValue, "midValue");

if (midValue === target) {
    console.log("Target ditemukan");
} else if (midValue < target) {
    left = mid + 1;
    console.log("Ubah left menjadi", left);
} else {
    right = mid - 1;
    console.log("Ubah right menjadi", right);
}


/**
 * implementasikan binary search dengan function
 * 
 * simulasi ketika data yang dicari tidak ada di dalam array
 */

const numbers2 = [5, 10, 15, 20, 25, 30, 35];

console.log(binarySearch(numbers2, 100));

function binarySearch(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    // cari terus jika area pencarian masih ada
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const midValue = numbers[mid];

        if (midValue === target) {
            return mid;
        } else if (midValue < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    // jika sudah tidak ada area untuk dicari dan target tidak ditemukan maka return -1
    return -1;
}