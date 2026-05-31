// Вход:
const start = 1;
const end = 10;
const step = 2;

// Вызов:
function range(start, end, step) {
    let result = [];
    for (let i = start; i <= end; i += step) {
        result.push(i)
    }
    return result
}
// Ожидаемый результат:

const expected = [1, 3, 5, 7, 9];

console.log(range(start, end, step))