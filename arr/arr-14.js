// Вход:
const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 6, 7];

// Вызов:
function intersection(a, b) {
    let result = []
    for (let i of a) {
        for (let j of b) {
            if (i === j) {
                result.push(i)
            }
        }
    }
    return result
}
console.log(intersection(a, b))

// Ожидаемый результат:
const expected = [3, 4, 5];