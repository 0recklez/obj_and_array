// Вход:
const a = [1, 2, 3, 4, 5];
const b = [3, 4, 5, 6, 7];

// Вызов:
function difference(a, b) {
    const setB = new Set(b);
    return a.filter(num => !setB.has(num))
}

console.log(difference(a, b))
// Ожидаемый результат:
const expected = [1, 2];