const numbers = [10, 20, 30, 40, 50, 60, 70, 80];
let right = numbers.length - 1;
let left = 0;

const target = 70;

/**
 * left = 0, karna index pertama adalah 0
 * right = 9, karna index terakhir adalah 9
 * kenapa numbers.length - 1? karna index terakhir itu selalu length - 1, karena index dimulai dari 0
 */

/**
 * Menentukan middle dari array numbers
 * @param {number} left - index paling kiri dari array numbers
 * @param {number} right - index paling kanan dari array numbers
 * 
 * rumus middle = left + right / 2
 * using floor for rounding down the result
 */

const middle = Math.floor((left + right) / 2);
const middleValue = numbers[middle];

/**
 * Menentukan apakah middleValue sama dengan target
 * jika sama maka return middleValue
 * jika tidak sama maka cek apakah middleValue lebih besar dari target
 * jika lebih besar maka buang nilai di kanan
 * jika lebih kecil maka buang nilai di kiri
 * 
 * 
 * karna array sudah terurut kita sudah tau bahwa nilai target ada di sebelah kanan atau kiri
 * 
 * karna target
 * 50 < 70 maka buang nilai di kiri
 */

left = middle + 1;

/**
 * Knapa + 1? karna index ke 3 sudah dicek dan bukan target maka kita buang index ke 3 dan mulai dari index ke 4
 */


/**
 * coba implementasikan binary search dengan function
 */

function binarySearch(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left <= right) {
        const middle = Math.floor((left + right) / 2);
        const middleValue = numbers[middle];

        console.log(left, "left");
        console.log(middle, "middle");
        

        if (middleValue === target) {
            return middleValue;
        } else if (middleValue < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }

    return null;
}

const result = binarySearch(numbers, target);
console.log(result);
