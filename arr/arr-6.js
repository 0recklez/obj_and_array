// Вход:
const arr = [[1, 2], [3, 4], [5, 6]];

// Вызов:
function flatten(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(...arr[i])
    }
    return result
}

console.log(flatten(arr))

// Ожидаемый результат:
const expected = [1, 2, 3, 4, 5, 6];