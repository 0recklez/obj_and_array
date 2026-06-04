// Вход:
const numbers = [3, 7, 1, 9, 4, 6, 2];

// Вызов:
function findMax(numbers) {
    let result = -Infinity;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > result) {
            result = numbers[i]
        }
    }
    return result
}
function findMin(numbers) {
    let result = +Infinity;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] < result) {
            result = numbers[i]
        }
    }
    return result
}

console.log(findMax(numbers))
console.log(findMin(numbers))
