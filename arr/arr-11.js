// Вход:
const numbers = [3, 7, 1, 9, 4, 6, 2];

// Вызов:
function findMax(numbers) {
    return numbers.sort((a, b) => b - a)[0]
}
function findMin(numbers) {
    return numbers.sort((a, b) => a - b)[0]
}

console.log(findMax(numbers))
console.log(findMin(numbers))
