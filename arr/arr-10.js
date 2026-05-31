// Вход:
const arr = [1, 2, 3, 4, 5];
const n = -4;

// Вызов:
function rotate(arr, n) {
    return [...arr.slice(-n), ...arr.slice(0, -n)]
}

console.log(rotate(arr, n))
const expected = [4, 5, 1, 2, 3];