// Вход:
const arr = [[1, 2], [3, 4], [5, 6]];

// Вызов:
function flatten(arr) {
    return [].concat(...arr)
}

console.log(flatten(arr))

// Ожидаемый результат:
const expected = [1, 2, 3, 4, 5, 6];